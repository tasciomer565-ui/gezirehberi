"use client";

import { useSyncExternalStore } from "react";
import { getAllTours, formatTourDate } from "@/lib/data/tours";

// Ana sayfa tur kutusundaki tarih (2026-12-13). Derlemede bitmemiş ilk tarih
// basılır (buildIndex; hidrasyon bu değerle yapılır, uyumsuzluk olmaz), ardından
// tarayıcı bugünün tarihine göre yeniden seçer. Günlük derleme aksasa bile
// geçmiş tarih gösterilmez; hiç tarih kalmadıysa tarih kısmı gizlenir.

const noop = () => () => {};

export default function TourNextDate({ buildIndex, suffix }: { buildIndex: number; suffix: string }) {
  const tour = getAllTours()[0];
  const idx = useSyncExternalStore(
    noop,
    () => (tour ? tour.dates.findIndex((d) => Date.now() <= new Date(`${d.end}T23:59:59+03:00`).getTime()) : -1),
    () => buildIndex,
  );
  const date = idx >= 0 ? tour?.dates[idx] : undefined;
  return date ? <>{`${formatTourDate(date)}${suffix}`}</> : null;
}
