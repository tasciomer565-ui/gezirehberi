import { allCities } from "@/lib/data/cities";
import type { City, PlaceRecord } from "@/lib/types";
import { getDistrict } from "@/lib/data/districts";
import { getPlacePhoto } from "@/lib/placeImages";

// Şehrin (ya da ilçenin) kürate yer listesi. Eskiden 500 kayda kadar uydurma
// yerle dolduran üretici burada çalışıyordu; 2026-12-14'te kaldırıldı (zaten
// kapalıydı, yinelenen ve gerçek olmayan içerik üretiyordu).
function curatedPlacesForCity(city: City, type: string, district?: ReturnType<typeof getDistrict>): PlaceRecord[] {
  let baseList: PlaceRecord[] = [];
  if (type === "attractions") baseList = city.attractions || [];
  else if (type === "restaurants") baseList = city.restaurants || [];
  else if (type === "accommodations") baseList = city.accommodations || [];
  else if (type === "localFood") baseList = city.localFood || [];

  // Filter curated base list if district is specified
  if (district) {
    const dNameLower = district.name.toLowerCase();
    // Adres "Mahalle, İlçe, İl" biçiminde: parçalardan biri ilçe adına birebir
    // eşitse yer o ilçededir (2026-11-18; önceden yalnız ad/açıklama
    // aranıyordu, adresi "Beşiktaş" olan Dolmabahçe Beşiktaş sayfasına düşmüyordu).
    const dNameTr = district.name.toLocaleLowerCase("tr");
    baseList = baseList.filter(item =>
      item.name.toLowerCase().includes(dNameLower) ||
      (item.description && item.description.toLowerCase().includes(dNameLower)) ||
      (typeof item.address === "string" &&
        item.address.split(",").some((part: string) => part.trim().toLocaleLowerCase("tr") === dNameTr))
    );
  }

  return baseList;
}

export interface GetPlacesOptions {
  type?: string;
  limit?: number;
  offset?: number;
  sort?: string;
  query?: string;
  districtSlug?: string;
}

export interface GetPlacesResult {
  items: PlaceRecord[];
  totalCount: number;
  hasMore: boolean;
  offset: number;
  limit: number;
}

// Shared place-list resolver used by both the /api/cities/[citySlug]/places route
// (client pagination/filtering) and server components (initial SSR payload) so the
// two never diverge and the first render always has real data, not an empty list.
export function getPlacesForCity(citySlug: string, options: GetPlacesOptions = {}): GetPlacesResult | null {
  const {
    type = "attractions",
    limit = 20,
    offset = 0,
    sort = "popularity",
    query = "",
    districtSlug = "",
  } = options;

  const city = allCities.find((c) => c.slug === citySlug);
  if (!city) return null;

  let district = undefined;
  if (districtSlug) {
    district = getDistrict(citySlug, districtSlug);
  }

  // Curated-only mode (madde 1/34/167 follow-up): the 500-per-category
  // generated filler used to fill this list produced severe near-duplicate
  // content — e.g. İzmir's "nice-to-have" filter returned 163 generated
  // entries from only 54 unique names, with the entire first page being
  // repeats like "Kutlu İzmir Tarihi Çarşı" three times over. The name/suffix
  // combinatorial space per category (≤65 unique names) is structurally too
  // small for 500 items, so collisions are guaranteed, not a hash-quality bug.
  // Only curated entries (~10 per category) are shown; the filler generator
  // was removed 2026-12-14.
  let list = curatedPlacesForCity(city, type, district);

  // Normalize items to prevent client-side crashes from missing fields in curated data.
  //
  // Düzeltme (2026-09-29): fiyatlar önceden pricingEngine.getDynamicPrice'tan
  // geçiyordu — mevsim çarpanı (yaz +%25, kış -%10) + id/hafta hash'inden
  // -%5..+%4 "dalgalanma"; yani kullanıcıya gösterilen müze giriş ücreti
  // dahil tüm fiyatlar her hafta uydurma biçimde değişiyordu. Eksik puan 4.5,
  // eksik yorum sayısı 100 ve eksik fiyat sabit bir değerle dolduruluyordu
  // (2.452 kaydın 1.630'unda puan, hiçbirinde yorum sayısı yok). Artık sadece
  // editörün girdiği gerçek değer gösteriliyor; olmayan alan boş kalıyor.
  list = list.map((item) => {
    return {
      ...item,
      regionSlug: district ? district.regionSlug : city.regionSlug,
      specialties: item.specialties || [],
      features: item.features || [],
      amenities: item.amenities || [],
      ingredients: item.ingredients || [],
      diningType: item.diningType || "restaurant",
      priceRange: item.priceRange,
      bestSeason: item.bestSeason || "Yıl boyu",
      tips: Array.isArray(item.tips) ? item.tips.join(". ") : (item.tips || ""),
      // Yerin kendi doğrulanmış fotoğrafı (yoksa kartta kategori simgesi)
      photo: type === "attractions" ? getPlacePhoto(item.id) : undefined,
    };
  });

  // Apply Client-Side Full-Text / Fuzzy Search matching (instantly filters by name or description)
  if (query.trim() !== "") {
    const q = query.toLowerCase().trim();
    list = list.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        (item.description && item.description.toLowerCase().includes(q))
    );
  }

  // Apply Sorting logic
  list.sort((a, b) => {
    if (sort === "popularity") {
      // Puan/yorum verisi yok (uydurma değerler 2026-09/10'da kaldırıldı);
      // "Öne çıkanlar" editörün importance alanına göre, eşitlikte kaynak
      // sırası korunur (Array.sort kararlı).
      const rank: Record<string, number> = { "must-see": 0, "should-see": 1, "nice-to-have": 2 };
      return (rank[a.importance ?? ""] ?? 3) - (rank[b.importance ?? ""] ?? 3);
    }
    else if (sort === "price") {
      // Sort by priceSegment / pricePerNight / entranceFee (lowest/free first)
      const getPrice = (item: PlaceRecord) => {
        if (item.priceSegment !== undefined) return item.priceSegment;
        if (item.pricePerNight) {
          const num = parseInt(item.pricePerNight.replace(/[^0-9]/g, ""), 10);
          return isNaN(num) ? 999999 : num;
        }
        if (item.entranceFee !== undefined) {
          const feeStr = String(item.entranceFee).toLowerCase();
          if (feeStr.includes("ücretsiz") || feeStr.includes("free")) return 0;
          const num = parseInt(feeStr.replace(/[^0-9]/g, ""), 10);
          return isNaN(num) ? 999998 : num;
        }
        return 0;
      };
      return getPrice(a) - getPrice(b);
    }
    else if (sort === "alphabetical") {
      return a.name.localeCompare(b.name, "tr");
    }
    return 0;
  });

  // Extract paginated slice
  const totalCount = list.length;
  const paginatedList = list.slice(offset, offset + limit);

  return {
    items: paginatedList,
    totalCount,
    hasMore: offset + limit < totalCount,
    offset,
    limit
  };
}
