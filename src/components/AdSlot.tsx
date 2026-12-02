"use client";

import Script from "next/script";
import { useEffect, useSyncExternalStore } from "react";
import { hasAnalyticsConsent } from "@/lib/cookieConsent";

// Renders nothing until NEXT_PUBLIC_ADSENSE_CLIENT_ID is set.
// Çerez onayı (2026-12-02, kullanıcı kararı): önceden reklam yalnızca "Kabul
// Et" diyen ziyaretçiye yükleniyordu; bandı yok sayan ya da reddeden
// ziyaretçilere hiç reklam çıkmıyordu. Artık herkese yüklenir, ancak onay
// yoksa Google'a requestNonPersonalizedAds=1 gönderilir (ilgi alanına /
// geçmiş ziyarete dayalı olmayan reklam). Onay sonradan verilirse sonraki
// reklam istekleri kişiselleştirilmiş olabilir. Analitik (GA, Clarity,
// Yandex) hâlâ yalnızca onayla yüklenir.
// Placement rule (91/94): only ever drop this at a natural content break
// (between sections, never mid-paragraph or over interactive controls), at
// most once per page, sized to stay well under the mobile viewport so ad
// density never overwhelms content.
declare global {
  interface Window {
    adsbygoogle?: unknown[] & { requestNonPersonalizedAds?: 0 | 1 };
  }
}

// AdSense, kişiselleştirme tercihini yükleyici script çalışmadan ve reklam
// isteği gitmeden önce window.adsbygoogle kuyruğunda okur. Bu yüzden render
// sırasında (effect'ten önce, next/script etiketi eklenmeden) ayarlanır ve
// her zaman localStorage'daki gerçek tercihi okur.
function applyAdPersonalization() {
  if (typeof window === "undefined") return;
  const q = (window.adsbygoogle = window.adsbygoogle || []);
  q.requestNonPersonalizedAds = hasAnalyticsConsent() ? 0 : 1;
}

function subscribeConsent(callback: () => void) {
  window.addEventListener("yoldefteri_cookie_consent_change", callback);
  return () => window.removeEventListener("yoldefteri_cookie_consent_change", callback);
}

export default function AdSlot({ slotId }: { slotId?: string }) {
  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;
  // Onay değişince yeniden render olsun ki tercih kuyruğa yazılsın.
  useSyncExternalStore(subscribeConsent, hasAnalyticsConsent, () => false);
  applyAdPersonalization();

  useEffect(() => {
    if (!clientId || !slotId) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Loader script not ready yet or slot already initialized — safe to ignore.
    }
  }, [clientId, slotId]);

  if (!clientId) return null;

  // Bulgu (2026-09, AdSense onayı sonrası canlı test): önceki "flex
  // justify-center" sarmalayıcı, gerçek AdSense script'inin ölçüm anında
  // <ins>'in genişliğini 0 hesaplamasına yol açıyordu (konsolda
  // "TagError: No slot size for availableWidth=0") — flexbox'ta bir child
  // sadece width:100% ile (flex-basis olmadan) content-bazlı boyutlanır,
  // <ins> boş olduğu için bu 0'a düşüyor. Bu, Google'ın kendi
  // dokümantasyonunda da geçen bilinen bir hata deseni (auto/responsive
  // reklamlar flex/grid container içinde). Çözüm: flex yerine düz block
  // layout + margin:auto ile ortalama — <ins> artık her zaman gerçek bir
  // genişlik hesaplıyor.
  // Ayrıca slotId tanımlı değilse yalnızca Auto Ads yükleyici scripti
  // çalışır; boş data-ad-slot ile <ins> basıp TagError üretmez.
  return (
    <>
      <Script
        id="adsbygoogle-loader"
        strategy="afterInteractive"
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${clientId}`}
        crossOrigin="anonymous"
      />
      {slotId ? (
        <div className="my-10 w-full no-print" aria-hidden="true">
          <ins
            className="adsbygoogle"
            style={{ display: "block", width: "100%", maxWidth: 728, marginLeft: "auto", marginRight: "auto" }}
            data-ad-client={clientId}
            data-ad-slot={slotId}
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        </div>
      ) : null}
    </>
  );
}
