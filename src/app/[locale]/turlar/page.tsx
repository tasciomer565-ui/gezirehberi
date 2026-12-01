import Link from "@/components/PlainLink";
import { notFound } from "next/navigation";
import { Bus, CalendarDays, Clock } from "lucide-react";
import { Locale, buildAlternates, buildPageSocialMeta } from "@/lib/i18n";
import { getAllTours, isToursLive, formatTourDate, TOUR_OPERATOR } from "@/lib/data/tours";
import Breadcrumbs from "@/components/Breadcrumbs";
import { TourRefCapture } from "@/components/TourWhatsApp";
import { TourDraftNotice, TourOperatorNote } from "./TourNotes";

const TITLE = "İstanbul Çıkışlı Turlar: Tarihler ve Programlar";

export async function generateMetadata(props: { params: Promise<{ locale: string }> }) {
  const locale = ((await props.params).locale || "tr") as Locale;
  const description = `İstanbul çıkışlı ${getAllTours()
    .map((t) => t.destination)
    .join(", ")} turları: gün gün program, kalkış noktaları, dahil olanlar ve yaklaşan tarihler. Bilgi ve kayıt WhatsApp üzerinden.`;
  return {
    title: { absolute: TITLE },
    description,
    // Taslakken arama motorlarına kapalı (bkz. tours.ts YAYIN KURALI).
    robots: isToursLive() ? { index: true, follow: true } : { index: false, follow: false },
    alternates: buildAlternates(locale, "/turlar"),
    ...buildPageSocialMeta(locale, "/turlar", TITLE, description),
  };
}

export default async function ToursHubPage(props: { params: Promise<{ locale: string }> }) {
  const locale = ((await props.params).locale || "tr") as Locale;
  if (locale !== "tr") notFound();
  const tours = getAllTours();
  const live = isToursLive();

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <Breadcrumbs withSchema items={[{ label: "Ana Sayfa", href: `/${locale}` }, { label: "Turlar" }]} />
      <TourRefCapture />
      {!live && <TourDraftNotice />}
      <h1 className="mb-4 font-display text-3xl italic text-ink sm:text-4xl">İstanbul Çıkışlı Turlar</h1>
      <p className="mb-8 max-w-3xl text-base leading-relaxed text-ink/75">
        İstanbul&apos;dan kalkan rehberli turların programlarını, kalkış noktalarını ve yaklaşan tarihlerini burada bulabilirsiniz. Sitede ödeme
        alınmaz; turu seçtikten sonra WhatsApp&apos;tan bize yazarak bilgi alır ve kaydınızı yaptırırsınız; ödeme ve fatura organizatör ve acente üzerinden yapılır.
      </p>

      <ul className="grid gap-4 sm:grid-cols-2">
        {tours.map((t) => (
          <li key={t.slug} className="flex flex-col rounded-2xl border border-ink/10 bg-paper p-5 shadow-sm">
            <h2 className="font-display text-xl italic text-ink">
              <Link href={`/${locale}/turlar/${t.slug}`} className="hover:text-kiremit">
                {t.name}
              </Link>
            </h2>
            <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-ink/70">
              <span className="flex items-center gap-1"><Clock size={12} className="text-kiremit" />{t.duration}</span>
              <span className="flex items-center gap-1"><Bus size={12} className="text-kiremit" />{t.transport}</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink/75">{t.summary}</p>
            {t.dates[0] && (
              <p className="mt-3 flex items-center gap-1 text-xs text-ink/65">
                <CalendarDays size={12} className="text-kiremit" />
                {/* Derleme anındaki ilk tarih; geçmiş tarihler tur sayfasında tarayıcıda gizlenir. */}
                Tarihler: {t.dates.slice(0, 2).map(formatTourDate).join(", ")}
                {t.dates.length > 2 ? "…" : ""}
              </p>
            )}
            <Link href={`/${locale}/turlar/${t.slug}`} className="mt-4 text-sm font-bold text-kiremit hover:underline">
              Programı ve tarihleri gör →
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-8 text-sm text-ink/75">
        Üniversite öğrencisi misiniz?{" "}
        <Link href={`/${locale}/turlar/universite-ogrencileri`} className="font-bold text-kiremit hover:underline">
          İstanbul üniversiteleri için tur bilgisi →
        </Link>
      </p>

      <TourOperatorNote name={TOUR_OPERATOR.name} tursabNo={TOUR_OPERATOR.tursabNo} organizer={TOUR_OPERATOR.organizer} />
    </div>
  );
}
