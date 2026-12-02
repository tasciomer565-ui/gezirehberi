import { allCities } from "./cities";
import { getDistanceLinksForCity, IMPORTANCE_RANK } from "./distances";
import { haversineDistanceKm } from "../geo";
import { getAllPlacePairData } from "./placePairs";

// "X'e yakın günübirlik gidilecek yerler" sayfaları (2026-11-02). Search
// Console'da gezi sorguları neredeyse hiç görünmüyor (şehir sayfaları 813
// gösterim, mesafe sayfaları 378 bin); günübirlik gezi, hem arama hacmi olan
// hem de elimizdeki GERÇEK yol verisiyle (km/süre) cevaplanabilen bir niyet.
// Satırlar mevcut mesafe çiftlerinden gelir; olmayan çift uydurulmaz.
export const DAY_TRIP_MAX_MIN = 180;
export const DAY_TRIP_MIN_STOPS = 4;

// Durak şehrin "Görülecekler" listesi (denetim 2026-12-01): mesafe
// sayfalarındaki otherTopAttractions aynı yeri iki adla (Didim / Didyma Apollon
// Tapınağı) ve il merkezinden çok uzaktaki yerleri (İzmir > Aydın altında
// Didim) gösteriyordu. Günübirlik sayfası yalnızca şehir merkezinin yakınındaki
// yerleri, aynı noktadakilerden birini alarak gösterir. Mesafe sayfaları
// (başlık deneyi 2026-12-08'e kadar) etkilenmesin diye veri değil seçim değişti.
const DAY_TRIP_ATTRACTION_RADIUS_KM = 40;
const SAME_PLACE_KM = 1;

function dayTripAttractions(city: (typeof allCities)[number] | undefined, limit = 3): string[] {
  if (!city) return [];
  const picked: { name: string; loc?: { lat: number; lng: number } }[] = [];
  const sorted = [...city.attractions].sort((x, y) => IMPORTANCE_RANK[x.importance] - IMPORTANCE_RANK[y.importance]);
  for (const a of sorted) {
    if (picked.length >= limit) break;
    const loc = a.location;
    if (loc && haversineDistanceKm(city.location, loc) > DAY_TRIP_ATTRACTION_RADIUS_KM) continue;
    const dup = picked.some((p) => (loc && p.loc && haversineDistanceKm(p.loc, loc) < SAME_PLACE_KM) || p.name === a.name);
    if (!dup) picked.push({ name: a.name, loc });
  }
  return picked.map((p) => p.name);
}

export interface DayTripStop {
  kind: "city" | "place";
  name: string;
  distanceKm: number;
  durationMin: number;
  pairSlug: string;
  href: string; // locale'siz yol
  attractions: string[];
  note: string;
}

export function getDayTrips(citySlug: string): { city: (typeof allCities)[number]; stops: DayTripStop[] } | undefined {
  const city = allCities.find((c) => c.slug === citySlug);
  if (!city) return undefined;
  const stops: DayTripStop[] = [];
  for (const l of getDistanceLinksForCity(citySlug)) {
    if (l.durationMin > DAY_TRIP_MAX_MIN) continue;
    const other = allCities.find((c) => c.slug === l.otherCitySlug);
    stops.push({
      kind: "city",
      name: l.otherCityName,
      distanceKm: l.distanceKm,
      durationMin: l.durationMin,
      pairSlug: l.slug,
      href: `/bolgeler/${l.otherRegionSlug}/${l.otherCitySlug}`,
      attractions: dayTripAttractions(other),
      note: other ? other.whenToGo : "",
    });
  }
  for (const d of getAllPlacePairData()) {
    if (d.city.slug !== citySlug || d.durationMin > DAY_TRIP_MAX_MIN) continue;
    stops.push({
      kind: "place",
      name: d.place.name,
      distanceKm: d.distanceKm,
      durationMin: d.durationMin,
      pairSlug: d.slug,
      href: d.place.href,
      attractions: [],
      note: d.place.summary ?? "",
    });
  }
  stops.sort((a, b) => a.durationMin - b.durationMin);
  return { city, stops };
}

let dayTripSlugsCache: string[] | undefined;
export function getDayTripSlugs(): string[] {
  return (dayTripSlugsCache ??= allCities
    .map((c) => c.slug)
    .filter((s) => (getDayTrips(s)?.stops.length ?? 0) >= DAY_TRIP_MIN_STOPS));
}
