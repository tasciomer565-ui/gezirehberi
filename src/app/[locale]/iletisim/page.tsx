import { Locale, buildAlternates, buildPageSocialMeta, ui } from "@/lib/i18n";
import ContactForm from "@/components/ContactForm";
import Breadcrumbs from "@/components/Breadcrumbs";

export async function generateMetadata(props: { params: Promise<{ locale: string }> }) {
  const params = await props.params;
  const locale = (params.locale || "tr") as Locale;
  const title = ui(locale, "contactFeedback");
  const description =
    locale === "tr"
      ? "Bilgi düzeltmeleri, iş birlikleri ve seyahat önerileriniz için Yol Defterim ekibine ulaşın; geri bildirimleriniz rehberi daha doğru tutmamızı sağlar."
      : "Reach the Yol Defterim team for place corrections, advertising partnerships, or travel suggestions — your feedback helps keep this guide accurate and current.";

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/iletisim"),
    ...buildPageSocialMeta(locale, "/iletisim", title, description),
  };
}

export default async function ContactPage(props: { params: Promise<{ locale: string }> }) {
  const params = await props.params;
  const locale = (params.locale || "tr") as Locale;
  const tr = locale === "tr";
  return (
    <>
      <div className="mx-auto max-w-4xl px-4 pt-8 sm:px-6">
        <Breadcrumbs
          withSchema
          items={[
            { label: tr ? "Ana Sayfa" : "Home", href: `/${locale}` },
            { label: tr ? "İletişim" : "Contact" },
          ]}
        />
      </div>
      <ContactForm />
    </>
  );
}
