import Link from "@/components/PlainLink";
import { notFound } from "next/navigation";
import { Locale, buildAlternates, buildPageSocialMeta } from "@/lib/i18n";
import { getAllTours, isToursLive, formatTourDate, getUpcomingTourDates, getIstanbulTodayIso, whatsappHref, TOUR_OPERATOR } from "@/lib/data/tours";
import { pickTitle } from "@/lib/seo";
import { istanbulUniversities } from "@/lib/data/universities";
import Breadcrumbs from "@/components/Breadcrumbs";
import { TourWhatsAppButton, TourRefCapture } from "@/components/TourWhatsApp";
import { jsonLd } from "@/lib/jsonLd";
import { TourDraftNotice, TourOperatorNote } from "../TourNotes";

// Öğrenci sayfası (2026-12-02). Her okul için AYRI sayfa açılmaz (içeriği
// aynı, yalnızca okul adı değişen sayfalar Google'da kapı sayfası sayılır);
// bunun yerine tüm İstanbul üniversiteleri tek sayfada gerçek kampüs
// bilgisiyle listelenir, okul bazlı takip ?ref= kodu ve afişlerle yapılır.

const TITLE = "Üniversite Öğrencileri İçin İstanbul Çıkışlı Uludağ Turu";
const META_TITLE = pickTitle([
  "Üniversite Öğrencileri İçin Uludağ Turu (2026)",
  "Üniversiteliler İçin Uludağ Turu",
]);
const PATH = "/turlar/universite-ogrencileri";

export async function generateMetadata(props: { params: Promise<{ locale: string }> }) {
  const locale = ((await props.params).locale || "tr") as Locale;
  const description = `İstanbul'daki ${istanbulUniversities.length} üniversitenin öğrencileri için İstanbul çıkışlı Uludağ ve kayak turu: tarihler, paketler, kampüslere göre kalkış bilgisi. Kayıt WhatsApp'tan.`;
  return {
    title: META_TITLE,
    description,
    robots: isToursLive() ? { index: true, follow: true } : { index: false, follow: false },
    alternates: buildAlternates(locale, PATH),
    ...buildPageSocialMeta(locale, PATH, META_TITLE, description),
  };
}

export default async function StudentToursPage(props: { params: Promise<{ locale: string }> }) {
  const locale = ((await props.params).locale || "tr") as Locale;
  if (locale !== "tr") notFound();
  const live = isToursLive();
  const buildToday = getIstanbulTodayIso();
  const tours = getAllTours();
  const unis = [...istanbulUniversities].sort((a, b) => a.name.localeCompare(b.name, "tr"));
  const hasDeparture = unis.some((u) => u.departure);
  const tour = tours[0];
  const upcomingDates = tour ? getUpcomingTourDates(tour, buildToday) : [];

  const faq = [
    {
      q: "Hangi üniversitelerin öğrencileri katılabilir?",
      a: "Tur İstanbul çıkışlıdır; İstanbul'daki tüm üniversitelerin öğrencileri katılabilir. Sayfadaki tabloda üniversitelerin ana yerleşkeleri ve ilçeleri yer alır.",
    },
    {
      q: "Arkadaş grubu olarak kayıt yapılabilir mi?",
      a: "Evet. WhatsApp'tan yazarken kaç kişi olduğunuzu ve tercih ettiğiniz paketi belirtmeniz yeterli; oda ve koltuk düzeni kayıt sırasında konuşulur.",
    },
    {
      q: "Kayak bilmeyenler ne yapabilir?",
      a: "Uludağ'da kayak dışında kızak, kar yürüyüşü ve macera parkı gibi seçenekler var; macera parkı girişi pakete dahildir. Kayak ekipmanı ve ders isteğe bağlıdır.",
    },
    {
      q: "Nasıl kayıt olunur?",
      a: "Sayfadaki WhatsApp butonuyla bize yazarsınız; kaydınızı alıp tur organizatörüne iletiriz. Ödeme, sözleşme ve fatura organizatör ve acente üzerinden yapılır; Yol Defterim ödeme almaz.",
    },
  ];
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema) }} />
      <Breadcrumbs
        withSchema
        items={[
          { label: "Ana Sayfa", href: `/${locale}` },
          { label: "Turlar", href: `/${locale}/turlar` },
          { label: "Üniversite Öğrencileri" },
        ]}
      />
      <TourRefCapture />
      {!live && <TourDraftNotice />}

      <h1 className="mb-4 font-display text-3xl italic text-ink sm:text-4xl">{TITLE}</h1>
      <p className="mb-6 max-w-3xl text-base leading-relaxed text-ink/75">
        İstanbul&apos;daki üniversite öğrencileri için gidiş-dönüş ulaşımlı, otel konaklamalı Uludağ turu. Kar, kayak, club etkinliği ve
        macera parkı aynı pakette; arkadaş grubuyla katılmak isteyenler için WhatsApp&apos;tan tek mesajla grup kaydı yapılabilir. Aşağıda
        İstanbul&apos;daki {unis.length} üniversitenin yerleşkelerini ve ilçelerini bulabilirsiniz.
      </p>

      {tour && (
        <section className="mb-10 rounded-2xl border border-safran/30 bg-safran/10 p-5">
          <h2 className="font-display text-2xl italic text-ink">
            <Link href={`/${locale}/turlar/${tour.slug}`} className="hover:text-kiremit">
              {tour.name}
            </Link>
          </h2>
          {upcomingDates.length > 0 ? (
            <ul className="mt-3 space-y-1 text-sm text-ink/80">
              {upcomingDates.map((d) => (
                <li key={d.start}>
                  <span className="font-bold">{formatTourDate(d)}</span>
                  {d.label ? ` · ${d.label}` : ""}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-ink/75">Yeni dönem tarihleri yakında açıklanacaktır.</p>
          )}
          <p className="mt-3 text-sm text-ink/75">Dahil: {tour.included.slice(0, 6).join(", ")}.</p>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <TourWhatsAppButton href={whatsappHref(tour)} tourCode={tour.code} label="WhatsApp'tan kayıt ol" enabled={live} />
            <Link href={`/${locale}/turlar/${tour.slug}`} className="text-sm font-bold text-kiremit hover:underline">
              Program, oteller ve tüm detaylar →
            </Link>
          </div>
        </section>
      )}

      <section className="mb-10">
        <h2 className="mb-4 font-display text-2xl italic text-ink">İstanbul&apos;daki üniversiteler ve yerleşkeleri</h2>
        <div className="overflow-x-auto rounded-xl border border-ink/10">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="bg-ink/5 text-xs uppercase tracking-wide text-ink/70">
              <tr>
                <th className="px-3 py-2">Üniversite</th>
                <th className="px-3 py-2">Yerleşke</th>
                <th className="px-3 py-2">İlçe</th>
                {hasDeparture && <th className="px-3 py-2">En yakın kalkış</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/10">
              {unis.map((u) => (
                <tr key={u.ref}>
                  <td className="px-3 py-2 font-semibold text-ink">{u.name}</td>
                  <td className="px-3 py-2 text-ink/75">{u.campus}</td>
                  <td className="px-3 py-2 text-ink/75">{u.district}</td>
                  {hasDeparture && <td className="px-3 py-2 text-ink/75">{u.departure ?? "WhatsApp'tan sorun"}</td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-ink/65">Yerleşke bilgisi ana kampüse göredir; çok yerleşkeli üniversitelerde fakülteniz farklı ilçede olabilir.</p>
      </section>

      <section className="border-t border-ink/10 pt-10">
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

      <TourOperatorNote name={TOUR_OPERATOR.name} tursabNo={TOUR_OPERATOR.tursabNo} organizer={TOUR_OPERATOR.organizer} />
    </div>
  );
}
