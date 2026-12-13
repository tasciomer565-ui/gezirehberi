"use client";

import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";

// Ana sayfadaki "Nereden → Nereye" seçici (2026-12-13). Yalnızca sayfası olan
// çiftler seçilebilir: "Nereye" listesi seçilen şehirle eşleşen şehirlere
// daralır, uydurma mesafe sayfasına gidilmez.
export default function RouteFinder({
  cities,
  routes,
}: {
  cities: { slug: string; name: string }[];
  routes: string[];
}) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const pairs = useMemo(() => {
    const m = new Map<string, Map<string, string>>();
    for (const slug of routes) {
      // slug "a-b"; şehir slug'ları da tire içerebildiği için bilinen şehirlerle böl
      for (const c of cities) {
        if (!slug.startsWith(`${c.slug}-`)) continue;
        const other = slug.slice(c.slug.length + 1);
        if (!cities.some((x) => x.slug === other)) continue;
        if (!m.has(c.slug)) m.set(c.slug, new Map());
        if (!m.has(other)) m.set(other, new Map());
        m.get(c.slug)!.set(other, slug);
        m.get(other)!.set(c.slug, slug);
      }
    }
    return m;
  }, [cities, routes]);

  const fromOptions = cities.filter((c) => pairs.has(c.slug));
  const toOptions = from ? cities.filter((c) => pairs.get(from)?.has(c.slug)) : [];
  const target = from && to ? pairs.get(from)?.get(to) : undefined;

  const selectCls =
    "w-full rounded-full border border-ink/15 bg-paper px-4 py-2.5 text-sm font-semibold text-ink focus:border-kiremit focus:outline-none disabled:opacity-50";

  return (
    <form
      className="mb-8 flex flex-col gap-3 rounded-2xl border border-ink/10 bg-paper p-4 shadow-sm sm:flex-row sm:items-center"
      onSubmit={(e) => {
        e.preventDefault();
        if (target) window.location.href = `/tr/mesafe/${target}`;
      }}
    >
      <label className="sr-only" htmlFor="rf-from">
        Nereden
      </label>
      <select
        id="rf-from"
        className={selectCls}
        value={from}
        onChange={(e) => {
          setFrom(e.target.value);
          setTo("");
        }}
      >
        <option value="">Nereden</option>
        {fromOptions.map((c) => (
          <option key={c.slug} value={c.slug}>
            {c.name}
          </option>
        ))}
      </select>
      <ArrowRight size={18} className="hidden shrink-0 text-kiremit sm:block rtl:-scale-x-100" aria-hidden />
      <label className="sr-only" htmlFor="rf-to">
        Nereye
      </label>
      <select id="rf-to" className={selectCls} value={to} disabled={!from} onChange={(e) => setTo(e.target.value)}>
        <option value="">{from ? "Nereye" : "Önce kalkış şehrini seç"}</option>
        {toOptions.map((c) => (
          <option key={c.slug} value={c.slug}>
            {c.name}
          </option>
        ))}
      </select>
      <button
        type="submit"
        disabled={!target}
        className="shrink-0 rounded-full bg-kiremit px-6 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-ink disabled:cursor-not-allowed disabled:opacity-50"
      >
        Mesafeyi Gör
      </button>
    </form>
  );
}
