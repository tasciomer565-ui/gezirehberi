"use client";

import { useSyncExternalStore } from "react";
import { Snowflake } from "lucide-react";
import Link from "@/components/PlainLink";
import { getActiveTours, getUpcomingTourDates, getIstanbulTodayIso, isToursLive, formatTourDate } from "@/lib/data/tours";

const noop = () => () => {};

/**
 * Ana sayfadaki öne çıkan tur promosyon bandı.
 * Bitiş tarihi geçmiş turları ve tarihleri hem derleme (SSR) hem tarayıcı
 * saatinde otomatik gizler; aktif gelecek tarihli tur yoksa hiç render edilmez.
 */
export default function HomeTourPromoCard({ buildToday }: { buildToday: string }) {
  const todayIso = useSyncExternalStore(
    noop,
    () => getIstanbulTodayIso(),
    () => buildToday
  );

  if (!isToursLive()) return null;
  const activeTour = getActiveTours(todayIso)[0];
  const nextDate = activeTour ? getUpcomingTourDates(activeTour, todayIso)[0] : undefined;
  if (!activeTour || !nextDate) return null;

  const price = nextDate.priceTL ? ` · kişi başı ${nextDate.priceTL.toLocaleString("tr-TR")} TL'den` : "";

  return (
    <Link
      href={`/tr/turlar/${activeTour.slug}`}
      className="group mt-8 flex flex-col gap-4 rounded-2xl bg-gradient-to-r from-[#0b2a5b] to-[#1f5fb8] p-5 text-paper shadow-lg transition-transform hover:scale-[1.01] sm:flex-row sm:items-center sm:justify-between sm:p-6"
    >
      <div className="flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15">
          <Snowflake size={26} />
        </span>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-safran">İstanbul Çıkışlı Turlar</p>
          <p className="mt-1 font-display text-2xl italic leading-tight">{activeTour.name}</p>
          <p className="mt-1 text-sm text-paper/80">
            {formatTourDate(nextDate)} · {nextDate.label ?? activeTour.duration}
            {price} · Kayıt WhatsApp&apos;tan
          </p>
        </div>
      </div>
      <span className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-safran px-6 py-3 text-sm font-bold text-ink transition-colors group-hover:bg-paper">
        İstanbul çıkışlı turları gör →
      </span>
    </Link>
  );
}
