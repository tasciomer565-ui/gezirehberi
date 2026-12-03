import data from "@/lib/data/placeImages.json";

// Yerlerin kendi fotoğrafları (scripts/find-place-images.ts): Türkçe
// Vikipedi'deki maddesinin görseli; ad ve koordinat eşleşmesiyle doğrulanmış.
// Yalnızca sunucuda (sayfa derlenirken) okunur, istemci paketine girmez;
// karta yalnızca o kartın fotoğrafı gider.
export interface PlacePhoto {
  src: string;
  page: string;
  author: string;
  license: string;
}

const PHOTOS = data as Record<string, PlacePhoto & { file: string; title: string; how: string }>;

export function getPlacePhoto(id: string): PlacePhoto | undefined {
  const p = PHOTOS[id];
  return p ? { src: p.src, page: p.page, author: p.author, license: p.license } : undefined;
}
