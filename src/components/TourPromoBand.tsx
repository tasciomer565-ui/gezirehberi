"use client";

import { useSyncExternalStore } from "react";
import { Snowflake } from "lucide-react";
import Link from "@/components/PlainLink";
import { getActiveTours, getUpcomingTourDates, getIstanbulTodayIso, isToursLive, formatTourDate } from "@/lib/data/tours";

// İstanbul ve Bursa ile ilgili sayfalarda (mesafe, günübirlik, şehir) tur
// bandı: yalnızca TR, yalnızca tur yayındayken ve gelecek tarihli en az bir
// tur varken görünür. buildToday sunucu bileşeninden gelir (hidrasyon uyumu);
// tarayıcıda bugünün İstanbul tarihine göre güncellenir, böylece tüm tarihler
// geçince yeni derleme olmasa bile bant boş kutu bırakmadan gizlenir.

const TOUR_SLUG_CITIES = new Set(["istanbul", "bursa"]);

const noop = () => () => {};

export default function TourPromoBand({
  source,
  cities,
  buildToday,
}: {
  source: string;
  cities: string[];
  buildToday: string;
}) {
  const relevant = cities.some((s) => TOUR_SLUG_CITIES.has(s));
  const todayIso = useSyncExternalStore(
    noop,
    () => getIstanbulTodayIso(),
    () => buildToday
  );

  if (!relevant || !isToursLive()) return null;

  const activeTour = getActiveTours(todayIso)[0];
  const nextDate = activeTour ? getUpcomingTourDates(activeTour, todayIso)[0] : undefined;
  if (!activeTour || !nextDate) return null;

  // Fiyat yalnızca o tarihin kendi fiyatından (fiyatı bilinmeyen tarihte gösterilmez).
  const price = nextDate.priceTL ? `${nextDate.priceTL.toLocaleString("tr-TR")} TL'den` : null;

  return (
    <Link
      href={`/tr/turlar/${activeTour.slug}?ref=${encodeURIComponent(source)}`}
      className="group my-10 flex flex-col gap-4 rounded-2xl bg-gradient-to-r from-[#0b2a5b] to-[#1f5fb8] p-5 text-paper shadow-lg transition-transform hover:scale-[1.01] sm:flex-row sm:items-center sm:justify-between sm:p-6 no-print"
    >
      <div className="flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15">
          <Snowflake size={26} />
        </span>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-safran">İstanbul Çıkışlı Tur</p>
          <p className="mt-1 font-display text-2xl italic leading-tight">{activeTour.name}</p>
          <p className="mt-1 text-sm text-paper/80">
            {formatTourDate(nextDate)} · {nextDate.label ?? activeTour.duration}
            {price ? ` · kişi başı ${price}` : ""} · Ulaşım, otel ve yemekler dahil
          </p>
        </div>
      </div>
      <span className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-safran px-6 py-3 text-sm font-bold text-ink transition-colors group-hover:bg-paper">
        Programı ve fiyatları gör →
      </span>
    </Link>
  );
}
