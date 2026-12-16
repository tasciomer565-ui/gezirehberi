import NotFoundContent from "@/components/NotFoundContent";
import { getNotFoundLinks } from "@/lib/notFoundLinks";
import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { getSearchIndex } from "@/lib/data/cities";
import { regions } from "@/lib/data/regions";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/lib/ThemeContext";
import "./globals.css";

// Denetim bulgusu (2026-09): [locale]/not-found.tsx sadece bilinen route'lar
// içinde notFound() çağrıldığında devreye giriyordu — gerçekten hiç
// eşleşmeyen bir URL'de (yazım hatası, kırık eski link) [locale] segmenti
// hiç render edilmediği için font/globals.css/Header/Footer'ı da yükleyen
// bu layout hiç mount olmuyor, Next.js'in tamamen çıplak/markasız varsayılan
// 404'üne düşülüyordu. Bu dosya kendi html/body'sini ve aynı font/CSS/nav
// setini yükleyerek o boşluğu kapatıyor. Locale bilgisi bu seviyede yok —
// site genelindeki "tr her zaman varsayılan" kuralına uyarak Türkçe
// gösteriliyor (diğer tüm fallback noktalarıyla aynı mantık).
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin", "latin-ext"],
  style: ["italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "Sayfa Bulunamadı | Yol Defterim",
  robots: { index: false, follow: true },
};

// Ters yön mesafe adresi ("/tr/mesafe/mardin-gaziantep") statik sitede yok;
// Cloudflare bu 404 sayfasını döner. Doğru yön ("gaziantep-mardin") varsa
// tarayıcı oraya yönlenir (Googlebot JS çalıştırıp yönlendirmeyi izler).
// Önceden proxy.ts / sayfa içi 308 yönlendirmesiydi (Vercel, 2026-11-15'e dek).
const REVERSE_DISTANCE_REDIRECT = `(function(){var m=location.pathname.match(/^\\/(tr|en|de|ar|ru)\\/mesafe\\/([a-z]+)-([a-z]+)\\/?$/);if(!m)return;var t="/"+m[1]+"/mesafe/"+m[3]+"-"+m[2];fetch(t,{method:"HEAD"}).then(function(r){if(r.ok)location.replace(t)}).catch(function(){})})();`;

export default function RootNotFound() {
  return (
    <html lang="tr" className={`${fraunces.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-ink selection:bg-kiremit/20">
        <script dangerouslySetInnerHTML={{ __html: REVERSE_DISTANCE_REDIRECT }} />
        <ThemeProvider>
          <Header
            activeRegionSlugs={regions.filter((r) => r.cityCount > 0).map((r) => r.slug)}
            searchIndex={getSearchIndex()}
          />
          <main className="flex-1">
            <NotFoundContent searchIndex={getSearchIndex()} links={getNotFoundLinks()} />
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
