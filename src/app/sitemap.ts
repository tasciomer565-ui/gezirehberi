export const dynamic = "force-static";
import { MetadataRoute } from "next";
import { getAllTours, isToursLive } from "@/lib/data/tours";
import dates from "@/lib/data/sitemapDates.json";
import { regions } from "@/lib/data/regions";
import { allCities } from "@/lib/data/cities";
import { popularDistricts } from "@/lib/data/districts";
import { getTranslatedCitySlugs } from "@/lib/translation/pipeline";
import type { TranslationTargetLocale } from "@/lib/translation/types";
import { getAllGuides } from "@/lib/data/guides";
import { getAllDistancePageData, getCityTableSlugs } from "@/lib/data/distances";
import { getAirportPageSlugs } from "@/lib/data/airportTransfers";
import { getAllPlacePairData } from "@/lib/data/placePairs";
import { getDayTripSlugs } from "@/lib/data/dayTrips";

// Only list locales that are actually indexable site-wide. en/de/ar/ru stay
// out of this base list (report items 22/283 — untranslated content by
// default) so listing them here would just trigger Search Console's
// "submitted URL marked 'noindex'" warning. City pages that DO have real
// per-city translation data get their own entries added below instead,
// mirroring the buildRobots(locale, contentTranslated) per-page override.
const locales = ["tr"];
const CANDIDATE_TRANSLATED_LOCALES: TranslationTargetLocale[] = ["en", "de", "ru", "ar"];

// lastmod, src/lib/data/sitemapDates.json'dan okunur (scripts/generate-sitemap-dates.ts
// tam git geçmişiyle üretir). Cloudflare Pages sığ klon kullandığı için derlemede
// `git log` çağırmak tüm URL'lere aynı sahte tarihi verirdi. Tarih yoksa
// lastModified hiç yazılmaz (uydurma tarih yok). Birden fazla kaynak verilirse
// en yeni olanı alınır.
const sitemapDates = dates as { paths: Record<string, string>; cities: Record<string, string> };

function newest(isoDates: (string | undefined)[]): Date | undefined {
  let best: Date | undefined;
  for (const iso of isoDates) {
    if (!iso) continue;
    const d = new Date(iso);
    if (isNaN(d.getTime())) continue;
    if (!best || d > best) best = d;
  }
  return best;
}

function route(
  url: string,
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
  priority: number,
  sourcePathspec: string | string[],
  extraIso?: string,
  alternates?: MetadataRoute.Sitemap[number]["alternates"]
): MetadataRoute.Sitemap[number] {
  const specs = Array.isArray(sourcePathspec) ? sourcePathspec : [sourcePathspec];
  const lastModified = newest([...specs.map((sp) => sitemapDates.paths[sp]), extraIso]);
  return {
    url,
    changeFrequency,
    priority,
    ...(lastModified ? { lastModified } : {}),
    ...(alternates ? { alternates } : {}),
  };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = "https://www.yoldefterim.com.tr";
  const sitemapRoutes: MetadataRoute.Sitemap = [];
  const seenUrls = new Set<string>();
  const pushRoute = (entry: MetadataRoute.Sitemap[number]) => {
    if (seenUrls.has(entry.url)) return;
    seenUrls.add(entry.url);
    sitemapRoutes.push(entry);
  };

  // Gerçek çeviri önbelleği olan (indexlenebilir) şehirleri önceden yükle;
  // böylece hem TR hem de çevrilmiş EN/DE/RU şehir girişleri birebir eşleşen
  // xhtml:link hreflang alternates bilgisiyle üretilir.
  const cityLookup = allCities.map((c) => ({ slug: c.slug, title: c.title }));
  const translatedByLocale = new Map<TranslationTargetLocale, Set<string>>();
  for (const targetLocale of CANDIDATE_TRANSLATED_LOCALES) {
    const slugs = await getTranslatedCitySlugs(targetLocale, cityLookup);
    if (slugs.size > 0) translatedByLocale.set(targetLocale, slugs);
  }

  const cityAlternates = (regionSlug: string, citySlug: string): MetadataRoute.Sitemap[number]["alternates"] | undefined => {
    const langs: NonNullable<NonNullable<MetadataRoute.Sitemap[number]["alternates"]>["languages"]> = {
      tr: `${siteUrl}/tr/bolgeler/${regionSlug}/${citySlug}`,
    };
    let hasOther = false;
    for (const [targetLocale, slugs] of translatedByLocale.entries()) {
      if (slugs.has(citySlug)) {
        langs[targetLocale] = `${siteUrl}/${targetLocale}/bolgeler/${regionSlug}/${citySlug}`;
        hasOther = true;
      }
    }
    if (!hasOther) return undefined;
    langs["x-default"] = `${siteUrl}/tr/bolgeler/${regionSlug}/${citySlug}`;
    return { languages: langs };
  };

  // Kendi şehir rehberi sayfasına yükseltilmiş slug'ların ilçe yolu olarak
  // sitemap'e sızmasını engelleyen savunma kümesi (ör. izmir/cesme, antalya/kas).
  const promotedCitySlugs = new Set(allCities.map((c) => c.slug));

  locales.forEach((locale) => {
    // 1. Core/Home & Discovery Routes — each backed by its own page.tsx source.
    [
      route(`${siteUrl}/${locale}`, "daily", 1.0, "src/app/[locale]/page.tsx"),
      route(`${siteUrl}/${locale}/bolgeler`, "weekly", 0.9, "src/app/[locale]/bolgeler/page.tsx"),
      route(`${siteUrl}/${locale}/karsilastir`, "monthly", 0.7, "src/app/[locale]/karsilastir/page.tsx"),
      route(`${siteUrl}/${locale}/hakkimizda`, "monthly", 0.5, "src/app/[locale]/hakkimizda/page.tsx"),
      route(`${siteUrl}/${locale}/gizlilik-politikasi`, "monthly", 0.4, "src/app/[locale]/gizlilik-politikasi/page.tsx"),
      route(`${siteUrl}/${locale}/cerez-politikasi`, "monthly", 0.4, "src/app/[locale]/cerez-politikasi/page.tsx"),
      route(`${siteUrl}/${locale}/kullanim-sartlari`, "monthly", 0.4, "src/app/[locale]/kullanim-sartlari/page.tsx"),
      route(`${siteUrl}/${locale}/iletisim`, "monthly", 0.5, "src/app/[locale]/iletisim/page.tsx"),
    ].forEach(pushRoute);

    // 1b. Guides — only listed when real articles exist.
    const guides = getAllGuides();
    if (guides.length > 0) {
      pushRoute(route(`${siteUrl}/${locale}/rehberler`, "weekly", 0.8, "src/lib/data/guides.ts"));
      guides.forEach((guide) => {
        pushRoute(
          route(
            `${siteUrl}/${locale}/rehberler/${guide.slug}`,
            "monthly",
            0.7,
            "src/lib/data/guides.ts",
            guide.updatedAt ?? guide.publishedAt
          )
        );
      });
    }

    // 1b'. Mesafe hub sayfası.
    pushRoute(route(`${siteUrl}/${locale}/mesafe`, "weekly", 0.8, ["src/lib/data/distanceCache.json", "src/lib/data/distances.ts"]));

    // Havalimanı transfer sayfaları.
    const airportSlugs = getAirportPageSlugs();
    if (airportSlugs.length > 0) {
      pushRoute(route(`${siteUrl}/${locale}/havalimani`, "monthly", 0.7, "src/lib/data/airportTransfers.json"));
      airportSlugs.forEach((slug) => {
        pushRoute(route(`${siteUrl}/${locale}/havalimani/${slug}`, "monthly", 0.6, "src/lib/data/airportTransfers.json"));
      });
    }
    pushRoute(route(`${siteUrl}/${locale}/plaka-kodlari`, "monthly", 0.6, "src/lib/data/provinces.ts"));
    pushRoute(route(`${siteUrl}/${locale}/muzeler`, "weekly", 0.7, "src/lib/data/cities"));
    pushRoute(route(`${siteUrl}/${locale}/plajlar`, "weekly", 0.8, ["src/lib/data/beaches.ts", "src/lib/data/cities"]));
    pushRoute(route(`${siteUrl}/${locale}/yoresel-lezzetler`, "weekly", 0.7, "src/lib/data/cities"));

    // Şehirden illere mesafe tablosu sayfaları.
    getCityTableSlugs().forEach((slug) => {
      pushRoute(route(`${siteUrl}/${locale}/mesafe/sehir/${slug}`, "monthly", 0.7, ["src/lib/data/distanceCache.json", "src/lib/data/distances.ts"]));
    });
    sitemapRoutes.push(route(`${siteUrl}/${locale}/gunubirlik`, "monthly", 0.6, ["src/lib/data/dayTrips.ts", "src/lib/data/distanceCache.json"]));
    getDayTripSlugs().forEach((slug) => {
      pushRoute(route(`${siteUrl}/${locale}/gunubirlik/${slug}`, "monthly", 0.7, ["src/lib/data/dayTrips.ts", "src/lib/data/distanceCache.json"]));
    });
    // İstanbul çıkışlı turlar: yalnızca taslak değilken (bkz. tours.ts YAYIN KURALI).
    if (isToursLive()) {
      sitemapRoutes.push(route(`${siteUrl}/${locale}/turlar`, "weekly", 0.6, "src/lib/data/tours.ts"));
      sitemapRoutes.push(route(`${siteUrl}/${locale}/turlar/universite-ogrencileri`, "weekly", 0.6, ["src/lib/data/tours.ts", "src/lib/data/universities.ts"]));
      getAllTours().forEach((t) => {
        sitemapRoutes.push(route(`${siteUrl}/${locale}/turlar/${t.slug}`, "weekly", 0.6, "src/lib/data/tours.ts"));
      });
    }
    getAllPlacePairData().forEach((d) => {
      pushRoute(route(`${siteUrl}/${locale}/mesafe/${d.slug}`, "monthly", 0.5, ["src/lib/data/placeDistances.json", "src/lib/data/placePairs.ts"]));
    });
    getAllDistancePageData().forEach((d) => {
      pushRoute(
        route(`${siteUrl}/${locale}/mesafe/${d.slug}`, "monthly", 0.5, "src/lib/data/distanceCache.json")
      );
    });

    // 2. Region Routes — all backed by the shared regions data file.
    regions.forEach((region) => {
      pushRoute(
        route(`${siteUrl}/${locale}/bolgeler/${region.slug}`, "weekly", 0.8, "src/lib/data/regions.ts")
      );
    });

    // 3. City Routes
    allCities.forEach((city) => {
      pushRoute(
        route(
          `${siteUrl}/${locale}/bolgeler/${city.regionSlug}/${city.slug}`,
          "daily",
          0.8,
          city.slug === "istanbul" ? ["src/lib/data/districtGuides"] : [],
          sitemapDates.cities[city.slug],
          cityAlternates(city.regionSlug, city.slug)
        )
      );
    });

    // 4. Tourist District Routes (Long-Tail Programmatic SEO)
    popularDistricts.forEach((district) => {
      if (promotedCitySlugs.has(district.slug)) return;
      pushRoute(
        route(
          `${siteUrl}/${locale}/bolgeler/${district.regionSlug}/${district.citySlug}/${district.slug}`,
          "daily",
          0.7,
          ["src/lib/data/districts.ts", "src/lib/data/districtGuides"]
        )
      );
    });
  });

  // Gerçek çeviri önbelleğine sahip indexlenebilir EN/DE/RU şehir sayfaları
  // (çevrilmemiş/noindex sayfalar kasıtlı olarak sitemap dışında bırakılır).
  for (const [locale, translatedSlugs] of translatedByLocale.entries()) {
    allCities.forEach((city) => {
      if (!translatedSlugs.has(city.slug)) return;
      pushRoute(
        route(
          `${siteUrl}/${locale}/bolgeler/${city.regionSlug}/${city.slug}`,
          "daily",
          0.8,
          `src/locales/generated/${locale}.cache.json`,
          undefined,
          cityAlternates(city.regionSlug, city.slug)
        )
      );
    });
  }

  return sitemapRoutes;
}
