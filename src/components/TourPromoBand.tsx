"use client";

import { useSyncExternalStore } from "react";
import { Snowflake } from "lucide-react";
import Link from "@/components/PlainLink";
import { getAllTours, isToursLive, formatTourDate } from "@/lib/data/tours";

// İstanbul ve Bursa ile ilgili sayfalarda (mesafe, günübirlik, şehir) tur
// bandı (2026-12-02, kullanıcı kararı): reklam bütçesi yokken sitenin kendi
// İstanbul/Bursa trafiğini Uludağ turuna yönlendirir. Yalnızca TR, yalnızca
// tur yayındayken ve turun son gününe kadar görünür. Site statik derlendiği
// için bitiş tarihi tarayıcıda da kontrol edilir: tur bittikten sonra yeni bir
// derleme olmasa da bant kendiliğinden gizlenir.

const TOUR_SLUG_CITIES = new Set(["istanbul", "bursa"]);

const noop = () => () => {};

export default function TourPromoBand({ source, cities }: { source: string; cities: string[] }) {
  const relevant = cities.some((s) => TOUR_SLUG_CITIES.has(s));
  const tour = getAllTours()[0];
  const date = tour?.dates[0];
  const endMs = date ? new Date(`${date.end}T23:59:59+03:00`).getTime() : 0;
  // Sunucuda (derlemede) görünür kabul edilir; tarayıcıda tarih geçtiyse gizlenir.
  const stillOn = useSyncExternalStore(noop, () => Date.now() <= endMs, () => true);
  if (!relevant || !tour || !date || !isToursLive() || !stillOn) return null;

  const from = tour.hotels?.reduce((min, h) => (h.priceTL && !h.soldOut && h.priceTL < min ? h.priceTL : min), Infinity);
  const price = from && Number.isFinite(from) ? `${from.toLocaleString("tr-TR")} TL'den` : null;

  return (
    <Link
      href={`/tr/turlar/${tour.slug}?ref=${encodeURIComponent(source)}`}
      className="group my-10 flex flex-col gap-4 rounded-2xl bg-gradient-to-r from-[#0b2a5b] to-[#1f5fb8] p-5 text-paper shadow-lg transition-transform hover:scale-[1.01] sm:flex-row sm:items-center sm:justify-between sm:p-6 no-print"
    >
      <div className="flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15">
          <Snowflake size={26} />
        </span>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-safran">İstanbul Çıkışlı Tur</p>
          <p className="mt-1 font-display text-2xl italic leading-tight">{tour.name}</p>
          <p className="mt-1 text-sm text-paper/80">
            {formatTourDate(date)} · {date.label ?? tour.duration}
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
