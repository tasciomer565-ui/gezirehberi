"use client";

import { motion } from "framer-motion";

import { MapPin } from "lucide-react";
import { getRegionMeta } from "@/lib/data/regionMeta";
import { translateDataText, Locale, getDictionary } from "@/lib/i18n";
import { getCityImage, coverSrcSet } from "@/lib/cityImages";
import type { CoverCredit } from "@/lib/coverCredits";

interface CityHeroProps {
  city: {
    slug: string;
    name: string;
    heroTagline: string;
    region: string;
    regionSlug: string;
  };
  locale?: string;
  credit?: CoverCredit; // sunucu sayfası getCoverCredit ile verir
}

export default function CityHero({ city, locale = "tr", credit }: CityHeroProps) {
  const regionData = getRegionMeta(city.regionSlug);
  const colorAccent = regionData?.gradientFrom ?? "#0F5257";

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  const bgImage = getCityImage(city.slug, city.regionSlug);

  return (
    // Önceden dış sarmalayıcı initial={{ opacity: 0 }} ile, metin bloğu da
    // initial="hidden" ile sunucudan GÖRÜNMEZ geliyordu; hero görseli (LCP
    // öğesi) ve H1 ancak JS yüklenip framer-motion çalışınca boyanıyordu
    // (Lighthouse 2026-09-29, mobil: görsel indikten sonra 3,6-5 sn "render
    // delay", LCP 5,8-8,1 sn). Artık SSR çıktısı doğrudan görünür durumda.
    <div className="relative h-96 overflow-hidden text-paper">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        {/* Düz <img> + srcset: statik sitede next/image boyut üretemiyor; mobil
            ekranlar 480px WebP kapağı alır (bkz. coverSrcSet). */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={bgImage}
          srcSet={coverSrcSet(bgImage)}
          sizes="(max-width: 640px) 420px, 100vw"
          alt={locale === "tr" ? `${city.name} gezilecek yerler ve gezi rehberi` : translateDataText(city.name, locale as Locale)}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover filter brightness-[0.65] contrast-[1.03]"
        />
        {/* Subtle color tint overlay reflecting the region's theme */}
        <div 
          className="absolute inset-0 opacity-15 mix-blend-color"
          style={{ backgroundColor: colorAccent }}
        />
        {/* Premium dark gradient bottom overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-paper via-transparent to-transparent z-10 opacity-95" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent z-10" />
      </div>
      {/* Commons lisansı yazar ve lisansın görünmesini ister (2026-12-10). */}
      {credit && (
        <a
          href={credit.page}
          target="_blank"
          rel="nofollow noopener noreferrer"
          className="absolute right-2 top-2 z-30 max-w-[70%] truncate rounded bg-black/45 px-2 py-0.5 text-[10px] leading-4 text-white/85 hover:text-white"
        >
          {`${locale === "tr" ? "Fotoğraf" : "Photo"}: ${credit.author}${credit.license ? ` · ${credit.license}` : ""} · Wikimedia Commons`}
        </a>
      )}

      <motion.div
        variants={containerVariants}
        initial={false}
        animate="visible"
        className="absolute inset-0 flex flex-col justify-end p-6 sm:p-12 z-20"
      >
        <motion.p
          variants={itemVariants}
          className="mb-3 inline-flex w-fit items-center gap-2 rounded-full bg-safran/20 px-4 py-2 text-xs font-bold uppercase tracking-wide text-kiremit shadow-sm"
        >
          <MapPin size={14} /> {translateDataText(city.region, locale as Locale)}
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="font-display text-4xl italic leading-tight text-paper sm:text-6xl drop-shadow-md"
        >
          {translateDataText(city.name, locale as Locale)}
          {/* H1 önceden sadece şehir adıydı — "X gezilecek yerler" arama
              kalıbını başlık hiyerarşisinde de karşılamak için alt satır. */}
          <span className="mt-2 block font-sans text-base not-italic font-bold tracking-wide text-paper/85 sm:text-xl">
            {getDictionary(locale as Locale).city.h1Subtitle}
          </span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mt-4 max-w-2xl text-lg text-paper/90 font-semibold sm:text-xl drop-shadow"
        >
          {translateDataText(city.heroTagline, locale as Locale)}
        </motion.p>
      </motion.div>
    </div>
  );
}
