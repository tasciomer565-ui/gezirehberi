import { GeoPoint, TransferBlock } from "@/lib/types";

/**
 * Haversine formülüyle iki koordinat arası kuş uçuşu mesafe (km).
 * Gerçek karayolu mesafesi değildir — Mapbox/OSRM API entegrasyonu olmadan
 * en iyi tahmin budur; karayolu mesafesi genelde bunun 1.2-1.4 katıdır.
 */
export function haversineDistanceKm(a: GeoPoint, b: GeoPoint): number {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const lat1 = (a.lat * Math.PI) / 180;
  const lat2 = (b.lat * Math.PI) / 180;

  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
  return R * c;
}

const ROAD_FACTOR = 1.3; // kuş uçuşu -> tahmini karayolu mesafesi çarpanı
const WALK_SPEED_KMH = 4.5;
const DRIVE_SPEED_KMH = 32; // şehir içi ortalama

/**
 * İki durak arasındaki transfer bloğunu tahmin eder (Bölüm 1.3, 1.6, 1.7 mock).
 * Gerçek Mapbox/OSRM entegrasyonu olmadan, mesafeye göre yürüyüş/araç modunu
 * ve süresini tahmin eder. 1.5 km altı yürüyüş, üstü araç/toplu taşıma önerilir.
 */
export function estimateTransfer(
  fromOrder: number,
  toOrder: number,
  from?: GeoPoint,
  to?: GeoPoint,
  fromAccessMode?: "ferry" | "boat-tour",
  toAccessMode?: "ferry" | "boat-tour"
): TransferBlock | null {
  if (!from || !to) return null;

  const straightKm = haversineDistanceKm(from, to);
  if (straightKm < 0.05) return null; // aynı nokta sayılır, transfer gösterme

  // Only the mainland<->island crossing itself needs the ferry warning — once
  // you're already on the island, moving between two ferry-tagged stops there
  // is a normal local walk/drive, not a second ferry crossing. Hence XOR, not
  // "either": Çanakkale's Bozcaada/Gökçeada/Eceabat stops were getting a fake
  // short "sürüş" (driving) duration computed straight across the strait/open
  // water when either side (including from the mainland) was involved.
  const fromIsFerry = fromAccessMode === "ferry";
  const toIsFerry = toAccessMode === "ferry";
  if (fromIsFerry !== toIsFerry) {
    return {
      fromOrder,
      toOrder,
      distanceKm: Math.round(straightKm * 10) / 10,
      mode: "ferry",
      estimatedMinutes: 0,
      approximate: true,
    };
  }

  const roadKm = straightKm * ROAD_FACTOR;
  const mode: "walk" | "drive" = roadKm <= 1.5 ? "walk" : "drive";
  const speed = mode === "walk" ? WALK_SPEED_KMH : DRIVE_SPEED_KMH;
  const estimatedMinutes = Math.max(3, Math.round((roadKm / speed) * 60));

  return {
    fromOrder,
    toOrder,
    distanceKm: Math.round(roadKm * 10) / 10,
    mode,
    estimatedMinutes,
    isLongTransfer: roadKm > 15,
    approximate: true,
  };
}

// Groups items into rough geographic clusters (~5-6km grid) so a generic
// "these are all ferry-only stops" list doesn't get treated as one blob —
// two genuinely distinct ferry destinations in the same city (e.g. Bozcaada
// vs. Gökçeada, ~30km apart, from Çanakkale) must never be scheduled into
// the same day. No place names or per-city logic involved — just coordinate
// proximity, so this generalizes to any city's data without a lookup table.
export function clusterByLocation<T extends { location?: GeoPoint }>(items: T[]): T[][] {
  const clusters = new Map<string, T[]>();
  for (const item of items) {
    if (!item.location) continue;
    const key = `${Math.round(item.location.lat * 20) / 20},${Math.round(item.location.lng * 20) / 20}`;
    const existing = clusters.get(key);
    if (existing) existing.push(item);
    else clusters.set(key, [item]);
  }
  return [...clusters.values()];
}

export function assignTimeSlot(order: number, totalStopsInDay: number): "morning" | "afternoon" | "evening" {
  const ratio = order / Math.max(totalStopsInDay, 1);
  if (ratio <= 0.4) return "morning";
  if (ratio <= 0.75) return "afternoon";
  return "evening";
}

export const TIME_SLOT_LABELS: Record<"morning" | "afternoon" | "evening", { label: string; range: string }> = {
  morning: { label: "Sabah", range: "09:00 – 12:30" },
  afternoon: { label: "Öğle", range: "13:30 – 17:00" },
  evening: { label: "Akşam", range: "18:30 – 22:00" },
};

/**
  * TSP (Traveling Salesperson) Solver using Nearest Neighbor algorithm.
  * Starts at the first stop (usually breakfast) and reorders subsequent stops
  * to minimize total travel distance and prevent backtracking.
  */
export function optimizeTSP<T extends { location?: GeoPoint }>(stops: T[]): (T & { order: number })[] {
  if (stops.length <= 2) return stops.map((s, idx) => ({ ...s, order: idx + 1 }));

  const result: T[] = [];
  const unvisited = [...stops];
  const start = unvisited.shift()!; // Keep the first stop as starting point (en az 3 durak var)
  result.push(start);

  let current = start;
  while (unvisited.length > 0) {
    let closestIdx = 0;
    let minDist = Infinity;

    for (let i = 0; i < unvisited.length; i++) {
      const candidate = unvisited[i];
      if (current.location && candidate.location) {
        const d = haversineDistanceKm(current.location, candidate.location);
        if (d < minDist) {
          minDist = d;
          closestIdx = i;
        }
      } else {
        // If there's no location, consider it close by default so it doesn't break
        minDist = 0;
        closestIdx = i;
        break;
      }
    }

    current = unvisited.splice(closestIdx, 1)[0];
    result.push(current);
  }

  // Re-assign slot orders
  return result.map((s, idx) => ({
    ...s,
    order: idx + 1,
  }));
}

// Report items 58/59 — free Google Maps deep links, no API key required. Google
// handles the actual navigation, so this doesn't touch our API quota/cost at all.
export type TravelMode = "walking" | "driving" | "bicycling" | "transit";

function coordStr(p: GeoPoint): string {
  return `${p.lat},${p.lng}`;
}

/**
 * "Yol Tarifi Al" per-stop link. If `origin` is omitted, Google Maps falls back
 * to the user's current location as the starting point.
 */
export function buildStopDirectionsUrl(
  destination: GeoPoint,
  origin: GeoPoint | undefined,
  mode: TravelMode
): string {
  const params = new URLSearchParams({
    api: "1",
    destination: coordStr(destination),
    travelmode: mode,
  });
  if (origin) params.set("origin", coordStr(origin));
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

/**
 * "Tüm Rotayı Google Maps'te Aç" per-day link — origin is the first stop,
 * destination the last, everything in between becomes waypoints.
 */
export function buildDayRouteUrl(stops: GeoPoint[], mode: TravelMode): string | null {
  if (stops.length < 2) return null;
  const origin = stops[0];
  const destination = stops[stops.length - 1];
  const waypoints = stops.slice(1, -1);

  const params = new URLSearchParams({
    api: "1",
    origin: coordStr(origin),
    destination: coordStr(destination),
    travelmode: mode,
  });
  if (waypoints.length > 0) {
    params.set("waypoints", waypoints.map(coordStr).join("|"));
  }
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

