"use client";

import Link from "@/components/PlainLink";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Heart, Search, ChevronDown, BookOpen, GitCompareArrows, Plane, Snowflake, Route as RouteIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { SearchableCity } from "@/lib/search";
import { regionMeta } from "@/lib/data/regionMeta";
import ThemeToggle from "./ThemeToggle";
import SearchBar from "./SearchBar";
import LanguageSwitcher from "./LanguageSwitcher";
import { getDictionary, Locale, translateDataText, ui } from "@/lib/i18n";
import { isToursLive } from "@/lib/data/tours";

// activeRegionSlugs sunucudan geliyor (layout/not-found) — bu istemci
// bileşeni şehir sayısı için regions.ts'i import ederse tüm şehir verisi
// her sayfanın JS paketine giriyordu. Verilmezse tüm bölgeler gösterilir.
//
// Tek <nav> mimarisi: masaüstü ve mobil aynı semantik <ul><li> gezinti
// listesini responsive CSS ile paylaşır; DOM'da yinelenen link ve dil seçici olmaz.
export default function Header({
  activeRegionSlugs,
  searchIndex,
}: {
  activeRegionSlugs?: string[];
  searchIndex: SearchableCity[];
}) {
  const pathname = usePathname() || "";
  const segments = pathname.split("/");
  const locale = ["tr", "en", "de", "ar", "ru"].includes(segments[1])
    ? (segments[1] as Locale)
    : ("tr" as Locale);

  const dict = getDictionary(locale);
  const activeRegions = activeRegionSlugs
    ? regionMeta.filter((r) => activeRegionSlugs.includes(r.slug))
    : regionMeta;

  const [isRegionsOpen, setIsRegionsOpen] = useState(false);
  const regionsRef = useRef<HTMLLIElement>(null);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (regionsRef.current && !regionsRef.current.contains(event.target as Node)) {
        setIsRegionsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const showTours = locale === "tr" && isToursLive();
  const navPillCls =
    "flex shrink-0 items-center gap-1.5 rounded-full border border-ink/15 px-3 py-1.5 transition-colors hover:border-kiremit hover:text-kiremit lg:rounded-none lg:border-0 lg:px-0 lg:py-0";

  return (
    <header
      data-nosnippet=""
      className="sticky top-0 z-40 border-b border-ink/10 bg-paper/85 backdrop-blur-md shadow-sm no-print"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-y-2 px-4 py-3 sm:px-6 lg:flex-nowrap lg:py-4">
        {/* Marka logosu */}
        <Link href={`/${locale}`} className="order-1 flex items-center gap-2 group">
          <span className="relative h-9 w-9 shrink-0 transition-transform group-hover:scale-105">
            <Image
              src="/logo-header.png"
              alt={locale === "tr" ? "Yol Defterim logosu" : `${dict.nav.logo} logo`}
              fill
              sizes="36px"
              className="object-contain"
              priority
            />
          </span>
          <span className="font-display text-xl italic text-ink group-hover:text-kiremit transition-colors">
            {dict.nav.logo}
          </span>
        </Link>

        {/* Satır içi arama kutusu (tablet ve geniş masaüstü) */}
        <div className="order-2 hidden flex-1 justify-center px-6 md:flex lg:hidden xl:flex">
          <SearchBar index={searchIndex} />
        </div>

        {/* Tek semantik ana gezinti (<nav> + <ul><li>): mobilde yatay kaydırılabilir haplar, masaüstünde satır içi menü */}
        <nav
          data-nosnippet=""
          aria-label={ui(locale, "mainNavigation")}
          className="order-4 -mx-4 w-[calc(100%+2rem)] border-t border-ink/10 px-4 pt-2 sm:-mx-6 sm:w-[calc(100%+3rem)] sm:px-6 lg:order-3 lg:mx-0 lg:w-auto lg:border-t-0 lg:px-0 lg:pt-0"
        >
          <ul className="m-0 flex list-none items-center gap-2 overflow-x-auto pb-0.5 text-xs font-bold text-ink/75 scrollbar-none lg:gap-4 lg:overflow-visible lg:pb-0 lg:text-sm lg:font-semibold lg:text-ink/80 xl:gap-5 max-xl:[&_svg.nav-icon]:hidden">
            <li ref={regionsRef} className="relative flex shrink-0 items-center">
              <Link href={`/${locale}/bolgeler`} className={navPillCls}>
                {dict.nav.regions}
              </Link>
              <button
                type="button"
                onClick={() => setIsRegionsOpen((v) => !v)}
                className="hidden items-center justify-center p-1 hover:text-kiremit transition-colors focus:outline-none lg:inline-flex"
                aria-label={ui(locale, "regionsMenu")}
                aria-expanded={isRegionsOpen}
              >
                <ChevronDown
                  size={13}
                  className={`transition-transform duration-200 ${isRegionsOpen ? "rotate-180" : ""}`}
                />
              </button>
              <AnimatePresence>
                {isRegionsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className={`absolute top-full z-50 mt-2 w-56 rounded-xl border border-ink/10 bg-paper p-1.5 shadow-xl ${
                      locale === "ar" ? "right-0" : "left-0"
                    }`}
                  >
                    <ul className="m-0 list-none p-0">
                      <li>
                        <Link
                          href={`/${locale}/bolgeler`}
                          onClick={() => setIsRegionsOpen(false)}
                          className="block rounded-lg px-2.5 py-1.5 text-xs font-bold text-kiremit hover:bg-kiremit/5 transition-colors"
                        >
                          {dict.nav.allRegions}
                        </Link>
                      </li>
                      <li aria-hidden="true" className="my-1 h-px bg-ink/5" />
                      {activeRegions.map((r) => (
                        <li key={r.slug}>
                          <Link
                            href={`/${locale}/bolgeler/${r.slug}`}
                            onClick={() => setIsRegionsOpen(false)}
                            className="block rounded-lg px-2.5 py-1.5 text-xs font-semibold text-ink/75 hover:bg-ink/[0.03] hover:text-kiremit transition-colors"
                          >
                            {translateDataText(r.name, locale)}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
            <li className="shrink-0">
              <Link href={`/${locale}/mesafe`} className={navPillCls}>
                <RouteIcon size={15} className="nav-icon hidden lg:inline" /> {dict.nav.distances}
              </Link>
            </li>
            <li className="shrink-0">
              <Link href={`/${locale}/havalimani`} className={navPillCls}>
                <Plane size={15} className="nav-icon hidden lg:inline" /> {dict.nav.airports}
              </Link>
            </li>
            {showTours && (
              <li className="shrink-0">
                <Link href="/tr/turlar" className={navPillCls}>
                  <Snowflake size={15} className="nav-icon hidden lg:inline" /> Turlar
                </Link>
              </li>
            )}
            <li className="shrink-0">
              <Link href={`/${locale}/rehberler`} className={navPillCls}>
                <BookOpen size={15} className="nav-icon hidden lg:inline" /> {dict.nav.guides}
              </Link>
            </li>
            <li className="shrink-0">
              <Link href={`/${locale}/karsilastir`} className={navPillCls}>
                <GitCompareArrows size={15} className="nav-icon hidden lg:inline" /> {dict.nav.compare}
              </Link>
            </li>
            <li className="shrink-0">
              <Link href={`/${locale}/kayitlerim`} className={navPillCls}>
                <Heart size={15} className="nav-icon hidden lg:inline" /> {dict.nav.wishlist}
              </Link>
            </li>
          </ul>
        </nav>

        {/* Tek yardımcı araç çubuğu: arama tetikleyici, tema ve dil seçici DOM'da yalnızca bir kez */}
        <div data-nosnippet="" className="order-3 flex items-center gap-2 lg:order-4 lg:ms-4">
          <div className="hidden h-4 w-px bg-ink/15 lg:block" />
          <button
            type="button"
            onClick={() => setIsMobileSearchOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 text-ink bg-paper/60 hover:text-kiremit transition-colors md:hidden lg:flex xl:hidden"
            aria-label={isMobileSearchOpen ? ui(locale, "searchClose") : ui(locale, "searchOpen")}
            aria-expanded={isMobileSearchOpen}
          >
            <Search size={15} />
          </button>
          <ThemeToggle />
          <LanguageSwitcher />
        </div>
      </div>

      <AnimatePresence>
        {isMobileSearchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-ink/10 md:hidden lg:block xl:hidden"
          >
            <div className="px-4 py-3 sm:px-6">
              <SearchBar index={searchIndex} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
