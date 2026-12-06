import Link from "@/components/PlainLink";
import { notFound } from "next/navigation";
import { Route as RouteIcon, Clock } from "lucide-react";
import { Locale, buildAlternates, buildRobots, buildPageSocialMeta } from "@/lib/i18n";
import { getDayTrips, getDayTripSlugs, DAY_TRIP_MAX_MIN } from "@/lib/data/dayTrips";
import { formatDuration } from "@/lib/data/distances";
import { regions } from "@/lib/data/regions";
import { dative } from "@/lib/trSuffix";
import Breadcrumbs from "@/components/Breadcrumbs";
import AdSlot from "@/components/AdSlot";
import { jsonLd } from "@/lib/jsonLd";

// Günübirlik rotalar ana sayfası (2026-12-07, SEO denetimi madde 5: 78 alt
// sayfası olan /tr/gunubirlik 404 veriyordu). 4 Aralık'tan beri "X Y arası kaç
// km" sorgularında Google sayfa 1'i daraltınca gösterimler düştü; günübirlik
// ("X'e yakın yerler") sorguları etkilenmedi. Bu sayfa o sayfalara iç bağlantı
// ve keşif sağlar. Tüm sayılar getDayTrips'in gerçek rota verisinden.
const PATH = "/gunubirlik";

function hubData() {
  return getDayTripSlugs()
    .map((slug) => getDayTrips(slug)!)
    .map(({ city, stops }) => ({ city, count: stops.length, nearest: stops[0] }));
}

export async function generateMetadata(props: { params: Promise<{ locale: string }> }) {
  const params = await props.params;
  const locale = (params.locale || "tr") as Locale;
  const n = hubData().length;
  const title = `Günübirlik Gezi Rotaları: ${n} Şehre Yakın Yerler ve İller`;
  const description = `${n} şehirden arabayla 3 saate kadar ulaşılan günübirlik gezi rotaları: her şehre yakın iller ve yerler, gerçek karayolu km ve süreleriyle. İstanbul, Ankara, İzmir, Bursa, Antalya ve daha fazlası.`;
  return {
    title: { absolute: title },
    description,
    robots: buildRobots(locale),
    alternates: buildAlternates(locale, PATH),
    ...buildPageSocialMeta(locale, PATH, title, description),
  };
}

export default async function DayTripsHubPage(props: { params: Promise<{ locale: string }> }) {
  const params = await props.params;
  const locale = (params.locale || "tr") as Locale;
  if (locale !== "tr") notFound();

  const all = hubData();
  const totalRoutes = all.reduce((s, d) => s + d.count, 0);
  const groups = regions
    .map((r) => ({
      region: r,
      cities: all.filter((d) => d.city.regionSlug === r.slug).sort((a, b) => a.city.name.localeCompare(b.city.name, "tr")),
    }))
    .filter((g) => g.cities.length > 0);

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Günübirlik Gezi Rotaları",
    numberOfItems: all.length,
    itemListElement: groups
      .flatMap((g) => g.cities)
      .map((d, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: `${dative(d.city.name)} Yakın Yerler`,
        url: `https://www.yoldefterim.com.tr/${locale}/gunubirlik/${d.city.slug}`,
      })),
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(itemListSchema) }} />
      <Breadcrumbs
        withSchema
        items={[
          { label: "Ana Sayfa", href: `/${locale}` },
          { label: "Günübirlik Gezi" },
        ]}
      />
      <h1 className="mb-4 font-display text-3xl italic text-ink sm:text-4xl">Günübirlik Gezi Rotaları</h1>
      <p className="mb-10 max-w-3xl text-base leading-relaxed text-ink/75">
        {`${all.length} şehirden arabayla en fazla ${DAY_TRIP_MAX_MIN / 60} saatte ulaşılan toplam ${totalRoutes} günübirlik rota. Şehrini seç: ona yakın iller ve gezilecek yerler, gerçek karayolu güzergahından hesaplanmış km ve trafiksiz sürüş süresiyle listeleniyor.`}
      </p>

      {groups.map((g) => (
        <section key={g.region.slug} className="mb-10">
          <h2 className="mb-4 font-display text-2xl italic text-ink">{g.region.name}</h2>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {g.cities.map((d) => (
              <li key={d.city.slug} className="rounded-xl border border-ink/10 bg-paper p-4 shadow-sm">
                <Link href={`/${locale}/gunubirlik/${d.city.slug}`} className="text-base font-bold text-ink hover:text-kiremit">
                  {`${dative(d.city.name)} Yakın Yerler`}
                </Link>
                <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-ink/65">
                  <RouteIcon size={12} className="text-kiremit" />
                  {`${d.count} günübirlik rota`}
                </p>
                {d.nearest && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-ink/65">
                    <Clock size={12} className="text-kiremit" />
                    {`En yakını ${d.nearest.name}: ${Math.round(d.nearest.distanceKm)} km, ${formatDuration(d.nearest.durationMin, locale)}`}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}

      <AdSlot />

      <section className="mt-10 rounded-xl border border-ink/10 bg-paper p-5 text-sm leading-relaxed text-ink/75">
        <h2 className="mb-2 font-display text-xl italic text-ink">Bu listeler nasıl hazırlanıyor?</h2>
        <p>
          Her şehir için sitedeki mesafe verisinden, şehir merkezinden arabayla en fazla 3 saatte ulaşılan iller ve gezilecek yerler alınır. Km ve süreler gerçek karayolu güzergahından hesaplanır ve trafiksiz ortalamadır; hafta sonu ve bayramlarda büyük şehir çıkışlarında 30–60 dakika eklemek gerçekçi olur. En az 4 rotası olan şehirler listelenir.
        </p>
      </section>
    </div>
  );
}
