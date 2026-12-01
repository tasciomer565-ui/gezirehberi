// İstanbul çıkışlı turlar (2026-12-02). Rezervasyon ve ödeme YOK: her tur
// sayfası, Yol Defteri sahibinin WhatsApp hattına hazır bir
// mesajla yönlendirir. Satış, sözleşme ve fatura acentededir; Yol Defteri
// yalnızca yönlendirir. Mesajdaki [YD-...] kodu talebin buradan geldiğini
// acenteye gösterir.
//
// YAYIN KURALI: TOURS_DRAFT true iken (ya da acente bilgisi boşken) sayfalar
// noindex, sitemap'te yok, WhatsApp butonu pasif ve sayfada taslak uyarısı
// var. Acente unvanı, TÜRSAB no ve WhatsApp numarası girilmeden false yapılmaz.
//
// Tur bilgileri yalnızca acentenin verdiği bilgiden (afiş, program) girilir;
// bilinmeyen alan (fiyat, kalkış noktası, saat) boş bırakılır, uydurulmaz.

export const TOURS_DRAFT = true;

// Model (kullanıcı 2026-12-02): organizasyonu UniApp yapar, satış ve fatura
// TÜRSAB belgeli acente üzerinden kesilir, para Yol Defteri'ne gelmez; Yol
// Defteri kaydı alıp organizatöre iletir ve komisyon alır. WhatsApp hattı
// Yol Defteri sahibinin kendi numarası (kayıtlar ondan yapılır).
export const TOUR_OPERATOR = {
  organizer: "UniApp", // turu organize eden ekip
  // TÜRSAB üye acenta aramasında 18523 sorgusuyla doğrulandı (2026-12-02):
  // Çayırova/Kocaeli, doğrulanmış web sitesi gezengozlerturizm.com.
  name: "Gezen Gözler Turizm Seyahat Acentası", // acentenin ticari unvanı
  tursabNo: "A-18523", // TÜRSAB belge numarası
  whatsapp: "", // ülke koduyla, boşluksuz: "905XXXXXXXXX"
};

export function isToursLive(): boolean {
  return !TOURS_DRAFT && !!TOUR_OPERATOR.name && !!TOUR_OPERATOR.tursabNo && /^90\d{10}$/.test(TOUR_OPERATOR.whatsapp);
}

export interface TourDate {
  start: string; // YYYY-MM-DD (kalkış günü)
  end: string; // YYYY-MM-DD (dönüş günü)
  label?: string; // ör. "1 gece 2 gün"
  priceTL?: number; // kişi başı; bilinmiyorsa boş bırak, sayfada "WhatsApp'tan sorun" yazar
  note?: string; // ör. "Son 10 koltuk"
}

export interface TourDay {
  title: string; // ör. "1. gün: Göreme ve Uçhisar" ya da paket adı
  items: string[];
}

export interface TourHotel {
  name: string;
  note?: string; // ör. "Alkolsüz her şey dahil"
}

export interface Tour {
  slug: string; // URL: /tr/turlar/{slug}
  code: string; // WhatsApp mesajındaki kısa kod, ör. "ULU"
  name: string; // sayfa H1'i
  destination: string;
  guide?: { regionSlug: string; citySlug: string; label?: string }; // sitedeki gezi rehberine bağlantı
  duration: string;
  transport: string;
  summary: string; // liste kartı ve meta açıklaması için 1-2 cümle
  intro: string;
  departurePoints: string[]; // bilinmiyorsa boş: sayfada "WhatsApp'tan sorun" yazar
  program: TourDay[];
  hotels?: TourHotel[];
  included: string[];
  excluded: string[];
  dates: TourDate[];
  faq?: { q: string; a: string }[];
}

const tours: Tour[] = [
  // Kaynak: acentenin Aralık 2026 Uludağ afişleri (kullanıcı 2026-12-02'de iletti).
  {
    slug: "istanbul-cikisli-uludag-turu",
    code: "ULU",
    name: "İstanbul Çıkışlı Uludağ Turu",
    destination: "Uludağ",
    guide: { regionSlug: "marmara", citySlug: "bursa", label: "Bursa ve Uludağ" },
    duration: "1 gece 2 gün veya 2 gece 3 gün",
    transport: "Otobüs (gidiş-dönüş)",
    summary:
      "Kar, kayak ve eğlence bir arada: konaklamalı Uludağ turu. 1 gece 2 gün ya da Cumalıkızık, Trilye, Gölyazı ve Ulubat Gölü'nü de kapsayan 2 gece 3 gün paket.",
    intro:
      "İstanbul'dan gidiş-dönüş ulaşımlı, otel konaklamalı Uludağ turu. İki paket var: 1 gece 2 gün pakette Uludağ'da kar, kayak, club etkinliği ve macera parkı; 2 gece 3 gün pakette bunlara ek olarak Bursa çevresindeki Cumalıkızık, Trilye, Gölyazı ve Ulubat Gölü gezileri de dahil. Konaklama, seçilen pakete ve otele göre değişir.",
    departurePoints: [],
    program: [
      {
        title: "1 gece 2 gün paket (19-20 Aralık)",
        items: [
          "İstanbul'dan gidiş, araç içi kahvaltı paketi",
          "Uludağ'da kar ve kayak, macera parkı girişi",
          "Club etkinliği ve eğlence",
          "1 gece otel konaklaması, akşam yemeği ve açık büfe kahvaltı",
          "İstanbul'a dönüş",
        ],
      },
      {
        title: "2 gece 3 gün paket (18-20 Aralık)",
        items: [
          "1 gece 2 gün paketteki Uludağ programı",
          "Cumalıkızık",
          "Trilye",
          "Gölyazı",
          "Ulubat Gölü",
        ],
      },
    ],
    hotels: [
      { name: "Ramada by Wyndham Uludağ" },
      { name: "Bungalow", note: "5 yıldız" },
      { name: "Fahri Otel", note: "Alkolsüz her şey dahil" },
      { name: "Karinna Otel", note: "Alkollü her şey dahil" },
      { name: "Holiday Inn City Centre" },
      { name: "Anemon Gönülferah" },
      { name: "Vel More Otel" },
    ],
    included: [
      "Gidiş-dönüş ulaşım",
      "Club etkinliği",
      "1 gece konaklama",
      "1 sabah kahvaltısı (açık büfe)",
      "1 akşam yemeği (set menü ve açık büfe)",
      "Macera parkı giriş alanı",
      "Araç içi kahvaltı paketi",
      "Rehberlik hizmeti",
      "Seyahat sigortası",
      "Milli park giriş ücreti",
      "2 gece paketinde: Cumalıkızık, Trilye, Gölyazı ve Ulubat Gölü gezileri",
    ],
    excluded: ["İlk gün öğle yemeği", "Son gün öğle yemeği", "Kişisel harcamalar"],
    dates: [
      { start: "2026-12-18", end: "2026-12-20", label: "2 gece 3 gün" },
      { start: "2026-12-19", end: "2026-12-20", label: "1 gece 2 gün" },
    ],
  },
];

export function getAllTours(): Tour[] {
  return tours;
}

export function getTour(slug: string): Tour | undefined {
  return tours.find((t) => t.slug === slug);
}

const trDate = (iso: string, withYear: boolean) =>
  new Date(`${iso}T12:00:00+03:00`).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    ...(withYear ? { year: "numeric" } : {}),
    timeZone: "Europe/Istanbul",
  });

// "18-20 Aralık 2026", "30 Aralık 2026 - 2 Ocak 2027", "19 Aralık 2026"
export function formatTourDate(d: TourDate): string {
  if (d.start === d.end) return trDate(d.start, true);
  const [ys, ms] = d.start.split("-");
  const [ye, me] = d.end.split("-");
  if (ys === ye && ms === me) return `${Number(d.start.slice(8))}-${trDate(d.end, true)}`;
  if (ys === ye) return `${trDate(d.start, false)} - ${trDate(d.end, true)}`;
  return `${trDate(d.start, true)} - ${trDate(d.end, true)}`;
}

export function whatsappHref(tour: Tour, date?: TourDate): string {
  const when = date ? ` (${formatTourDate(date)}${date.label ? `, ${date.label}` : ""})` : "";
  const text = `Merhaba, Yol Defteri'nde gördüğüm "${tour.name}"${when} hakkında bilgi almak istiyorum. [YD-${tour.code}]`;
  return `https://wa.me/${TOUR_OPERATOR.whatsapp}?text=${encodeURIComponent(text)}`;
}
