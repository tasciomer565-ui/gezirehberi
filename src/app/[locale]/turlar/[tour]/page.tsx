import Link from "@/components/PlainLink";
import { notFound } from "next/navigation";
import { Bus, Check, Clock, Hotel, MapPin, X } from "lucide-react";
import { Locale, SITE_URL, buildAlternates, buildPageSocialMeta } from "@/lib/i18n";
import { getAllTours, getTour, isToursLive, formatTourDate, getUpcomingTourDates, getPastTourDates, getIstanbulTodayIso, whatsappHref, TOUR_OPERATOR } from "@/lib/data/tours";
import { pickTitle } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import { TourWhatsAppButton, TourDateRows, TourRefCapture } from "@/components/TourWhatsApp";
import { jsonLd } from "@/lib/jsonLd";
import { TourDraftNotice, TourOperatorNote } from "../TourNotes";

export async function generateStaticParams() {
  return getAllTours().map((t) => ({ tour: t.slug }));
}

export async function generateMetadata(props: { params: Promise<{ tour: string; locale: string }> }) {
  const params = await props.params;
  const locale = (params.locale || "tr") as Locale;
  const tour = getTour(params.tour);
  if (!tour) return { title: "Sayfa bulunamadı" };
  const title = pickTitle([
    `${tour.name}: Program, Tarih ve Fiyat`,
    `${tour.name}: Program ve Tarihler`,
    tour.name,
  ]);
  const description = `${tour.summary} Bilgi ve kayıt WhatsApp'tan.`;
  const path = `/turlar/${tour.slug}`;
  return {
    title,
    description,
    robots: isToursLive() ? { index: true, follow: true } : { index: false, follow: false },
    alternates: buildAlternates(locale, path),
    ...buildPageSocialMeta(locale, path, title, description),
  };
}

const tl = (n: number) => `${n.toLocaleString("tr-TR")} TL`;

export default async function TourPage(props: { params: Promise<{ tour: string; locale: string }> }) {
  const params = await props.params;
  const locale = (params.locale || "tr") as Locale;
  if (locale !== "tr") notFound();
  const tour = getTour(params.tour);
  if (!tour) notFound();
  const live = isToursLive();
  const buildToday = getIstanbulTodayIso();
  const upcomingDates = getUpcomingTourDates(tour, buildToday);
  const pastDates = getPastTourDates(tour, buildToday);
  const nextUpcoming = upcomingDates[0];
  // Konaklama seçenekleri aktif tarihe ait oteller varsa onları gösterir;
  // geçmiş bir tarihe ait (ör. 19-20 Aralık) otel listesi güncel gibi basılmaz.
  const activeHotels =
    nextUpcoming?.hotels && nextUpcoming.hotels.length > 0
      ? { label: formatTourDate(nextUpcoming), list: nextUpcoming.hotels }
      : !tour.hotelsLabel && tour.hotels && tour.hotels.length > 0 && upcomingDates.length > 0
      ? { label: undefined, list: tour.hotels }
      : null;
  const others = getAllTours().filter((t) => t.slug !== tour.slug);

  const faq = [
    {
      q: `${tour.name} nereden kalkıyor?`,
      a: tour.departureTimes?.length
        ? `Araç ${tour.departureTimes[0].time}'te ${tour.departureTimes[0].place} noktasından yola çıkar; ${tour.departureTimes
            .slice(1)
            .map((d) => `${d.time} ${d.place}`)
            .join(", ")} noktalarından yolcu alır.`
        : tour.departurePoints.length
        ? `Kalkış noktaları: ${tour.departurePoints.join(", ")}. Kesin saat ve buluşma yeri kayıt sırasında size bildirilir.`
        : "Tur İstanbul'dan kalkar. Kalkış noktası, saat ve buluşma yeri kayıt sırasında size bildirilir.",
    },
    { q: `${tour.destination} turu kaç gün sürüyor?`, a: `${tour.duration}. Ulaşım: ${tour.transport.toLowerCase()}.` },
    { q: "Fiyata neler dahil?", a: `Dahil: ${tour.included.join(", ")}. Dahil değil: ${tour.excluded.join(", ")}.` },
    {
      q: "Nasıl kayıt olunur?",
      a: "Sayfadaki WhatsApp butonuyla bize yazarsınız; kaydınızı alıp tur organizatörüne iletiriz. Ödeme, sözleşme ve fatura organizatör ve acente üzerinden yapılır; Yol Defterim ödeme almaz.",
    },
    ...(tour.faq ?? []),
  ];

  const tripSchema = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: tour.name,
    description: tour.summary,
    url: `${SITE_URL}/${locale}/turlar/${tour.slug}`,
    touristType: "Kültür ve doğa gezisi",
    itinerary: {
      "@type": "ItemList",
      itemListElement: tour.program.map((d, i) => ({ "@type": "ListItem", position: i + 1, name: d.title, description: d.items.join(", ") })),
    },
    ...(TOUR_OPERATOR.name ? { provider: { "@type": "TravelAgency", name: TOUR_OPERATOR.name } } : {}),
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(tripSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }} />
      <Breadcrumbs
        withSchema
        items={[
          { label: "Ana Sayfa", href: `/${locale}` },
          { label: "Turlar", href: `/${locale}/turlar` },
          { label: tour.destination },
        ]}
      />
      <TourRefCapture />
      {!live && <TourDraftNotice />}

      <h1 className="mb-3 font-display text-3xl italic text-ink sm:text-4xl">{tour.name}</h1>
      <p className="mb-4 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold text-ink/70">
        <span className="flex items-center gap-1"><Clock size={14} className="text-kiremit" />{tour.duration}</span>
        <span className="flex items-center gap-1"><Bus size={14} className="text-kiremit" />{tour.transport}</span>
        <span className="flex items-center gap-1"><MapPin size={14} className="text-kiremit" />Kalkış: {tour.departurePoints.length ? tour.departurePoints.join(", ") : "İstanbul"}</span>
      </p>
      <p className="mb-6 max-w-3xl text-base leading-relaxed text-ink/75">{tour.intro}</p>
      <TourWhatsAppButton href={whatsappHref(tour)} tourCode={tour.code} label="WhatsApp'tan bilgi al" enabled={live} />

      <section className="mt-10">
        <h2 className="mb-4 font-display text-2xl italic text-ink">Yaklaşan tarihler</h2>
        <TourDateRows ends={tour.dates.map((d) => d.end)} buildToday={buildToday}>
          {tour.dates.map((d) => (
            <li key={d.start} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div>
                <p className="font-bold text-ink">
                  {formatTourDate(d)}
                  {d.label && <span className="font-semibold text-ink/70"> · {d.label}</span>}
                </p>
                <p className="text-sm text-ink/70">
                  {d.priceTL ? `Kişi başı ${tl(d.priceTL)}'den başlayan fiyatlarla` : "Fiyat için WhatsApp'tan sorun"}
                  {d.note ? ` · ${d.note}` : ""}
                </p>
                {d.hotels && d.hotels.length > 0 && <p className="text-sm text-ink/70">Oteller: {d.hotels.map((h) => (h.priceTL ? `${h.name} ${tl(h.priceTL)}` : h.name)).join(", ")}</p>}
              </div>
              <TourWhatsAppButton href={whatsappHref(tour, d)} tourCode={tour.code} label="Bu tarih için yaz" enabled={live} small />
            </li>
          ))}
        </TourDateRows>
        {pastDates.length > 0 && (
          <p className="mt-3 text-xs text-ink/55">
            Tamamlanan dönemler: {pastDates.map(formatTourDate).join(", ")}
          </p>
        )}
      </section>

      {tour.departureTimes && tour.departureTimes.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 font-display text-2xl italic text-ink">Kalkış noktaları ve saatleri</h2>
          <ol className="divide-y divide-ink/10 rounded-xl border border-ink/10 bg-paper">
            {tour.departureTimes.map((d) => (
              <li key={d.time} className="flex items-center gap-4 px-4 py-2.5 text-sm">
                <span className="w-14 shrink-0 font-bold tabular-nums text-kiremit">{d.time}</span>
                <span className="text-ink/85">{d.place}</span>
              </li>
            ))}
          </ol>
          <p className="mt-2 text-xs text-ink/65">Saatler gidiş günü içindir; trafiğe göre küçük değişiklikler olabilir, kesin bilgi kayıt sırasında verilir.</p>
        </section>
      )}

      <section className="mt-10">
        <h2 className="mb-4 font-display text-2xl italic text-ink">Paketler ve program</h2>
        <ol className="space-y-4">
          {tour.program.map((d) => (
            <li key={d.title} className="rounded-xl border border-ink/10 bg-paper p-4">
              <h3 className="font-bold text-ink">{d.title}</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink/75">
                {d.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      {activeHotels && (
        <section className="mt-10">
          <h2 className="mb-2 font-display text-2xl italic text-ink">{`Konaklama seçenekleri${activeHotels.label ? ` (${activeHotels.label})` : ""}`}</h2>
          <p className="mb-4 text-sm text-ink/65">Fiyatlar kişi başıdır ve 1 gece 2 gün turun ulaşım, konaklama ve dahil tüm hizmetlerini kapsar. Tur sonrası ekstra gece: gece başı +3.999 TL.</p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {activeHotels.list.map((h) => (
              <li key={h.name} className={`flex items-center gap-2 rounded-xl border p-3 text-sm ${h.soldOut ? "border-ink/10 bg-ink/5" : "border-ink/10 bg-paper"}`}>
                <Hotel size={16} className={`shrink-0 ${h.soldOut ? "text-ink/65" : "text-kiremit"}`} />
                <span className={`font-bold ${h.soldOut ? "text-ink/65" : "text-ink"}`}>{h.name}</span>
                {h.note && !h.soldOut && <span className="text-ink/65">· {h.note}</span>}
                {h.soldOut ? (
                  <span className="ml-auto flex shrink-0 items-center gap-2">
                    {h.priceTL && <span className="text-ink/65 line-through">{tl(h.priceTL)}</span>}
                    <span className="rounded-full bg-kiremit px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-paper">Tükendi</span>
                  </span>
                ) : (
                  <span className="ml-auto shrink-0 font-bold text-kiremit">{h.priceTL ? tl(h.priceTL) : "Fiyat için sorun"}</span>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-10 grid gap-6 sm:grid-cols-2">
        <div>
          <h2 className="mb-3 font-display text-xl italic text-ink">Fiyata dahil</h2>
          <ul className="space-y-1.5 text-sm text-ink/75">
            {tour.included.map((x) => (
              <li key={x} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-[#1f9d55]" />{x}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-3 font-display text-xl italic text-ink">Dahil değil</h2>
          <ul className="space-y-1.5 text-sm text-ink/75">
            {tour.excluded.map((x) => (
              <li key={x} className="flex gap-2"><X size={16} className="mt-0.5 shrink-0 text-kiremit" />{x}</li>
            ))}
          </ul>
        </div>
      </section>

      {tour.guide && (
        <p className="mt-10 text-sm text-ink/70">
          Gitmeden önce:{" "}
          <Link href={`/${locale}/bolgeler/${tour.guide.regionSlug}/${tour.guide.citySlug}`} className="font-bold text-kiremit hover:underline">
            {tour.guide.label ?? tour.destination} gezi rehberi →
          </Link>
        </p>
      )}

      <section className="mt-10 border-t border-ink/10 pt-10">
        <h2 className="mb-6 font-display text-2xl italic text-ink">Sık sorulan sorular</h2>
        <div className="space-y-5">
          {faq.map((f) => (
            <div key={f.q}>
              <h3 className="text-base font-bold text-ink">{f.q}</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink/75">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {others.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-3 font-display text-xl italic text-ink">Diğer İstanbul çıkışlı turlar</h2>
          <ul className="space-y-1 text-sm">
            {others.map((t) => (
              <li key={t.slug}>
                <Link href={`/${locale}/turlar/${t.slug}`} className="font-semibold text-kiremit hover:underline">{t.name}</Link>
                <span className="text-ink/65"> · {t.duration}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <TourOperatorNote name={TOUR_OPERATOR.name} tursabNo={TOUR_OPERATOR.tursabNo} organizer={TOUR_OPERATOR.organizer} />
    </div>
  );
}
