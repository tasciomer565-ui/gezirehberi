"use client";

import { useState } from "react";
import Link from "@/components/PlainLink";
import { usePathname } from "next/navigation";
import { getDictionary, Locale } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/social";
import SocialIcon from "@/components/SocialIcon";
import { isToursLive } from "@/lib/data/tours";

// Bülten onay cümlesi (TR metni KVKK bağlantısıyla ayrıca yazılı): önce, bağlantı, sonra.
const CONSENT: Partial<Record<Locale, [string, string, string]>> & { en: [string, string, string] } = {
  en: ["I have read the ", "privacy notice", " and consent to my email being processed to send this newsletter."],
  de: ["Ich habe die ", "Datenschutzhinweise", " gelesen und willige ein, dass meine E-Mail-Adresse für den Versand dieses Newsletters verarbeitet wird."],
  ar: ["لقد قرأت ", "إشعار الخصوصية", " وأوافق على معالجة بريدي الإلكتروني لإرسال هذه النشرة."],
  ru: ["Я ознакомился с ", "уведомлением о конфиденциальности", " и согласен на обработку моего e-mail для отправки этой рассылки."],
};

export default function Footer() {
  const pathname = usePathname() || "";
  const segments = pathname.split("/");
  const locale = ["tr", "en", "de", "ar", "ru"].includes(segments[1])
    ? (segments[1] as Locale)
    : ("tr" as Locale);

  const dict = getDictionary(locale);
  const tr = locale === "tr";

  const [email, setEmail] = useState("");
  const [kvkkConsent, setKvkkConsent] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && kvkkConsent) {
      setSubscribed(true);
      setEmail("");
    }
  };

  // Report items 141-144 (Lighthouse re-audit) — the footer is meant to
  // always render as a dark banner, but it was built with the theme-reactive
  // `ink`/`paper`/`safran` tokens. Those tokens FLIP under dark mode (ink
  // becomes near-white, paper becomes near-black — see globals.css), so in
  // dark mode this footer silently became a near-white banner with
  // safran-on-near-white text at 1.63:1 contrast (badly failing WCAG AA).
  // Fixed hex values below are intentionally NOT theme tokens — the footer
  // must look the same dark banner regardless of site theme.
  const footerBg = "#1f2937";
  const footerFg = "#ffffff";
  const footerAccent = "#e4a335";

  return (
    <footer
      data-nosnippet=""
      className="mt-16 border-t border-ink/10 no-print"
      style={{ backgroundColor: footerBg, color: `${footerFg}cc` }}
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo & Description */}
          <div className="space-y-4">
            <p className="font-display text-2xl italic" style={{ color: footerFg }}>
              {dict.nav.logo}
            </p>
            <p className="max-w-xs text-sm leading-relaxed font-medium" style={{ color: `${footerFg}99` }}>
              {dict.home.subtitle}
            </p>
            <div className="flex items-center gap-3 pt-1 footer-social">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="me noopener"
                  aria-label={`${dict.nav.logo} ${s.label}`}
                  title={`${s.label} ${s.handle}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border transition-colors"
                  style={{ borderColor: `${footerFg}33` }}
                >
                  <SocialIcon id={s.id} size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Bağlantılar üç başlıkta (2026-12-13): tek "Kurumsal" listesi
              altında keşif, araç ve kurumsal sayfalar karışıktı. */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-2 lg:col-span-2">
            {[
              {
                title: dict.footer.explore,
                links: [
                  { href: `/${locale}/bolgeler`, label: dict.nav.regions },
                  { href: `/${locale}/rehberler`, label: dict.footer.guidesLink },
                  ...(tr
                    ? [
                        ...(isToursLive() ? [{ href: "/tr/turlar", label: "İstanbul Çıkışlı Turlar" }] : []),
                        { href: "/tr/gunubirlik", label: "Günübirlik Gezi Rotaları" },
                        { href: "/tr/plajlar", label: "Plajlar ve Koylar" },
                        { href: "/tr/muzeler", label: "Türkiye Müzeleri" },
                        { href: "/tr/yoresel-lezzetler", label: "Yöresel Lezzetler" },
                      ]
                    : []),
                ],
              },
              {
                title: dict.footer.tools,
                links: [
                  { href: `/${locale}/mesafe`, label: dict.footer.distancesLink },
                  { href: `/${locale}/karsilastir`, label: dict.footer.compareLink },
                  { href: `/${locale}/havalimani`, label: dict.footer.airportTransfers },
                  ...(tr ? [{ href: "/tr/plaka-kodlari", label: "Plaka ve Alan Kodları" }] : []),
                ],
              },
              {
                title: dict.footer.company,
                links: [
                  { href: `/${locale}/hakkimizda`, label: dict.footer.about },
                  { href: `/${locale}/iletisim`, label: dict.footer.contact },
                  { href: `/${locale}/gizlilik-politikasi`, label: dict.footer.privacy },
                  { href: `/${locale}/cerez-politikasi`, label: dict.footer.cookies },
                  { href: `/${locale}/kullanim-sartlari`, label: dict.footer.terms },
                ],
              },
            ].map((col) => (
              <div key={col.title} className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider" style={{ color: footerAccent }}>
                  {col.title}
                </p>
                <nav data-nosnippet="" aria-label={col.title} className="text-sm font-medium footer-nav">
                  <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                  {col.links.map((l) => (
                    <li key={l.href}>
                    <Link href={l.href} className="transition-colors">
                      {l.label}
                    </Link>
                    </li>
                  ))}
                  </ul>
                </nav>
              </div>
            ))}
          </div>

          {/* Newsletter subscription form */}
          <div className="space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider" style={{ color: footerAccent }}>
              {dict.footer.newsletter}
            </p>
            <p className="text-xs font-medium" style={{ color: `${footerFg}99` }}>
              {locale === "tr"
                ? "Yeni rotalar, güncel bütçe rehberleri ve seyahat tüyolarından ilk siz haberdar olun."
                : "Be the first to know about new routes and daily travel tips."}
            </p>

            {subscribed ? (
              <div className="rounded-lg p-3 text-xs font-bold" style={{ backgroundColor: `${footerAccent}26`, color: footerAccent }}>
                ✓ {dict.footer.subscribed}
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2.5">
                <div className="relative flex">
                  <input
                    type="email"
                    required
                    placeholder={dict.footer.email}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ borderColor: `${footerFg}1a`, backgroundColor: `${footerFg}0d`, color: footerFg }}
                    className="w-full rounded-xl border py-3 pl-4 pr-12 text-sm outline-none footer-input transition-all"
                  />
                  <button
                    type="submit"
                    disabled={!kvkkConsent}
                    style={{ backgroundColor: footerAccent, color: footerBg }}
                    className="absolute right-1 top-1 flex h-10 w-10 items-center justify-center rounded-lg hover:scale-105 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
                    aria-label="Subscribe"
                  >
                    <ArrowRight size={16} className="rtl:-scale-x-100" />
                  </button>
                </div>
                <label className="flex items-start gap-2 text-[11px] leading-snug cursor-pointer" style={{ color: `${footerFg}99` }}>
                  <input
                    type="checkbox"
                    required
                    checked={kvkkConsent}
                    onChange={(e) => setKvkkConsent(e.target.checked)}
                    style={{ borderColor: `${footerFg}33`, accentColor: footerAccent }}
                    className="mt-0.5 rounded cursor-pointer"
                  />
                  <span>
                    {locale === "tr" ? (
                      <>
                        <Link href={`/${locale}/gizlilik-politikasi#kvkk`} className="underline footer-link-accent">
                          KVKK Aydınlatma Metni
                        </Link>
                        &apos;ni okudum, e-posta adresimin bülten göndermek amacıyla işlenmesini kabul ediyorum.
                      </>
                    ) : (
                      <>
                        {CONSENT[locale]?.[0] ?? CONSENT.en[0]}
                        <Link href={`/${locale}/gizlilik-politikasi#kvkk`} className="underline footer-link-accent">
                          {CONSENT[locale]?.[1] ?? CONSENT.en[1]}
                        </Link>
                        {CONSENT[locale]?.[2] ?? CONSENT.en[2]}
                      </>
                    )}
                  </span>
                </label>
              </form>
            )}
          </div>
        </div>

        <p className="mt-12 text-xs pt-6 text-center font-medium border-t" style={{ color: `${footerFg}80`, borderColor: `${footerFg}1a` }}>
          {/* Yıl derlemede basılır; yılbaşında yeni derleme gelene kadar tarayıcı
              farklı yıl hesaplayabilir. Tek metin düğümü, bilinçli olarak susturuldu. */}
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {dict.nav.logo}. {dict.footer.rights}
        </p>
        {/* General, truthful source note — we don't have per-image photographer/license
            data to generate accurate individual credits (report item 29), but this much
            is true and reduces the undisclosed-source legal risk in the meantime. */}
        <p className="mt-2 text-[11px] text-center font-medium" style={{ color: `${footerFg}80` }}>
          {dict.footer.imageSource}
        </p>
      </div>

      {/* Fixed-color hover states — can't express these with Tailwind's
          theme-reactive hover: utilities since we're intentionally bypassing
          the theme tokens above, so a tiny scoped style block covers them. */}
      <style jsx>{`
        .footer-nav :global(a) {
          color: ${footerFg}cc;
        }
        .footer-nav :global(a:hover) {
          color: ${footerAccent};
        }
        .footer-social a {
          color: ${footerFg}cc;
        }
        .footer-social a:hover {
          color: ${footerAccent};
          border-color: ${footerAccent} !important;
        }
        .footer-link-accent:hover {
          color: ${footerAccent};
        }
        .footer-input:focus {
          border-color: ${footerAccent};
          box-shadow: 0 0 0 1px ${footerAccent};
        }
      `}</style>
    </footer>
  );
}
