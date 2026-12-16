import Link from "@/components/PlainLink";
import { BookOpen } from "lucide-react";
import { getDictionary, Locale, buildAlternates, buildRobots, buildPageSocialMeta, ui } from "@/lib/i18n";
import { getAllGuides, getGuideBadges } from "@/lib/data/guides";
import AdSlot from "@/components/AdSlot";
import Breadcrumbs from "@/components/Breadcrumbs";

export async function generateMetadata(props: { params: Promise<{ locale: string }> }) {
  const params = await props.params;
  const locale = (params.locale || "tr") as Locale;
  const guides = getAllGuides();
  const title = ui(locale, "guidesTitle");
  const description =
    locale === "tr"
      ? "Türkiye arabayla rota rehberleri, başlangıç-bitiş durakları, sürüş süreleri, mevsimsel gezi önerileri ve UNESCO listesi 2026 rehberleriyle burada."
      : "Seasonal routes, UNESCO sites, beach towns, one-day city plans and practical travel tips for Turkey.";

  return {
    title,
    description,
    // No real articles exist yet — an empty list page has no indexable value,
    // so this stays noindexed regardless of locale until guides.length > 0
    // (report item 83 decision: architecture now, content added by hand later).
    // Kartlar (rehber başlık/özetleri) yalnızca Türkçe — TR dışı locale'ler
    // site geneli varsayılanla noindex (bkz. rehberler/[slug]).
    robots: buildRobots(locale, guides.length > 0 ? undefined : false),
    alternates: buildAlternates(locale, "/rehberler"),
    ...buildPageSocialMeta(locale, "/rehberler", title, description),
  };
}

export default async function GuidesIndexPage(props: { params: Promise<{ locale: string }> }) {
  const params = await props.params;
  const locale = (params.locale || "tr") as Locale;
  const dict = getDictionary(locale);
  const guides = getAllGuides();

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <Breadcrumbs
        withSchema
        items={[
          { label: locale === "tr" ? "Ana Sayfa" : "Home", href: `/${locale}` },
          { label: locale === "tr" ? "Rehberler" : "Guides" },
        ]}
      />
      <div className="mb-12 text-center">
        <h1 className="font-display text-4xl italic text-ink sm:text-5xl mb-4">
          {ui(locale, "guides")}
        </h1>
        <p className="text-lg text-ink/75 max-w-2xl mx-auto font-medium">
          {locale === "tr"
            ? "Bölgesel öneri listeleri ve mevsimsel seyahat rehberleri."
            : "Regional recommendation lists and seasonal travel guides."}
        </p>
      </div>

      {guides.length === 0 ? (
        <div className="rounded-xl border border-dashed border-ink/20 p-10 text-center bg-paper/30">
          <BookOpen className="mx-auto mb-3 text-ink/65" size={28} />
          <p className="text-sm text-ink/65 font-semibold">
            {locale === "tr"
              ? "Henüz yayınlanmış bir rehber yazısı yok."
              : "No guide articles have been published yet."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {guides.map((g) => (
            <Link
              key={g.slug}
              href={`/${locale}/rehberler/${g.slug}`}
              className="rounded-2xl border border-ink/8 bg-paper p-5 shadow-sm hover:border-kiremit/40 transition-colors"
            >
              <h2 className="font-bold text-ink mb-2">{g.title}</h2>
              <p className="text-sm text-ink/65 leading-relaxed">{g.summary}</p>
              {locale === "tr" && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {getGuideBadges(g).map((b) => (
                    <span key={b} className="rounded-full bg-ink/[0.05] px-2 py-0.5 text-[11px] font-bold text-ink/70">
                      {b}
                    </span>
                  ))}
                </div>
              )}
            </Link>
          ))}
        </div>
      )}

      <p className="mt-10 text-center text-xs text-ink/65">{dict.nav.logo}</p>
      {/* Yalnızca Otomatik Reklamlar yükleyicisi (slot yok); 2026-12-02 */}
      <AdSlot />
    </div>
  );
}
