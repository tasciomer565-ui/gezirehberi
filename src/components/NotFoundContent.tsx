"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Compass, MapPin, Route } from "lucide-react";
import Link from "@/components/PlainLink";
import SearchBar from "@/components/SearchBar";
import { LOCALES, Locale, translateDataText, ui } from "@/lib/i18n";
import type { SearchableCity } from "@/lib/search";
import { TITLE_SUFFIX } from "@/lib/metaText";

// 404 içeriği (2026-12-14): statik sitede tüm diller için tek bir 404.html
// var (Cloudflare her eksik adreste onu döner). Dil bu yüzden adresten,
// tarayıcıda okunur; derlemede/hidrasyonda Türkçe başlar.
const noop = () => () => {};
function localeFromPath(): Locale {
  const seg = window.location.pathname.split("/")[1] as Locale;
  return LOCALES.includes(seg) ? seg : "tr";
}

export interface NotFoundLinks {
  cities: { slug: string; regionSlug: string; name: string }[];
  distances: { slug: string; a: string; b: string }[];
}

export default function NotFoundContent({ searchIndex, links }: { searchIndex: SearchableCity[]; links: NotFoundLinks }) {
  const locale = useSyncExternalStore(noop, localeFromPath, () => "tr" as Locale);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    document.title = `${ui(locale, "pageNotFound")}${TITLE_SUFFIX}`;
  }, [locale]);

  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-6">
      <span className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-kiremit/10 text-kiremit">
        <Compass size={32} aria-hidden />
      </span>
      <h1 className="font-display text-4xl italic text-ink">{ui(locale, "nfTitle")}</h1>
      <p className="mt-4 text-ink/70">{ui(locale, "nfText")}</p>

      <div className="mt-8 w-full max-w-xl">
        <SearchBar index={searchIndex} variant="hero" />
      </div>

      <div className="mt-12 grid w-full gap-8 text-start sm:grid-cols-2">
        <section>
          <h2 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-ink/70">
            <MapPin size={15} aria-hidden /> {ui(locale, "popularCities")}
          </h2>
          <ul className="flex flex-wrap gap-2">
            {links.cities.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/${locale}/bolgeler/${c.regionSlug}/${c.slug}`}
                  className="inline-block rounded-full border border-ink/15 px-3 py-1.5 text-sm text-ink hover:border-kiremit hover:text-kiremit"
                >
                  {translateDataText(c.name, locale)}
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-ink/70">
            <Route size={15} aria-hidden /> {ui(locale, "popularDistances")}
          </h2>
          <ul className="space-y-1.5">
            {links.distances.map((d) => (
              <li key={d.slug}>
                <Link href={`/${locale}/mesafe/${d.slug}`} className="text-sm text-ink hover:text-kiremit hover:underline">
                  {translateDataText(d.a, locale)} – {translateDataText(d.b, locale)}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <Link
        href={`/${locale}/bolgeler`}
        className="mt-12 rounded-full bg-kiremit px-6 py-3 text-sm font-semibold text-paper hover:bg-ink transition-colors"
      >
        {ui(locale, "exploreRegions")}
      </Link>
    </div>
  );
}
