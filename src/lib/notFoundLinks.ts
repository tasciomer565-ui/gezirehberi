import { getSearchIndex } from "@/lib/data/cities";
import { getPopularDistances } from "@/lib/data/distances";
import type { NotFoundLinks } from "@/components/NotFoundContent";

// 404 sayfasındaki öneriler: ana sayfadaki popüler mesafelerle aynı liste ve
// en çok aranan şehirler (yalnızca var olan sayfalar).
const POPULAR_CITY_SLUGS = ["istanbul", "izmir", "antalya", "kapadokya", "trabzon", "bodrum", "mardin", "fethiye"];

export function getNotFoundLinks(): NotFoundLinks {
  const index = getSearchIndex();
  return {
    cities: POPULAR_CITY_SLUGS.map((s) => index.find((c) => c.slug === s))
      .filter((c): c is NonNullable<typeof c> => Boolean(c))
      .map(({ slug, regionSlug, name }) => ({ slug, regionSlug, name })),
    distances: getPopularDistances().slice(0, 8).map((d) => ({ slug: d.slug, a: d.cityA.name, b: d.cityB.name })),
  };
}
