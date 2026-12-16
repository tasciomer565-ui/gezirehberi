"use client";

import { useState } from "react";
import Link from "@/components/PlainLink";
import { Fuel, Calculator, ArrowLeftRight } from "lucide-react";

export interface DistanceFuelRow {
  slug: string;
  otherCityName: string;
  distanceKm: number;
  durationLabel: string;
}

type FuelMode = "benzin" | "dizel" | "lpg";

const FUEL_MODES: Record<FuelMode, { label: string; defaultPer100: string; placeholderPrice: string }> = {
  benzin: { label: "Benzin (6,5 L)", defaultPer100: "6.5", placeholderPrice: "Örn: 45,00" },
  dizel: { label: "Dizel (5,5 L)", defaultPer100: "5.5", placeholderPrice: "Örn: 45,50" },
  lpg: { label: "LPG (8,5 L)", defaultPer100: "8.5", placeholderPrice: "Örn: 26,00" },
};

export default function CityDistanceFuelSummary({
  cityName,
  locale,
  rows,
  featuredRows,
}: {
  cityName: string;
  locale: string;
  rows: DistanceFuelRow[];
  featuredRows: DistanceFuelRow[];
}) {
  const [selectedSlug, setSelectedSlug] = useState(featuredRows[0]?.slug ?? rows[0]?.slug ?? "");
  const [fuelMode, setFuelMode] = useState<FuelMode>("benzin");
  const [consumption, setConsumption] = useState("6.5");
  const [unitPrice, setUnitPrice] = useState("");
  const [roundTrip, setRoundTrip] = useState(false);

  const selected = rows.find((r) => r.slug === selectedSlug) ?? rows[0];
  const parseNum = (v: string) => {
    const n = parseFloat(v.replace(",", "."));
    return Number.isFinite(n) && n > 0 ? n : undefined;
  };

  const per100 = parseNum(consumption) ?? 6.5;
  const price = parseNum(unitPrice);
  const multiplier = roundTrip ? 2 : 1;

  const calcLiters = (km: number) => (km * multiplier * per100) / 100;
  const calcCost = (km: number) => (price !== undefined ? calcLiters(km) * price : undefined);

  const handleModeChange = (mode: FuelMode) => {
    setFuelMode(mode);
    setConsumption(FUEL_MODES[mode].defaultPer100);
  };

  if (!selected) return null;

  const selectedKm = Math.round(selected.distanceKm) * multiplier;
  const selectedLiters = calcLiters(selected.distanceKm);
  const selectedCost = calcCost(selected.distanceKm);

  return (
    <section className="mt-10 rounded-2xl border border-ink/10 bg-paper p-5 shadow-sm sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-kiremit">
            <Fuel size={14} /> Tahmini Yakıt Hesaplayıcı ve Özeti
          </div>
          <h2 className="mt-1 font-display text-2xl italic text-ink">
            {cityName} Çıkışlı Rotalarda Ne Kadar Yakıt Harcanır?
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setRoundTrip((v) => !v)}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
            roundTrip
              ? "border-kiremit bg-kiremit text-paper"
              : "border-ink/15 bg-background text-ink/75 hover:border-kiremit hover:text-kiremit"
          }`}
        >
          <ArrowLeftRight size={12} />
          {roundTrip ? "Gidiş-Dönüş" : "Tek Yön"}
        </button>
      </div>

      <p className="mb-4 text-sm leading-relaxed text-ink/75">
        Ortalama 100 km&apos;de <strong>6,5 L</strong> yakıt tüketen binek bir araç baz alınarak {cityName} çıkışlı popüler
        destinasyonların tahmini yakıt tüketimi aşağıda listelenmiştir. Kendi aracınızın tüketimini ve güncel litre fiyatını
        girerek herhangi bir il için TL maliyetini anında hesaplayabilirsiniz.
      </p>

      {/* Kontroller */}
      <div className="mb-5 space-y-3 rounded-xl border border-ink/10 bg-background/60 p-4">
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(FUEL_MODES) as FuelMode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => handleModeChange(m)}
              className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                fuelMode === m
                  ? "border-kiremit bg-kiremit text-paper font-bold"
                  : "border-ink/15 bg-paper text-ink/75 hover:border-kiremit/50"
              }`}
            >
              {FUEL_MODES[m].label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <label className="text-xs font-semibold text-ink/70">
            Varış Şehri Seçin
            <select
              value={selected.slug}
              onChange={(e) => setSelectedSlug(e.target.value)}
              className="mt-1 w-full rounded-lg border border-ink/15 bg-paper px-3 py-2 text-sm text-ink focus:border-kiremit focus:outline-none"
            >
              {rows.map((r) => (
                <option key={r.slug} value={r.slug}>
                  {r.otherCityName} ({Math.round(r.distanceKm)} km)
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs font-semibold text-ink/70">
            Tüketim (L / 100 km)
            <input
              type="text"
              inputMode="decimal"
              value={consumption}
              onChange={(e) => setConsumption(e.target.value)}
              className="mt-1 w-full rounded-lg border border-ink/15 bg-paper px-3 py-2 text-sm text-ink focus:border-kiremit focus:outline-none"
            />
          </label>
          <label className="text-xs font-semibold text-ink/70">
            Güncel Litre Fiyatı (TL)
            <input
              type="text"
              inputMode="decimal"
              value={unitPrice}
              placeholder={FUEL_MODES[fuelMode].placeholderPrice}
              onChange={(e) => setUnitPrice(e.target.value)}
              className="mt-1 w-full rounded-lg border border-ink/15 bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink/40 focus:border-kiremit focus:outline-none"
            />
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-safran/10 px-3.5 py-2.5 text-sm text-ink/85" aria-live="polite">
          <span className="flex items-center gap-2">
            <Calculator size={15} className="shrink-0 text-kiremit" />
            <span>
              <strong>
                {cityName} – {selected.otherCityName} ({roundTrip ? "Gidiş-Dönüş" : "Tek Yön"}, {selectedKm} km):
              </strong>{" "}
              yaklaşık <strong>{selectedLiters.toFixed(1).replace(".", ",")} L</strong> yakıt
              {selectedCost !== undefined ? (
                <>
                  {" "}· tahmini <strong>{Math.round(selectedCost).toLocaleString("tr-TR")} TL</strong>
                </>
              ) : (
                <span className="text-ink/65"> (TL hesabı için güncel litre fiyatını girin)</span>
              )}
            </span>
          </span>
          <Link
            href={`/${locale}/mesafe/${selected.slug}`}
            className="text-xs font-bold text-kiremit hover:underline shrink-0"
          >
            Detaylı rota ve yakıt →
          </Link>
        </div>
      </div>

      {/* Popüler Rotalar Yakıt Özeti */}
      {featuredRows.length > 0 && (
        <div>
          <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-ink/60">
            Popüler Rotalar — Tahmini Yakıt Özeti ({per100.toString().replace(".", ",")} L/100 km)
          </h3>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredRows.map((r) => {
              const lit = calcLiters(r.distanceKm);
              const cost = calcCost(r.distanceKm);
              return (
                <Link
                  key={r.slug}
                  href={`/${locale}/mesafe/${r.slug}`}
                  className="group rounded-xl border border-ink/10 bg-background/40 p-3.5 transition-colors hover:border-kiremit/50"
                >
                  <div className="text-sm font-bold text-ink group-hover:text-kiremit">
                    {cityName} – {r.otherCityName}
                  </div>
                  <div className="mt-1 text-xs text-ink/65">
                    {Math.round(r.distanceKm) * multiplier} km · {r.durationLabel}
                  </div>
                  <div className="mt-1.5 text-xs font-semibold text-kiremit">
                    ~{lit.toFixed(1).replace(".", ",")} L yakıt
                    {cost !== undefined ? ` · ~${Math.round(cost).toLocaleString("tr-TR")} TL` : ""}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
