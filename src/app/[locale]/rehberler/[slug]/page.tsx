import { notFound } from "next/navigation";
import Link from "@/components/PlainLink";
import { MapPin, Route as RouteIcon } from "lucide-react";
import { Locale, buildAlternates, buildRobots, buildPageSocialMeta, translateDataText, getDictionary, SITE_URL, ui } from "@/lib/i18n";
import { getAllGuides, getGuideBySlug, type GuideArticle } from "@/lib/data/guides";
import { allCities } from "@/lib/data/cities";
import AdSlot from "@/components/AdSlot";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import FAQAccordion, { type FAQItem } from "@/components/FAQAccordion";
import { getGuideDistanceLinks } from "@/lib/data/guideLinks";
import { getNextGuideRoutes } from "@/lib/data/nextRoutes";
import { buildGuideSeo } from "@/lib/seo";
import { SOCIAL_SAME_AS } from "@/lib/social";

// Rehber gövdeleri düz metin; bölüm başlıkları kendi satırında BÜYÜK HARFLE
// yazılmış ("SELAMLAŞMA", "112 — TEK ACİL ÇAĞRI NUMARASI"). Önceden hepsi tek
// bir whitespace-pre-line div'inde basılıyordu — sayfada hiç H2 yoktu. Paragraf
// bloğunun ilk satırı büyük harfse (parantez içi açıklama hariç) başlık sayılır.
function isHeadingLine(line: string): boolean {
  const core = line.replace(/\(.*?\)/g, "").trim();
  return (
    core.length > 0 &&
    line.length <= 120 &&
    /\p{Lu}/u.test(core) &&
    core === core.toLocaleUpperCase("tr")
  );
}

function parseGuideBody(body: string): { heading?: string; text: string }[] {
  return body
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => {
      const [first, ...rest] = block.split("\n");
      return isHeadingLine(first) ? { heading: first.trim(), text: rest.join("\n").trim() } : { text: block };
    });
}

export async function generateStaticParams() {
  // Empty until real guides exist — no fake slugs to prerender.
  const guides = getAllGuides();
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata(props: { params: Promise<{ slug: string; locale: string }> }) {
  const params = await props.params;
  const locale = (params.locale || "tr") as Locale;
  const guide = getGuideBySlug(params.slug);
  if (!guide) return { title: ui(locale, "guideNotFound") };

  const seo = buildGuideSeo(guide);
  return {
    title: seo.title,
    description: seo.description,
    robots: buildRobots(locale),
    alternates: buildAlternates(locale, `/rehberler/${guide.slug}`),
    ...buildPageSocialMeta(locale, `/rehberler/${guide.slug}`, seo.title, seo.description, {
      type: "article",
    }),
  };
}

function buildGuideFaqs(
  guide: GuideArticle,
  sections: { heading?: string; text: string }[],
  relatedCities: (typeof allCities)[number][],
  distanceLinks: ReturnType<typeof getGuideDistanceLinks>
): FAQItem[] {
  const items: FAQItem[] = [];

  if (distanceLinks.length > 0) {
    const summaryPairs = distanceLinks
      .slice(0, 4)
      .map((l) => `${l.label} (~${Math.round(l.distanceKm)} km)`)
      .join(", ");
    items.push({
      q: `${guide.seoTitle ?? guide.title} güzergahında şehirler arası mesafeler kaç km?`,
      a: `Bu rota üzerindeki başlıca karayolu mesafeleri: ${summaryPairs}. Her güzergahın ayrıntılı sürüş süresi ve yakıt hesabı ilgili mesafe sayfalarında yer alır.`,
    });
  }

  if (relatedCities.length > 0) {
    items.push({
      q: "Bu rehberde hangi şehir ve duraklar öne çıkıyor?",
      a: `Rehber kapsamında öne çıkan duraklar: ${relatedCities.map((c) => c.name).join(", ")}. Her şehrin kendi rehber sayfasından gezilecek yerler, yöresel lezzetler ve ulaşım detaylarına ulaşabilirsiniz.`,
    });
  }

  // Metindeki gerçek alt bölümlerden (ör. KAÇ GÜN, MEVSİM, SÜRÜŞ NOTLARI) SSS üret.
  const headingPatterns: { re: RegExp; q: string }[] = [
    { re: /KAÇ GÜN|TEK GÜNDE/i, q: "Bu rota veya gezi için kaç gün ayırmak gerekir?" },
    { re: /MEVSİM|NE ZAMAN/i, q: "Bu gezi için en uygun mevsim hangisidir?" },
    { re: /SÜRÜŞ|GÜZERGAH|YOLUN|ULAŞIM/i, q: "Güzergah ve sürüş koşullarında nelere dikkat edilmeli?" },
    { re: /MALİYET|BÜTÇE|YAKIT/i, q: "Maliyet ve yakıt planlaması nasıl yapılmalı?" },
  ];

  for (const pat of headingPatterns) {
    const sec = sections.find((s) => s.heading && pat.re.test(s.heading) && s.text.length > 40);
    if (sec) {
      const firstTwo = sec.text.replace(/\s+/g, " ").split(/(?<=[.!?])\s+/).slice(0, 2).join(" ");
      items.push({ q: pat.q, a: firstTwo });
    }
  }

  if (items.length < 3) {
    items.push({
      q: `${guide.title} neleri kapsıyor?`,
      a: guide.summary,
    });
  }

  // En az 3, en fazla 5 soru-cevap
  if (items.length < 3) {
    const firstParagraph = sections.find((s) => !s.heading && s.text.length > 40)?.text.replace(/\s+/g, " ");
    if (firstParagraph) {
      items.push({
        q: "Yola çıkmadan önce bilinmesi gereken en önemli nokta nedir?",
        a: firstParagraph.split(/(?<=[.!?])\s+/).slice(0, 2).join(" "),
      });
    }
  }

  return items.slice(0, 5);
}

export default async function GuideDetailPage(props: { params: Promise<{ slug: string; locale: string }> }) {
  const params = await props.params;
  const locale = (params.locale || "tr") as Locale;
  const guide = getGuideBySlug(params.slug);

  if (!guide) {
    notFound();
  }

  // Madde 85 — relatedCitySlugs alanı GuideArticle tipinde tanımlıydı ve bazı
  // makalelerde doldurulmuştu ama hiçbir yerde render edilmiyordu (veri var,
  // UI yoktu). citySlug'ları gerçek City kayıtlarına çözüyoruz — olmayan bir
  // slug varsa sessizce atlanır, kırık link göstermez.
  const relatedCities = (guide.relatedCitySlugs ?? [])
    .map((slug) => allCities.find((c) => c.slug === slug))
    .filter((c): c is (typeof allCities)[number] => Boolean(c));

  const distanceLinks = locale === "tr" ? getGuideDistanceLinks(guide) : [];
  const nextGuides = locale === "tr" ? getNextGuideRoutes(guide, 3) : [];

  const parsedSections = parseGuideBody(guide.body);
  const faqItems = locale === "tr" ? buildGuideFaqs(guide, parsedSections, relatedCities, distanceLinks) : [];

  const dict = getDictionary(locale);
  const pageUrl = `${SITE_URL}/${locale}/rehberler/${guide.slug}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": guide.title,
    "description": guide.summary,
    "inLanguage": locale === "tr" ? "tr-TR" : locale,
    "datePublished": guide.publishedAt,
    "dateModified": guide.updatedAt ?? guide.publishedAt,
    "url": pageUrl,
    "mainEntityOfPage": pageUrl,
    "image": [`${SITE_URL}/${locale}/opengraph-image`],
    "author": {
      "@type": "Organization",
      "name": dict.nav.logo,
      "url": SITE_URL,
    },
    "publisher": {
      "@type": "Organization",
      "name": dict.nav.logo,
      "url": SITE_URL,
      "logo": {
        "@type": "ImageObject",
        "url": `${SITE_URL}/logo-512.png`,
        "width": 512,
        "height": 512,
      },
      "sameAs": SOCIAL_SAME_AS,
    },
  };

  const faqSchema =
    faqItems.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": faqItems.map((f) => ({
            "@type": "Question",
            "name": f.q,
            "acceptedAnswer": { "@type": "Answer", "text": f.a },
          })),
        }
      : null;

  // Çok duraklı araç rotalarında TouristTrip yapısal verisi de eklenir.
  const tripSchema =
    locale === "tr" && relatedCities.length >= 2 && distanceLinks.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "TouristTrip",
          "name": guide.title,
          "description": guide.summary,
          "url": pageUrl,
          "touristType": ["Araçla Seyahat Edenler", "Kültür ve Doğa Gezginleri"],
          "itinerary": {
            "@type": "ItemList",
            "numberOfItems": relatedCities.length,
            "itemListElement": relatedCities.map((c, idx) => ({
              "@type": "ListItem",
              "position": idx + 1,
              "item": {
                "@type": "TouristDestination",
                "name": c.name,
                "url": `${SITE_URL}/${locale}/bolgeler/${c.regionSlug}/${c.slug}`,
              },
            })),
          },
        }
      : null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <JsonLd data={articleSchema} />
      {faqSchema && <JsonLd data={faqSchema} />}
      {tripSchema && <JsonLd data={tripSchema} />}
      <Breadcrumbs
        withSchema
        items={[
          { label: ui(locale, "home"), href: `/${locale}` },
          { label: ui(locale, "guides"), href: `/${locale}/rehberler` },
          { label: guide.seoTitle ?? guide.title },
        ]}
      />
      <h1 className="font-display text-3xl italic text-ink sm:text-4xl mb-4">{guide.title}</h1>
      <p className="text-base text-ink/65 mb-8">{guide.summary}</p>
      <div className="max-w-none text-ink/80 leading-relaxed">
        {parsedSections.map((block, i) =>
          block.heading ? (
            <section key={i} className="mt-8">
              <h2 className="mb-2 text-sm font-bold uppercase tracking-wider text-kiremit">{block.heading}</h2>
              {block.text && <p className="whitespace-pre-line">{block.text}</p>}
            </section>
          ) : (
            <p key={i} className="mt-6 whitespace-pre-line first:mt-0">
              {block.text}
            </p>
          )
        )}
      </div>

      <AdSlot />

      {distanceLinks.length > 0 && (
        <div className="mt-12 border-t border-ink/10 pt-8">
          <h2 className="mb-4 text-xs font-bold uppercase tracking-wider text-kiremit">Rotadaki Şehirler Arası Mesafeler</h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {distanceLinks.map((l) => (
              <li key={l.slug}>
                <Link href={`/${locale}/mesafe/${l.slug}`} className="flex items-center gap-1.5 text-sm font-semibold text-ink/75 hover:text-kiremit">
                  <RouteIcon size={14} className="shrink-0 text-kiremit" />
                  {l.label} · {Math.round(l.distanceKm)} km
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {nextGuides.length > 0 && (
        <div className="mt-12 rounded-2xl border border-kiremit/25 bg-kiremit/5 p-5 sm:p-6">
          <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-kiremit">Sıradaki Rota Önerisi</h2>
          <ul className="space-y-3">
            {nextGuides.map((g) => (
              <li key={g.slug}>
                <Link href={`/${locale}/rehberler/${g.slug}`} className="block text-base font-bold text-ink hover:text-kiremit">
                  {g.title} →
                </Link>
                <span className="text-sm text-ink/65">{g.summary}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {faqItems.length > 0 && <FAQAccordion items={faqItems} title="Sık Sorulan Sorular" />}

      {relatedCities.length > 0 && (
        <div className="mt-12 border-t border-ink/10 pt-8">
          <h2 className="mb-4 text-xs font-bold uppercase tracking-wider text-kiremit">
            {ui(locale, "relatedCities")}
          </h2>
          <div className="flex flex-wrap gap-3">
            {relatedCities.map((city) => (
              <Link
                key={city.slug}
                href={`/${locale}/bolgeler/${city.regionSlug}/${city.slug}`}
                className="flex items-center gap-1.5 rounded-full border border-ink/15 px-4 py-2 text-sm font-semibold text-ink/75 hover:border-kiremit hover:text-kiremit transition-colors"
              >
                <MapPin size={14} className="text-kiremit shrink-0" />
                {translateDataText(city.name, locale)}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
