import { useSyncExternalStore } from "react";

const CONSENT_KEY = "yoldefteri_cookie_consent"; // "accepted" | "declined"

export type ConsentValue = "accepted" | "declined";

export function getCookieConsent(): ConsentValue | null {
  if (typeof window === "undefined") return null;
  const v = localStorage.getItem(CONSENT_KEY);
  return v === "accepted" || v === "declined" ? v : null;
}

export function setCookieConsent(value: ConsentValue) {
  if (typeof window === "undefined") return;
  localStorage.setItem(CONSENT_KEY, value);
  window.dispatchEvent(new CustomEvent("yoldefteri_cookie_consent_change", { detail: value }));
}

// Use this before loading any non-essential script (AdSense, GA, etc.) once one
// is actually integrated — see report items 30/132/133/134.
export function hasAnalyticsConsent(): boolean {
  return getCookieConsent() === "accepted";
}

// Onay durumu tarayıcıda (localStorage) tutulan harici bir durum. Bileşenler
// bunu efekt içinde state'e kopyalamak yerine bu hook'la okur (2026-12-14):
// sunucuda ve hidrasyonda "henüz bilinmiyor" (SSR) döner, ardından gerçek değer
// gelir; onay değişince (aynı sekme ya da başka sekme) yeniden okunur.
const CONSENT_EVENT = "yoldefteri_cookie_consent_change";

export function subscribeConsent(callback: () => void) {
  window.addEventListener(CONSENT_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CONSENT_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

/** "accepted" | "declined" | null (karar yok) | "ssr" (sunucu/hidrasyon) */
export function useCookieConsent(): ConsentValue | null | "ssr" {
  return useSyncExternalStore(subscribeConsent, getCookieConsent, () => "ssr");
}

export function useAnalyticsConsent(): boolean {
  return useCookieConsent() === "accepted";
}
