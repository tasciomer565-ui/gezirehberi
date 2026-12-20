import { City, DayPlan, ItineraryRoute, RouteStop, Attraction, Restaurant } from "@/lib/types";
import { estimateTransfer, assignTimeSlot, clusterByLocation, haversineDistanceKm, optimizeTSP } from "@/lib/geo";

const IMPORTANCE_ORDER: Record<string, number> = {
  "must-see": 0,
  "should-see": 1,
  "nice-to-have": 2,
};

function sortByImportance<T extends { importance: string }>(items: T[]): T[] {
  return [...items].sort(
    (a, b) => (IMPORTANCE_ORDER[a.importance] ?? 3) - (IMPORTANCE_ORDER[b.importance] ?? 3)
  );
}

// Adres dizesinden ilçe/bölge bilgisini çıkarır ("Sultanahmet, Fatih, İstanbul" -> "fatih").
function extractZone(address?: string): string {
  if (!address) return "";
  const parts = address
    .split(",")
    .map((p) => p.trim().toLocaleLowerCase("tr-TR"))
    .filter(Boolean);
  if (parts.length >= 3) return parts[1];
  if (parts.length === 2) return parts[0];
  return parts[0] ?? "";
}

// Adalar veya bilinen ada adlarını çıkararak farklı adaların aynı güne karışmasını engeller.
const ISLAND_RE =
  /\b(büyükada|heybeliada|burgazada|kınalıada|sedefadası|bozcaada|gökçeada|avşa|marmara adası|cunda|akdamar)\b/i;

function extractIslandKey(text: string): string | undefined {
  const m = text.match(ISLAND_RE);
  return m ? m[1].toLocaleLowerCase("tr-TR") : undefined;
}

function clusterFerryAttractions(ferryAttractions: Attraction[]): Attraction[][] {
  const sorted = sortByImportance(ferryAttractions);
  const named = new Map<string, Attraction[]>();
  const unnamed: Attraction[] = [];

  for (const a of sorted) {
    const key = extractIslandKey(`${a.name} ${a.address} ${a.description}`);
    if (key) {
      const list = named.get(key) ?? [];
      list.push(a);
      named.set(key, list);
    } else {
      unnamed.push(a);
    }
  }

  const clusters: Attraction[][] = [...named.values(), ...clusterByLocation(unnamed)];
  return clusters.sort(
    (a, b) => (IMPORTANCE_ORDER[a[0]?.importance] ?? 3) - (IMPORTANCE_ORDER[b[0]?.importance] ?? 3)
  );
}

// Öğün iskeleti sabit kalırken (kahvaltı -> gezilecek yerler -> öğle -> akşam),
// gezilecek yerleri kendi pozisyonlarında ilk durak ile akşam yemeği arasındaki
// en kısa yol sırasına dizer. 7+ durakta en yakın komşu (nearest-neighbor) kullanır.
export function reorderAttractionStops(stops: RouteStop[]): RouteStop[] {
  const idx = stops.map((s, i) => (s.type === "attraction" ? i : -1)).filter((i) => i >= 0);
  const attractions = idx.map((i) => stops[i]);
  if (attractions.length < 2 || attractions.some((s) => !s.location)) {
    return stops.map((s, i) => ({ ...s, order: i + 1 }));
  }

  const start = stops[0].type !== "attraction" ? stops[0].location : undefined;
  const end = stops[stops.length - 1].type !== "attraction" ? stops[stops.length - 1].location : undefined;

  let orderedAttractions: RouteStop[];
  if (attractions.length <= 6) {
    const permute = (arr: RouteStop[]): RouteStop[][] =>
      arr.length <= 1 ? [arr] : arr.flatMap((x, i) => permute([...arr.slice(0, i), ...arr.slice(i + 1)]).map((p) => [x, ...p]));
    const pathLength = (p: RouteStop[]) =>
      (start ? haversineDistanceKm(start, p[0].location!) : 0) +
      p.slice(1).reduce((sum, s, i) => sum + haversineDistanceKm(p[i].location!, s.location!), 0) +
      (end ? haversineDistanceKm(p[p.length - 1].location!, end) * 0.5 : 0);
    orderedAttractions = permute(attractions).reduce((b, p) => (pathLength(p) < pathLength(b) ? p : b));
  } else {
    // 7+ durak için nearest-neighbor TSP
    orderedAttractions = optimizeTSP(attractions);
  }

  const out = [...stops];
  idx.forEach((pos, k) => {
    out[pos] = orderedAttractions[k];
  });
  return out.map((s, i) => ({ ...s, order: i + 1 }));
}

// Şablon isimli kayıtlar belirli bir işletme değil, bölge önerisi (bkz.
// data/cities/sanitize.ts) — durak başlığında da öyle yazılıyor.
function diningTitle(meal: string, r: Restaurant): string {
  return r.isAreaSuggestion ? `${meal}: ${r.address} çevresinde` : `${meal}: ${r.name}`;
}

// Öğünle uyumlu mekân seçimi: kahvaltı, kafe/kahve ve akşam/meyhane ayrımı.
const BREAKFAST_RE = /kahvaltı|börek|simit|pastane|poğaça|menemen|çörek/i;
const CAFE_MORNING_RE = /kahve|kruvasan|fırın|çay bahçesi|kafe|cafe|waffle|pastry|coffee/i;
const DINNER_RE = /rakı|meyhane|meze|şarap|akşam|balık restoran|fine dining|tadım menü|ocakbaşı/i;
type Meal = "breakfast" | "lunch" | "dinner";

function mealFit(r: Restaurant, meal: Meal): number {
  const text = `${r.name} ${r.description} ${r.specialties.join(" ")}`;
  const isBreakfast = BREAKFAST_RE.test(text);
  const isCafeMorning = CAFE_MORNING_RE.test(text);
  const isDinner = DINNER_RE.test(text);
  if (meal === "breakfast") {
    if (isBreakfast) return 2;
    if (isDinner) return -1.5;
    if (isCafeMorning || r.diningType === "cafe" || r.diningType === "market") return 1;
    return 0;
  }
  if (meal === "dinner") {
    if (isDinner) return 2;
    if (isBreakfast) return -1.5;
    return 0;
  }
  if (isBreakfast) return -1.5;
  if (isDinner) return -0.5;
  return 1;
}

function pickRestaurant(
  restaurants: Restaurant[],
  index: number,
  meal: Meal,
  excludeToday: Set<string>,
  usedEarlierDays: Set<string>,
  near: (Attraction["location"] | undefined)[] = [],
  preferredZone = ""
): Restaurant | undefined {
  if (restaurants.length === 0) return undefined;
  const rotated = restaurants.map((_, i) => restaurants[(index + i) % restaurants.length]);

  // 1. Öncelik: Daha önceki günlerde VE bugün hiç kullanılmamış restoranlar (tekrar kesin engellenir).
  // 2. Kontrollü yedek: Havuz tamamen tükendiyse en azından aynı gün tekrarını engelle.
  // 3. Son yedek: Çok az restoranlı şehirlerde tüm havuz.
  const unusedGlobally = rotated.filter((r) => !excludeToday.has(r.id) && !usedEarlierDays.has(r.id));
  const unusedToday = rotated.filter((r) => !excludeToday.has(r.id));
  const candidates = unusedGlobally.length > 0 ? unusedGlobally : unusedToday.length > 0 ? unusedToday : rotated;

  const validNear = near.filter((p): p is NonNullable<typeof p> => !!p);
  const score = (r: Restaurant) => {
    const distPenalty =
      r.location && validNear.length > 0
        ? Math.min(...validNear.map((p) => haversineDistanceKm(p, r.location)), 100) / 6
        : 0;
    const zoneBonus = preferredZone && extractZone(r.address) === preferredZone ? 0.5 : 0;
    return mealFit(r, meal) + zoneBonus - distPenalty;
  };
  return candidates.reduce((best, r) => (score(r) > score(best) ? r : best));
}

function mealTimeSlot(title: string): "morning" | "afternoon" | "evening" | undefined {
  if (title.startsWith("Kahvaltı")) return "morning";
  if (title.startsWith("Öğle Yemeği")) return "afternoon";
  if (title.startsWith("Akşam Yemeği")) return "evening";
  return undefined;
}

/**
 * Otomatik itinerary oluşturucu: şehrin attraction/restaurant verisinden
 * gün sayısına göre coğrafi kümelemeli, tekrarsız ve ada/feribot kurallarına
 * uygun gün gün plan üretir.
 */
export function generateItinerary(city: City, days: number): ItineraryRoute {
  const mainlandAttractions = city.attractions.filter((a) => a.accessMode !== "ferry");
  const ferryAttractions = city.attractions.filter((a) => a.accessMode === "ferry");
  const mainlandRestaurants = city.restaurants.filter((r) => r.accessMode !== "ferry");
  const ferryRestaurants = city.restaurants.filter((r) => r.accessMode === "ferry");

  const sortedAttractions = sortByImportance(mainlandAttractions);
  const restaurants = mainlandRestaurants.length > 0 ? mainlandRestaurants : [];

  // Farklı adaları (Büyükada, Heybeliada, Bozcaada, Gökçeada vb.) ayrı kümelere ayır.
  const ferryClusters = clusterFerryAttractions(ferryAttractions);

  // Feribot günleri: 1 günlük gezide ada eklenmez; 3+ günde ilk ve son gün ana karaya ayrılır.
  const ferryDayNumbers: number[] = [];
  if (days >= 2 && ferryClusters.length > 0) {
    const lastUsableDay = days >= 3 ? days - 1 : days;
    for (let d = 2; d <= lastUsableDay && ferryDayNumbers.length < ferryClusters.length; d++) {
      ferryDayNumbers.push(d);
    }
  }

  // Ada gününde yalnızca o adadaki (<= 5 km) gerçek bir ada restoranı öğle yemeği olabilir;
  // anakara restoranı asla iki ada durağının arasına sokulmaz.
  const islandRestaurantFor = (cluster: Attraction[], usedIds: Set<string>): Restaurant | undefined => {
    if (ferryRestaurants.length === 0 || cluster.length === 0) return undefined;
    const anchor = cluster[0].location;
    const islandName = extractIslandKey(`${cluster[0].name} ${cluster[0].address} ${cluster[0].description}`);
    const eligible = ferryRestaurants.filter((r) => {
      if (islandName) {
        const rIsland = extractIslandKey(`${r.name} ${r.address} ${r.description}`);
        if (rIsland && rIsland !== islandName) return false;
      }
      if (anchor && r.location && haversineDistanceKm(anchor, r.location) > 5) return false;
      return true;
    });
    if (eligible.length === 0) return undefined;
    const unused = eligible.filter((r) => !usedIds.has(r.id));
    const pool = unused.length > 0 ? unused : eligible;
    if (!anchor) return pool[0];
    return [...pool].sort((a, b) => {
      const da = a.location ? haversineDistanceKm(anchor, a.location) : Infinity;
      const db = b.location ? haversineDistanceKm(anchor, b.location) : Infinity;
      return da - db;
    })[0];
  };

  const attractionsPerDay = days <= 2 ? 3 : 2;
  const dayPlans: DayPlan[] = [];
  const remainingAttractions = [...sortedAttractions];
  const usedStopIds = new Set<string>();
  const usedMainlandZones = new Set<string>();
  let ferryClusterCursor = 0;

  const dayThemes = [
    "Şehrin Kalbi",
    "Tarihi Keşif",
    "Doğa ve Manzara",
    "Yerel Yaşam",
    "Sakin Bir Gün",
    "Gizli Köşeler",
    "Deniz ve Lezzet",
    "Kültür Turu",
    "Macera Günü",
    "Rahatlama",
    "Çevre Gezileri",
    "Alışveriş ve Sanat",
    "Fotoğraf Turu",
    "Veda Günü",
  ];

  for (let day = 1; day <= days; day++) {
    const stops: RouteStop[] = [];
    let order = 1;

    const isFerryDay = ferryDayNumbers.includes(day);
    const ferryCluster = isFerryDay ? ferryClusters[ferryClusterCursor++] ?? [] : [];

    // 1. Günün gezilecek yerlerini coğrafi yakınlık ve ilçe bütünlüğüyle seç.
    // Aynı önem düzeyinde farklı bir ilçe/bölge varsa her gün şehrin yeni bir
    // bölgesini (ör. Fatih -> Adalar -> Beyoğlu/Beşiktaş) keşfeder.
    const dayAttractions: Attraction[] = isFerryDay
      ? ferryCluster.filter((a) => !usedStopIds.has(a.id)).slice(0, 2)
      : (() => {
          const unusedIndices = remainingAttractions
            .map((a, i) => ({ a, i }))
            .filter(({ a }) => !usedStopIds.has(a.id));
          if (unusedIndices.length === 0) return [];
          const bestImportance = IMPORTANCE_ORDER[unusedIndices[0].a.importance] ?? 3;
          const freshZonePick = unusedIndices.find(({ a }) => {
            const imp = IMPORTANCE_ORDER[a.importance] ?? 3;
            const zone = extractZone(a.address);
            return imp <= bestImportance && Boolean(zone) && !usedMainlandZones.has(zone);
          });
          const seedIdx = freshZonePick ? freshZonePick.i : unusedIndices[0].i;
          const seed = remainingAttractions.splice(seedIdx, 1)[0];
          const seedZone = extractZone(seed.address);
          if (seedZone) usedMainlandZones.add(seedZone);
          const picked: Attraction[] = [seed];

          while (picked.length < attractionsPerDay && remainingAttractions.length > 0) {
            const lastPicked = picked[picked.length - 1];
            let bestIdx = 0;
            let bestScore = Infinity;

            remainingAttractions.forEach((candidate, i) => {
              if (usedStopIds.has(candidate.id)) return;
              const km =
                lastPicked.location && candidate.location
                  ? haversineDistanceKm(lastPicked.location, candidate.location)
                  : 50;
              const sameZone = seedZone && extractZone(candidate.address) === seedZone;
              // Aynı ilçe/semt içindeki duraklara öncelik ver; kısa mesafede önem sırasını da gözet.
              const importanceTieBreak = (IMPORTANCE_ORDER[candidate.importance] ?? 2) * 0.35;
              const effectiveDist = km * (sameZone ? 0.65 : 1.0) + importanceTieBreak;
              if (effectiveDist < bestScore) {
                bestScore = effectiveDist;
                bestIdx = i;
              }
            });

            if (bestScore === Infinity) break;
            picked.push(remainingAttractions.splice(bestIdx, 1)[0]);
          }
          return picked;
        })();

    dayAttractions.forEach((a) => usedStopIds.add(a.id));

    // 2. Yeme-içme duraklarını günün bölgesine göre ve önceki günlerden TEKRARSIZ seç.
    const usedToday = new Set<string>();
    const usedBeforeToday = new Set(usedStopIds);
    const takeRestaurant = (r: Restaurant | undefined) => {
      if (r) {
        usedToday.add(r.id);
        usedStopIds.add(r.id);
      }
      return r;
    };

    const firstLoc = dayAttractions[0]?.location;
    const lastLoc = dayAttractions[dayAttractions.length - 1]?.location;
    const dayZone = extractZone(dayAttractions[0]?.address);

    const breakfastRestaurant = takeRestaurant(
      pickRestaurant(restaurants, (day - 1) * 3, "breakfast", usedToday, usedBeforeToday, [firstLoc], isFerryDay ? "" : dayZone)
    );

    // Feribot/ada gününde anakaradan öğle yemeği sokulmaz — yalnızca adada doğrulanmış
    // bir restoran varsa öğle molası eklenir, aksi halde ada durakları kesintisiz art arda gelir.
    const lunchRestaurant = takeRestaurant(
      isFerryDay
        ? islandRestaurantFor(ferryCluster, usedBeforeToday)
        : pickRestaurant(
            restaurants,
            (day - 1) * 3 + 1,
            "lunch",
            usedToday,
            usedBeforeToday,
            [firstLoc, dayAttractions[1]?.location],
            dayZone
          )
    );

    const dinnerRestaurant = takeRestaurant(
      pickRestaurant(restaurants, (day - 1) * 3 + 2, "dinner", usedToday, usedBeforeToday, [lastLoc], isFerryDay ? "" : dayZone)
    );

    if (breakfastRestaurant) {
      stops.push({
        order: order++,
        title: diningTitle("Kahvaltı", breakfastRestaurant),
        description: breakfastRestaurant.description,
        duration: "1 saat",
        type: "dining",
        itemId: breakfastRestaurant.id,
        location: breakfastRestaurant.location,
        accessMode: breakfastRestaurant.accessMode,
      });
    }

    dayAttractions.forEach((attraction, idx) => {
      stops.push({
        order: order++,
        title: attraction.name,
        description: attraction.description,
        duration: attraction.duration,
        type: "attraction",
        itemId: attraction.id,
        location: attraction.location,
        tips: attraction.tips,
        accessMode: attraction.accessMode,
      });

      if (idx === 0 && lunchRestaurant) {
        stops.push({
          order: order++,
          title: diningTitle("Öğle Yemeği", lunchRestaurant),
          description: lunchRestaurant.description,
          duration: "1.5 saat",
          type: "dining",
          itemId: lunchRestaurant.id,
          location: lunchRestaurant.location,
          accessMode: lunchRestaurant.accessMode,
        });
      }
    });

    if (dinnerRestaurant) {
      stops.push({
        order: order++,
        title: diningTitle("Akşam Yemeği", dinnerRestaurant),
        description: dinnerRestaurant.description,
        duration: "2 saat",
        type: "dining",
        itemId: dinnerRestaurant.id,
        location: dinnerRestaurant.location,
        accessMode: dinnerRestaurant.accessMode,
      });
    }

    if (!isFerryDay && dayAttractions.length === 0 && sortedAttractions.length > 0) {
      stops.splice(breakfastRestaurant ? 1 : 0, 0, {
        order: 99,
        title: "Serbest Zaman: Sahilde/Çarşıda Keşif",
        description: "Bu gün programsız — kendi hızınızda şehri keşfedin, alışveriş yapın veya dinlenin.",
        duration: "3-4 saat",
        type: "activity",
      });
    }

    // 3. Gün içi gezilecek yerleri en kısa yol sırasına diz (öğün iskeleti sabit).
    const optimizedStops = reorderAttractionStops(stops);
    stops.length = 0;
    stops.push(...optimizedStops);

    // 4. Zaman dilimlerini ata (Sabah / Öğle / Akşam).
    const lunchIdx = stops.findIndex((s) => s.type === "dining" && mealTimeSlot(s.title) === "afternoon");
    const attrPositions = stops.map((s, i) => (s.type === "attraction" ? i : -1)).filter((i) => i >= 0);
    stops.forEach((s, i) => {
      const mealSlot = s.type === "dining" ? mealTimeSlot(s.title) : undefined;
      if (mealSlot) {
        s.timeSlot = mealSlot;
      } else if (lunchIdx >= 0) {
        s.timeSlot = i < lunchIdx ? "morning" : "afternoon";
      } else if (attrPositions.length >= 2) {
        // Öğle yemeği yoksa (ör. ada günü) ilk ada durağı sabah, devamı öğleden sonra
        s.timeSlot = i <= attrPositions[0] ? "morning" : "afternoon";
      } else {
        s.timeSlot = assignTimeSlot(s.order, stops.length);
      }
    });

    // 5. Ardışık duraklar arası transfer tahmini.
    const transfers = [];
    let totalWalkingKm = 0;
    for (let i = 0; i < stops.length - 1; i++) {
      const transfer = estimateTransfer(
        stops[i].order,
        stops[i + 1].order,
        stops[i].location,
        stops[i + 1].location,
        stops[i].accessMode,
        stops[i + 1].accessMode
      );
      if (transfer) {
        transfers.push(transfer);
        if (transfer.mode === "walk") totalWalkingKm += transfer.distanceKm;
      }
    }

    dayPlans.push({
      day,
      title: dayThemes[(day - 1) % dayThemes.length],
      stops,
      transfers,
      totalWalkingKm: Math.round(totalWalkingKm * 10) / 10,
      totalDuration: `${6 + dayAttractions.length * 2} saat`,
      mealSuggestions:
        breakfastRestaurant && lunchRestaurant && dinnerRestaurant
          ? {
              breakfast: breakfastRestaurant,
              lunch: lunchRestaurant,
              dinner: dinnerRestaurant,
            }
          : undefined,
      accommodationSuggestion: city.accommodations[0],
      notes:
        day === days
          ? "Son gün — dönüş yolculuğu için zaman payı bırakın."
          : isFerryDay && !lunchRestaurant
          ? "Ada günü: öğle yemeği ve çay molasını ada merkezindeki yerel lokantalarda planlayabilirsiniz."
          : undefined,
    });
  }

  const importance: ItineraryRoute["importance"] =
    days <= 2 ? "quick-visit" : days <= 5 ? "highlights" : "full-experience";

  return {
    id: `${city.slug}-${days}days`,
    title: `${city.name} İçin ${days} Günlük Rota`,
    description: `${city.name} için otomatik oluşturulmuş, ${days} günlük optimize edilmiş rota`,
    days,
    summary: `${dayPlans.length} günlük plan, ${city.attractions.length} gezilecek yer ve ${city.restaurants.length} restoran verisinden oluşturuldu.`,
    importance,
    dayPlans,
    bestSeason: city.whenToGo,
    budgetPerPerson: city.budget,
    images: city.attractions[0]?.images ?? [],
  };
}

export const AVAILABLE_DURATIONS = [1, 2, 3, 5, 7, 14];
