"use client";

import { useEffect, useSyncExternalStore } from "react";
import { MessageCircle } from "lucide-react";
import { getUniversity } from "@/lib/data/universities";

const noopSubscribe = () => () => {};

type Gtag = (...args: unknown[]) => void;

// Okul paylaşım kodu (?ref=itu). Tur sayfalarına girişte 30 gün saklanır,
// böylece öğrenci sayfasından tur sayfasına geçince de korunur.
const REF_KEY = "yd_tur_ref";
const REF_RE = /^[a-z0-9-]{2,20}$/;
const REF_TTL = 30 * 24 * 60 * 60 * 1000;

function readRef(): string | null {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get("ref")?.toLowerCase();
    if (fromUrl && REF_RE.test(fromUrl)) return fromUrl;
    const saved = JSON.parse(window.localStorage.getItem(REF_KEY) ?? "null") as { ref: string; at: number } | null;
    if (saved && REF_RE.test(saved.ref) && Date.now() - saved.at < REF_TTL) return saved.ref;
  } catch {
    // depolama kapalı olabilir
  }
  return null;
}

export function TourRefCapture() {
  useEffect(() => {
    try {
      const ref = new URLSearchParams(window.location.search).get("ref")?.toLowerCase();
      if (ref && REF_RE.test(ref)) window.localStorage.setItem(REF_KEY, JSON.stringify({ ref, at: Date.now() }));
    } catch {
      // depolama kapalı olabilir
    }
  }, []);
  return null;
}

// WhatsApp yönlendirme butonu. Tıklama GA4'e "whatsapp_tur" olayı olarak
// gider (çerez onayı yoksa gtag yüklenmez, olay da gönderilmez).
export function TourWhatsAppButton({
  href,
  tourCode,
  label,
  enabled,
  small = false,
}: {
  href: string;
  tourCode: string;
  label: string;
  enabled: boolean;
  small?: boolean;
}) {
  const cls = small
    ? "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold"
    : "inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold";
  if (!enabled) {
    return (
      <span className={`${cls} cursor-not-allowed bg-ink/10 text-ink/65`} title="Acente numarası eklenince aktif olacak">
        <MessageCircle size={small ? 13 : 16} />
        {label}
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow noopener"
      onClick={(e) => {
        // Okul bağlantısıyla gelindiyse mesajın sonuna okul adı eklenir:
        // "... bilgi almak istiyorum. (İstanbul Teknik Üniversitesi)"
        const ref = readRef();
        const school = ref ? getUniversity(ref) : undefined;
        if (school) {
          // text bağlantının son parametresi (bkz. whatsappHref); URLSearchParams
          // boşluğu "+" yaptığı için elle %20 ile eklenir.
          e.currentTarget.href = href + encodeURIComponent(` (${school.name})`);
        }
        const g = (window as unknown as { gtag?: Gtag }).gtag;
        g?.("event", "whatsapp_tur", { tour: tourCode, ref: ref ?? "" });
      }}
      className={`${cls} bg-[#1f9d55] text-white transition-opacity hover:opacity-90`}
    >
      <MessageCircle size={small ? 13 : 16} />
      {label}
    </a>
  );
}

// Tarih satırları sunucuda derleme günündeki İstanbul tarihine göre filtrelenir
// (geçmiş tarihler SSR çıktısında yer almaz); tarayıcıda da bugünün tarihine göre
// güncellenir (hidrasyon uyumlu).
export function TourDateRows({
  children,
  ends,
  buildToday,
}: {
  children: React.ReactNode[];
  ends: string[];
  buildToday: string;
}) {
  const today = useSyncExternalStore(
    noopSubscribe,
    () => new Date().toLocaleDateString("en-CA", { timeZone: "Europe/Istanbul" }),
    () => buildToday
  );
  const visible = children.filter((_, i) => ends[i] >= today);
  if (visible.length === 0) {
    return (
      <p className="rounded-xl border border-ink/10 bg-paper p-4 text-sm text-ink/70">
        Yeni tarihler yakında açıklanacak. Güncel tur takvimi için WhatsApp&apos;tan yazabilirsiniz.
      </p>
    );
  }
  return <ul className="divide-y divide-ink/10 rounded-xl border border-ink/10 bg-paper">{visible}</ul>;
}
