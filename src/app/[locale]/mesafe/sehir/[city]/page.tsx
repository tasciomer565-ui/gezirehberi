import Link from "@/components/PlainLink";
import { notFound } from "next/navigation";
import { Route as RouteIcon, Compass, BookOpen, MapPinned, Utensils, Plane, Waves, Coffee, ShieldAlert, Scale } from "lucide-react";
import { Locale, buildAlternates, buildRobots, buildPageSocialMeta, translateDataText, ui } from "@/lib/i18n";
import { allCities } from "@/lib/data/cities";
import {
  getDistanceLinksForCity,
  getCityTableSlugs,
  CITY_TABLE_MIN_ROWS,
  formatDuration,
  getCityRouteHighlights,
} from "@/lib/data/distances";
import { getGuidesForCity } from "@/lib/data/guides";
import { getAllBeaches, getBeachesForCity } from "@/lib/data/beaches";
import { getDayTripSlugs } from "@/lib/data/dayTrips";
import { getCityAirports, airportSlug } from "@/lib/data/airports";
import { getAirportPageSlugs } from "@/lib/data/airportTransfers";
import { ablative, dative } from "@/lib/trSuffix";

import Breadcrumbs from "@/components/Breadcrumbs";
import AdSlot from "@/components/AdSlot";
import TourPromoBand from "@/components/TourPromoBand";
import { getIstanbulTodayIso } from "@/lib/data/tours";
import { CITY_CODES } from "@/lib/data/cityCodes";
import JsonLd from "@/components/JsonLd";
import FAQAccordion, { type FAQItem } from "@/components/FAQAccordion";
import CityDistanceFuelSummary from "@/components/CityDistanceFuelSummary";
import { buildCityDistanceTableSeo } from "@/lib/seo";

function getCityTable(slug: string) {
  const city = allCities.find((c) => c.slug === slug);
  if (!city) return undefined;
  const rows = getDistanceLinksForCity(slug);
  if (rows.length < CITY_TABLE_MIN_ROWS) return undefined;
  return { city, rows };
}

// "X'e en yakın iller" sorguları (2026-12-09 GSC: 386 sorgu, konum 5-7) için
// tablo satırları il bazına indirgenir: il olmayan yerler (Kapadokya, Kaş,
// Marmaris...) bağlı oldukları ille etiketlenir, aynı il bir kez (en yakın
// satırıyla) sayılır, şehrin kendi ili atlanır. Mesafe o yere olduğu için
// etiket "Nevşehir (Kapadokya) 234 km" biçimindedir; il merkezine mesafe uydurulmaz.
const TOTAL_PROVINCES = 81;
const normName = (s: string) => s.toLocaleLowerCase("tr-TR").normalize("NFD").replace(/[̀-ͯ]/g, "");
type TableRow = ReturnType<typeof getDistanceLinksForCity>[number];
function provinceRows(citySlug: string, rows: TableRow[]) {
  const own = CITY_CODES[citySlug]?.[0];
  const seen = new Set<string>(own ? [normName(own)] : []);
  const out: (TableRow & { province: string; label: string })[] = [];
  for (const r of rows) {
    const province = CITY_CODES[r.otherCitySlug]?.[0];
    if (!province) continue;
    const key = normName(province);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ ...r, province, label: key === normName(r.otherCityName) ? r.otherCityName : `${province} (${r.otherCityName})` });
  }
  // Tablo 81 ilin hepsini kapsıyorsa "en uzak il" söylenebilir; eksikse söylenmez.
  return { list: out, complete: seen.size >= TOTAL_PROVINCES };
}

export async function generateStaticParams() {
  return getCityTableSlugs().map((city) => ({ city }));
}

function formatDurationShort(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return [h > 0 ? `${h} sa` : null, m > 0 ? `${m} dk` : null].filter(Boolean).join(" ");
}

const POPULAR_HUB_SLUGS = ["istanbul", "ankara", "izmir", "antalya", "bursa", "adana", "trabzon", "konya"];

export async function generateMetadata(props: { params: Promise<{ city: string; locale: string }> }) {
  const params = await props.params;
  const locale = (params.locale || "tr") as Locale;
  const data = getCityTable(params.city);
  if (!data) return { title: ui(locale, "pageNotFound") };
  const { city, rows } = data;
  const nearest = rows[0];
  const seo = buildCityDistanceTableSeo(city.name, rows.length, nearest.otherCityName, Math.round(nearest.distanceKm));
  const title =
    locale === "tr"
      ? seo.title
      : `Distances from ${translateDataText(city.name, locale)} to Other Cities`;
  const description =
    locale === "tr"
      ? seo.description
      : `Road distance and driving time from ${translateDataText(city.name, locale)} to ${rows.length} cities in Turkey.`;
  const path = `/mesafe/sehir/${city.slug}`;
  return {
    title,
    description,
    robots: buildRobots(locale),
    alternates: buildAlternates(locale, path),
    ...buildPageSocialMeta(locale, path, title, description),
  };
}

export default async function CityDistanceTablePage(props: { params: Promise<{ city: string; locale: string }> }) {
  const params = await props.params;
  const locale = (params.locale || "tr") as Locale;
  const isTr = locale === "tr";
  const data = getCityTable(params.city);
  if (!data) notFound();
  const { city, rows } = data;
  const name = translateDataText(city.name, locale);
  const from = ablative(city.name);
  const nearest = rows[0];
  const farthest = rows[rows.length - 1];
  const withinThreeHours = rows.filter((r) => r.durationMin <= 180);
  const provinces = provinceRows(city.slug, rows);
  const nearestProv = provinces.list[0];
  const farthestProv = provinces.complete ? provinces.list[provinces.list.length - 1] : undefined;
  const nearList = provinces.list.slice(0, 5);
  const provWithinThree = provinces.list.filter((r) => r.durationMin <= 180).length;
  const km = (n: number) => `${Math.round(n)} km`;
  const hasDayTrip = getDayTripSlugs().includes(city.slug);

  const highlights = getCityRouteHighlights(city.slug);
  const relatedGuides = getGuidesForCity(city.slug);
  const hasDayTrips = getDayTripSlugs().includes(city.slug);
  const cityAirport = getCityAirports(city.slug)[0];
  const airportPages = new Set(getAirportPageSlugs());
  const airportHref =
    cityAirport && airportPages.has(airportSlug(cityAirport.airport))
      ? `/${locale}/havalimani/${airportSlug(cityAirport.airport)}`
      : undefined;

  // Popüler 5-6 hedef şehir (İstanbul, Ankara, İzmir, Antalya, Bursa vb.)
  const hubTargets = POPULAR_HUB_SLUGS.filter((s) => s !== city.slug)
    .map((s) => rows.find((r) => r.otherCitySlug === s))
    .filter((r): r is (typeof rows)[number] => Boolean(r));
  const featuredRows = [
    ...hubTargets,
    ...rows.filter((r) => !hubTargets.some((h) => h.slug === r.slug)),
  ].slice(0, 6);

  // En yakın sahil/plaj şehri hesabı (gerçek beaches.ts verisinden)
  const coastalCitySlugs = new Set(getAllBeaches().map((b) => b.citySlug));
  const ownBeaches = getBeachesForCity(city.slug);
  const nearestCoastalRow = rows.find((r) => coastalCitySlugs.has(r.otherCitySlug));

  // Yapısal ve kullanıcıya görünür SSS (popüler 3-5 destinasyon + en yakın sahil + yakın şehirler)
  const faqItems: FAQItem[] = isTr
    ? [
        ...(nearestProv
          ? [
              {
                q: `${dative(city.name)} en yakın il hangisi?`,
                a: `Karayoluyla ${dative(city.name)} en yakın il ${nearestProv.label}: ${km(nearestProv.distanceKm)} (${Math.round(nearestProv.distanceKm)} kilometre), yaklaşık ${formatDuration(nearestProv.durationMin, locale)}.${nearList.length > 1 ? ` En yakın iller sırasıyla: ${nearList.map((r) => `${r.label} ${km(r.distanceKm)}`).join(", ")}.` : ""}`,
              },
            ]
          : []),
        ...(farthestProv
          ? [
              {
                q: `${from} en uzak il hangisi?`,
                a: `Karayoluyla ${from} en uzak il ${farthestProv.label}: ${km(farthestProv.distanceKm)} (${Math.round(farthestProv.distanceKm)} kilometre), yaklaşık ${formatDuration(farthestProv.durationMin, locale)} sürüş.`,
              },
            ]
          : []),
        ...hubTargets.slice(0, 3).map((r) => {
          const km = Math.round(r.distanceKm);
          const lit = ((r.distanceKm * 6.5) / 100).toFixed(1).replace(".", ",");
          return {
            q: `${city.name} - ${r.otherCityName} arası kaç km ve araçla kaç saat sürer?`,
            a: `${city.name} ile ${r.otherCityName} arası karayoluyla yaklaşık ${km} km'dir. Özel araçla normal trafikte ortalama ${formatDuration(r.durationMin, locale)} sürer; 100 km'de 6,5 L tüketen bir araçla tek yön yaklaşık ${lit} litre yakıt harcanır.`,
          };
        }),
        ...(ownBeaches.length > 0
          ? [
              {
                q: `${city.name} merkezden en yakın sahil ve plajlar hangileri?`,
                a: `${city.name} kıyılarında ${ownBeaches.slice(0, 3).map((b) => b.name).join(", ")} öne çıkar.${nearestCoastalRow ? ` Çevre illerdeki en yakın kıyı rotası ise ${nearestCoastalRow.otherCityName} (${Math.round(nearestCoastalRow.distanceKm)} km, ~${formatDuration(nearestCoastalRow.durationMin, locale)}).` : ""}`,
              },
            ]
          : nearestCoastalRow
          ? [
              {
                q: `${city.name} merkezden en yakın sahil şehri kaç km?`,
                a: `Tablodaki kıyı şehirleri arasında ${dative(city.name)} en yakın sahil destinasyonu ${nearestCoastalRow.otherCityName}: karayoluyla ${Math.round(nearestCoastalRow.distanceKm)} km, araçla trafiksiz yaklaşık ${formatDuration(nearestCoastalRow.durationMin, locale)} sürer.`,
              },
            ]
          : []),
        {
          q: `${from} 3 saatte hangi şehirlere gidilir?`,
          a:
            withinThreeHours.length > 0
              ? `${from} karayoluyla 3 saatten kısa sürede ulaşılabilen şehirler: ${withinThreeHours
                  .slice(0, 8)
                  .map((r) => `${r.otherCityName} (${Math.round(r.distanceKm)} km)`)
                  .join(", ")}.`
              : `Tablodaki şehirlerin hiçbiri ${from} 3 saatten kısa sürmüyor; en yakını ${nearest.otherCityName} (${formatDuration(nearest.durationMin, locale)}).`,
        },
      ]
    : [];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  const fuelRows = rows.map((r) => ({
    slug: r.slug,
    otherCityName: r.otherCityName,
    distanceKm: r.distanceKm,
    durationLabel: formatDurationShort(r.durationMin),
  }));
  const featuredFuelRows = featuredRows.map((r) => ({
    slug: r.slug,
    otherCityName: r.otherCityName,
    distanceKm: r.distanceKm,
    durationLabel: formatDurationShort(r.durationMin),
  }));

  const comparePeer = hubTargets[0] ?? nearest;

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      {faqItems.length > 0 && <JsonLd data={faqSchema} />}
      <Breadcrumbs
        withSchema
        items={[
          { label: isTr ? "Ana Sayfa" : "Home", href: `/${locale}` },
          { label: isTr ? "Mesafeler" : "Distances", href: `/${locale}/mesafe` },
          { label: isTr ? `${from} Mesafeler` : name },
        ]}
      />
      <h1 className="mb-4 font-display text-3xl italic text-ink sm:text-4xl">
        {isTr ? `${from} İllere Mesafe Tablosu (2026): Kaç Km, Kaç Saat?` : `Distances from ${name}`}
      </h1>
      <p className="mb-8 max-w-3xl text-base leading-relaxed text-ink/75">
        {isTr
          ? `${from} ${rows.length} şehre gerçek karayolu mesafeleri (km), araçla ortalama sürüş süreleri ve 100 km'de 6,5 L tüketim bazlı yakıt tahminleri yakından uzağa sıralı. Herhangi bir satıra tıklayarak güzergah, otoyol ve yol üstü mola duraklarını görebilirsiniz.`
          : `Road distance and average driving time from ${name} to ${rows.length} cities, nearest first.`}
      </p>
      {isTr && nearList.length > 0 && (
        <p className="-mt-4 mb-8 max-w-3xl text-base leading-relaxed text-ink/85">
          <strong>{`${dative(city.name)} karayoluyla en yakın iller: `}</strong>
          {nearList.map((r) => `${r.label} ${km(r.distanceKm)}`).join(", ")}
          {"."}
        </p>
      )}
      {/* 2026-12-01: en yüksek TO'lu iki sayfa türü (mesafe tablosu %0,72,
          günübirlik %2,26) birbirine bağlı değildi. */}
      {isTr && hasDayTrip && (
        <p className="-mt-4 mb-8 text-sm">
          <Link href={`/${locale}/gunubirlik/${city.slug}`} className="font-bold text-kiremit hover:underline">
            {`${dative(city.name)} yakın yerler: günübirlik gidilecek rotalar →`}
          </Link>
        </p>
      )}

      <div className="mb-10 grid grid-cols-3 gap-2 sm:gap-3">
        <div className="rounded-lg border border-ink/10 bg-paper p-3 shadow-sm sm:p-4">
          <div className="text-[10px] font-bold uppercase tracking-wider text-kiremit sm:text-xs">{isTr ? "Şehir" : "Cities"}</div>
          <div className="mt-1 text-lg font-bold text-ink sm:text-2xl">{rows.length}</div>
        </div>
        <div className="rounded-lg border border-ink/10 bg-paper p-3 shadow-sm sm:p-4">
          <div className="text-[10px] font-bold uppercase tracking-wider text-kiremit sm:text-xs">{isTr ? "En Yakın İl" : "Nearest"}</div>
          <div className="mt-1 text-sm font-bold text-ink sm:text-base">
            {isTr && nearestProv
              ? `${nearestProv.label} · ${km(nearestProv.distanceKm)}`
              : `${translateDataText(nearest.otherCityName, locale)} · ${km(nearest.distanceKm)}`}
          </div>
        </div>
        <div className="rounded-lg border border-ink/10 bg-paper p-3 shadow-sm sm:p-4">
          {isTr && !farthestProv ? (
            <>
              <div className="text-[10px] font-bold uppercase tracking-wider text-kiremit sm:text-xs">3 Saate Kadar</div>
              <div className="mt-1 text-sm font-bold text-ink sm:text-base">{`${provWithinThree} il`}</div>
            </>
          ) : (
            <>
              <div className="text-[10px] font-bold uppercase tracking-wider text-kiremit sm:text-xs">{isTr ? "En Uzak İl" : "Farthest"}</div>
              <div className="mt-1 text-sm font-bold text-ink sm:text-base">
                {isTr && farthestProv
                  ? `${farthestProv.label} · ${km(farthestProv.distanceKm)}`
                  : `${translateDataText(farthest.otherCityName, locale)} · ${km(farthest.distanceKm)}`}
              </div>
            </>
          )}
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-ink/10 bg-paper shadow-sm">
        <table className="w-full min-w-[380px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-ink/10 text-left text-xs font-bold uppercase tracking-wider text-ink/65">
              <th className="px-4 py-3">{isTr ? "Şehir" : "City"}</th>
              <th className="px-4 py-3 text-right">{isTr ? "Mesafe" : "Distance"}</th>
              <th className="px-4 py-3 text-right">{isTr ? "Süre" : "Time"}</th>
              {isTr && <th className="hidden px-4 py-3 text-right sm:table-cell">Tahmini Yakıt</th>}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.slug} className="border-b border-ink/5 last:border-0 hover:bg-ink/[0.03]">
                <td className="px-4 py-2.5">
                  <Link href={`/${locale}/mesafe/${r.slug}`} className="flex items-center gap-1.5 font-semibold text-ink/85 hover:text-kiremit">
                    <RouteIcon size={13} className="shrink-0 text-kiremit" />
                    {isTr ? `${city.name} – ${r.otherCityName}` : `${name} – ${translateDataText(r.otherCityName, locale)}`}
                  </Link>
                </td>
                <td className="px-4 py-2.5 text-right tabular-nums text-ink/80">{Math.round(r.distanceKm)} km</td>
                <td className="px-4 py-2.5 text-right tabular-nums text-ink/65">{isTr ? formatDurationShort(r.durationMin) : formatDuration(r.durationMin, locale)}</td>
                {isTr && (
                  <td className="hidden px-4 py-2.5 text-right tabular-nums text-ink/65 sm:table-cell">
                    ~{((r.distanceKm * 6.5) / 100).toFixed(0)} L
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modül 1: Tahmini Yakıt Hesaplayıcı ve Özeti */}
      {isTr && (
        <CityDistanceFuelSummary
          cityName={city.name}
          locale={locale}
          rows={fuelRows}
          featuredRows={featuredFuelRows}
        />
      )}

      {/* Modül 2: Güzergah, Otoyol ve Mola Bilgisi */}
      {isTr && (
        <section className="mt-10 rounded-2xl border border-ink/10 bg-paper p-5 shadow-sm sm:p-6">
          <div className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-kiremit">
            <Coffee size={14} /> Güzergah, Otoyol ve Mola Bilgisi
          </div>
          <h2 className="mb-3 font-display text-2xl italic text-ink">
            {city.name} Çıkışlı Ana Yollar ve Mola Noktaları
          </h2>
          <p className="text-sm leading-relaxed text-ink/75">{highlights.regionalDrivingNote}</p>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {highlights.majorRoads.length > 0 && (
              <div className="rounded-xl border border-ink/8 bg-background/50 p-4">
                <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-kiremit">
                  Öne Çıkan Karayolu ve Otoyol Bağlantıları
                </h3>
                <ul className="flex flex-wrap gap-1.5">
                  {highlights.majorRoads.map((road) => (
                    <li
                      key={road}
                      className="rounded-full border border-ink/12 bg-paper px-2.5 py-1 text-xs font-semibold text-ink/80"
                    >
                      {road}
                    </li>
                  ))}
                </ul>
                {highlights.tollHighways.length > 0 && (
                  <p className="mt-2.5 flex items-start gap-1.5 text-xs leading-relaxed text-ink/65">
                    <ShieldAlert size={13} className="mt-0.5 shrink-0 text-kiremit" />
                    <span>
                      Bazı uzun etaplarda ücretli otoyol/köprü kesimleri ({highlights.tollHighways.slice(0, 3).join(", ")})
                      bulunur; yola çıkmadan HGS bakiyenizi kontrol edin.
                    </span>
                  </p>
                )}
              </div>
            )}

            {highlights.popularStopCities.length > 0 && (
              <div className="rounded-xl border border-ink/8 bg-background/50 p-4">
                <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-kiremit">
                  Uzun Rotalarda Popüler Mola Durakları
                </h3>
                <p className="mb-2.5 text-xs text-ink/65">
                  {city.name} çıkışlı uzun yolculuklarda dinlenme, yemek ve kısa gezi için sık kullanılan ara şehirler:
                </p>
                <div className="flex flex-wrap gap-2">
                  {highlights.popularStopCities.map((stop) => (
                    <Link
                      key={stop.slug}
                      href={`/${locale}/bolgeler/${stop.regionSlug}/${stop.slug}`}
                      className="rounded-full border border-ink/15 bg-paper px-3 py-1 text-xs font-semibold text-ink/80 transition-colors hover:border-kiremit hover:text-kiremit"
                    >
                      {stop.name} Rehberi →
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {isTr && <TourPromoBand cities={[city.slug]} source={`mesafe-sehir-${city.slug}`} buildToday={getIstanbulTodayIso()} />}

      <AdSlot />

      {/* Modül 3: SSS Akordeon Bölümü (FAQPage şemasıyla birebir eşleşir) */}
      {faqItems.length > 0 && (
        <FAQAccordion
          items={faqItems}
          title={`${city.name} Mesafeleri Hakkında Sık Sorulan Sorular`}
        />
      )}

      {/* Modül 4: İç Linkleme — Şehir Gezi Rehberi ve Rota Rehberleri Kartları */}
      {isTr && (
        <section className="mt-12 border-t border-ink/10 pt-10 no-print">
          <h2 className="mb-5 font-display text-2xl italic text-ink">
            {city.name} Gezi Rehberi ve İlgili Rota Rehberleri
          </h2>

          {/* Şehir Gezi Rehberi Ana Kartı */}
          <Link
            href={`/${locale}/bolgeler/${city.regionSlug}/${city.slug}`}
            className="group mb-5 block rounded-2xl border border-kiremit/25 bg-kiremit/5 p-5 shadow-sm transition-colors hover:border-kiremit"
          >
            <div className="mb-1 text-xs font-bold uppercase tracking-wider text-kiremit">
              Şehir Gezi Rehberi · {city.region}
            </div>
            <h3 className="font-display text-xl italic text-ink group-hover:text-kiremit transition-colors">
              {city.name} Gezi Rehberi (2026): Gezilecek Yerler, Ne Yenir ve Konaklama →
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink/75">{city.summary}</p>
            <div className="mt-3 flex flex-wrap gap-4 text-xs font-semibold text-ink/65">
              <span className="flex items-center gap-1">
                <MapPinned size={13} className="text-kiremit" /> {city.attractions.length} gezilecek yer
              </span>
              <span className="flex items-center gap-1">
                <Utensils size={13} className="text-kiremit" /> {city.localFood.length} yöresel lezzet
              </span>
              {ownBeaches.length > 0 && (
                <span className="flex items-center gap-1">
                  <Waves size={13} className="text-kiremit" /> {ownBeaches.length} plaj ve koy
                </span>
              )}
            </div>
          </Link>

          {/* O şehri kapsayan Rota Rehberleri Kartları */}
          {relatedGuides.length > 0 && (
            <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {relatedGuides.slice(0, 4).map((guide) => (
                <Link
                  key={guide.slug}
                  href={`/${locale}/rehberler/${guide.slug}`}
                  className="group flex items-start gap-3 rounded-xl border border-ink/10 bg-paper p-4 shadow-sm transition-colors hover:border-kiremit/40"
                >
                  <BookOpen size={18} className="mt-0.5 shrink-0 text-kiremit" />
                  <span>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-kiremit">
                      Rota Rehberi
                    </span>
                    <span className="block text-sm font-bold text-ink group-hover:text-kiremit transition-colors">
                      {guide.title}
                    </span>
                    <span className="mt-0.5 block text-xs text-ink/65 line-clamp-2">{guide.summary}</span>
                  </span>
                </Link>
              ))}
            </div>
          )}

          {/* Çapraz Bağlantılar */}
          <div className="flex flex-wrap gap-2.5">
            {hasDayTrips && (
              <Link
                href={`/${locale}/gunubirlik/${city.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-paper px-3.5 py-2 text-xs font-semibold text-ink/80 transition-colors hover:border-kiremit hover:text-kiremit"
              >
                <Compass size={13} className="text-kiremit" /> {dative(city.name)} Yakın Günübirlik Rotalar
              </Link>
            )}
            {airportHref && cityAirport && (
              <Link
                href={airportHref}
                className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-paper px-3.5 py-2 text-xs font-semibold text-ink/80 transition-colors hover:border-kiremit hover:text-kiremit"
              >
                <Plane size={13} className="text-kiremit" /> {cityAirport.airport.name} Ulaşım
              </Link>
            )}
            {ownBeaches.length > 0 && (
              <Link
                href={`/${locale}/plajlar#${city.regionSlug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-paper px-3.5 py-2 text-xs font-semibold text-ink/80 transition-colors hover:border-kiremit hover:text-kiremit"
              >
                <Waves size={13} className="text-kiremit" /> {city.name} ve {city.region} Plajları
              </Link>
            )}
            {comparePeer && (
              <Link
                href={`/${locale}/karsilastir?a=${city.slug}&b=${comparePeer.otherCitySlug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-paper px-3.5 py-2 text-xs font-semibold text-ink/80 transition-colors hover:border-kiremit hover:text-kiremit"
              >
                <Scale size={13} className="text-kiremit" /> {city.name} vs {comparePeer.otherCityName} Karşılaştır
              </Link>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
