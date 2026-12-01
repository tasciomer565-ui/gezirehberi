"use client";

import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};
import { MessageCircle } from "lucide-react";

type Gtag = (...args: unknown[]) => void;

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
      <span className={`${cls} cursor-not-allowed bg-ink/10 text-ink/50`} title="Acente numarası eklenince aktif olacak">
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
      onClick={() => {
        const g = (window as unknown as { gtag?: Gtag }).gtag;
        g?.("event", "whatsapp_tur", { tour: tourCode });
      }}
      className={`${cls} bg-[#1f9d55] text-white transition-opacity hover:opacity-90`}
    >
      <MessageCircle size={small ? 13 : 16} />
      {label}
    </a>
  );
}

// Tarih satırları sunucuda derleme günündeki haliyle basılır; geçmiş tarihler
// sayfa açıldığında tarayıcıda gizlenir (statik site her gün yeniden
// derlenmediği için).
export function TourDateRows({ children, ends }: { children: React.ReactNode[]; ends: string[] }) {
  // Sunucuda null (tüm tarihler basılır), tarayıcıda bugünün tarihi.
  const today = useSyncExternalStore(
    noopSubscribe,
    () => new Date().toLocaleDateString("en-CA", { timeZone: "Europe/Istanbul" }),
    () => null
  );
  const visible = children.filter((_, i) => !today || ends[i] >= today);
  if (visible.length === 0) {
    return <p className="text-sm text-ink/70">Şu an planlanmış tarih yok. Yeni tarihler için WhatsApp&apos;tan yazabilirsiniz.</p>;
  }
  return <ul className="divide-y divide-ink/10 rounded-xl border border-ink/10 bg-paper">{visible}</ul>;
}
