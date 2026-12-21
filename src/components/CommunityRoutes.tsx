"use client";

import { useState, useEffect } from "react";
import { Users, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { fetchCommunityRoutes, fetchCommunityStats, CommunityRoute, CommunityStats } from "@/lib/communityApi";
import { getDictionary, Locale } from "@/lib/i18n";
import { Attraction } from "@/lib/types";
import UserRouteCard from "./UserRouteCard";
import RouteBuilder from "./RouteBuilder";

interface CommunityRoutesProps {
  // Genel tutuldu (City objesi değil) — hem şehir hem ilçe sayfalarından aynı
  // bileşen kullanılabiliyor. İlçelerin kendi curated attraction listesi yok,
  // bu yüzden ilçe sayfası kendi slug'ını (identitySlug) + ebeveyn şehrin
  // attractions listesini geçiriyor (report follow-up, Bulgu 3).
  identitySlug: string;
  regionSlug: string;
  attractions: Attraction[];
  locale: string;
}

export default function CommunityRoutes({ identitySlug, regionSlug, attractions, locale }: CommunityRoutesProps) {
  const dict = getDictionary(locale as Locale);
  const [routes, setRoutes] = useState<CommunityRoute[]>([]);
  const [loadFailed, setLoadFailed] = useState(false);
  const [isBuilderOpen, setIsBuilderOpen] = useState(false);
  const [sort, setSort] = useState<"newest" | "popular">("newest");
  const [stats, setStats] = useState<CommunityStats | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetchCommunityRoutes(identitySlug, sort, controller.signal).then((res) => {
      if (controller.signal.aborted) return;
      if (res.error) {
        setRoutes([]);
        setLoadFailed(true);
      } else {
        setRoutes(res.routes);
        setLoadFailed(false);
      }
    });
    return () => {
      controller.abort();
    };
  }, [identitySlug, sort]);

  useEffect(() => {
    const controller = new AbortController();
    fetchCommunityStats(identitySlug, controller.signal).then((s) => {
      if (!controller.signal.aborted) setStats(s);
    });
    return () => {
      controller.abort();
    };
  }, [identitySlug]);

  const handlePublish = (newRoute: CommunityRoute) => {
    setRoutes((prev) => [newRoute, ...prev]);
    setLoadFailed(false);
    setIsBuilderOpen(false);
  };

  // API hatasında (4xx/5xx/499/abort/timeout) DOM'a hata metni basmak yerine
  // bölümü sessizce gizle; böylece Googlebot hata veya zayıf içerik indekslemez.
  if (loadFailed && !isBuilderOpen && routes.length === 0) {
    return null;
  }

  return (
    <section data-nosnippet="" className="mt-16 border-t border-ink/10 pt-12 no-print">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-kiremit/10 text-kiremit shadow-sm">
            <Users size={18} />
          </span>
          <div>
            <h3 className="font-display text-2xl italic text-ink">
              {dict.community.title}
            </h3>
            {routes.length > 0 && (
              <p className="text-xs text-ink/65 font-semibold">
                {`${routes.length} ${dict.community.routesSharedCountSuffix}`}
              </p>
            )}
            {stats && (stats.routeCount > 0 || stats.commentCount > 0 || stats.likeCount > 0) && (
              <p className="mt-0.5 text-[11px] text-ink/65 font-semibold">
                {dict.community.statsSummary
                  .replace("{routes}", String(stats.routeCount))
                  .replace("{comments}", String(stats.commentCount))
                  .replace("{likes}", String(stats.likeCount))}
              </p>
            )}
          </div>
        </div>

        {!isBuilderOpen && (
          <button
            type="button"
            onClick={() => setIsBuilderOpen(true)}
            className="flex items-center gap-1.5 rounded-full bg-kiremit px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-paper shadow-md hover:bg-ink hover:scale-105 transition-all focus:outline-none"
          >
            <Plus size={14} />
            {dict.community.shareYourRoute}
          </button>
        )}
      </div>

      {/* Custom Route Builder Wizard */}
      <AnimatePresence>
        {isBuilderOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mt-6 mb-8"
          >
            <RouteBuilder
              citySlug={identitySlug}
              regionSlug={regionSlug}
              attractions={attractions}
              locale={locale}
              onPublish={handlePublish}
              onClose={() => setIsBuilderOpen(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Shared Community Routes Feed — yalnızca gerçekten paylaşılmış rota varsa gösterilir */}
      {routes.length > 0 && (
        <div className="mt-6">
          {routes.length > 1 && (
            <div className="mb-4 flex items-center justify-end gap-2">
              {(["newest", "popular"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    if (option !== sort) setSort(option);
                  }}
                  className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                    sort === option
                      ? "bg-kiremit text-paper"
                      : "border border-ink/15 text-ink/65 hover:border-kiremit hover:text-kiremit"
                  }`}
                >
                  {option === "newest" ? dict.community.sortNewest : dict.community.sortPopular}
                </button>
              ))}
            </div>
          )}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {routes.map((route) => (
              <UserRouteCard key={route.id} route={route} locale={locale} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
