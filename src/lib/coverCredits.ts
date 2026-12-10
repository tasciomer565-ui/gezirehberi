// Kapak fotoğrafının yazar ve lisans bilgisi (2026-12-10). Veri
// scripts/fetch-cover-credits.ts ile Commons'tan alınır. Yalnızca sunucu
// bileşenlerinden çağrılır; istemci paketine tüm liste girmesin diye bilgi
// sayfadan prop olarak geçirilir.
import credits from "@/lib/data/coverCredits.json";
import { CITY_IMAGE_SOURCES, REGION_IMAGE_SOURCES } from "@/lib/cityImages";

export interface CoverCredit {
  author: string;
  license: string;
  page: string;
}

const CREDITS: Record<string, CoverCredit> = credits;

// getCityImage ile aynı seçim sırası: şehir, yoksa bölge, yoksa Marmara.
export function getCoverCredit(slug: string, regionSlug?: string): CoverCredit | undefined {
  const s = (slug || "").toLowerCase();
  const src = CITY_IMAGE_SOURCES[s] || REGION_IMAGE_SOURCES[regionSlug || ""] || REGION_IMAGE_SOURCES.marmara;
  return src ? CREDITS[src] : undefined;
}

export function getRegionCoverCredit(regionSlug: string): CoverCredit | undefined {
  const src = REGION_IMAGE_SOURCES[regionSlug];
  return src ? CREDITS[src] : undefined;
}
