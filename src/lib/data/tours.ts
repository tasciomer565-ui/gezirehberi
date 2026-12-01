// İstanbul çıkışlı turlar (2026-12-02). Rezervasyon ve ödeme YOK: her tur
// sayfası, turu düzenleyen TÜRSAB belgeli acentenin WhatsApp hattına hazır bir
// mesajla yönlendirir. Satış, sözleşme ve fatura acentededir; Yol Defteri
// yalnızca yönlendirir. Mesajdaki [YD-...] kodu talebin buradan geldiğini
// acenteye gösterir.
//
// YAYIN KURALI: TOURS_DRAFT true iken (ya da acente bilgisi boşken) sayfalar
// noindex, sitemap'te yok, WhatsApp butonu pasif ve sayfada "örnek veri"
// uyarısı var. Aşağıdaki örnek turlar gerçek değildir; gerçek liste acenteden
// gelince değiştirilmeli ve ancak o zaman TOURS_DRAFT false yapılmalı.

export const TOURS_DRAFT = true;

export const TOUR_OPERATOR = {
  name: "", // acentenin ticari unvanı, ör. "X Turizm Seyahat Acentası"
  tursabNo: "", // TÜRSAB belge numarası
  whatsapp: "", // ülke koduyla, boşluksuz: "905XXXXXXXXX"
};

export function isToursLive(): boolean {
  return !TOURS_DRAFT && !!TOUR_OPERATOR.name && !!TOUR_OPERATOR.tursabNo && /^90\d{10}$/.test(TOUR_OPERATOR.whatsapp);
}

export interface TourDate {
  start: string; // YYYY-MM-DD (kalkış günü)
  end: string; // YYYY-MM-DD (dönüş günü)
  priceTL?: number; // kişi başı; bilinmiyorsa boş bırak, sayfada "WhatsApp'tan sorun" yazar
  note?: string; // ör. "Son 10 koltuk", "Yılbaşı dönemi"
}

export interface TourDay {
  title: string; // ör. "1. gün: Göreme ve Uçhisar"
  items: string[];
}

export interface Tour {
  slug: string; // URL: /tr/turlar/{slug}
  code: string; // WhatsApp mesajındaki kısa kod, ör. "KAP"
  name: string; // sayfa H1'i, ör. "İstanbul Çıkışlı Kapadokya Turu"
  destination: string; // ör. "Kapadokya"
  guide?: { regionSlug: string; citySlug: string }; // sitedeki gezi rehberine bağlantı
  duration: string; // ör. "2 gece 3 gün (otobüsle, 1 gece otel)"
  transport: string; // ör. "Otobüs"
  summary: string; // liste kartı ve meta açıklaması için 1-2 cümle
  intro: string; // sayfa giriş paragrafı
  departurePoints: string[];
  program: TourDay[];
  included: string[];
  excluded: string[];
  dates: TourDate[];
  faq?: { q: string; a: string }[];
}

// ÖRNEK VERİ: yapı denemesi içindir, tarih ve programlar gerçek bir tura ait değildir.
const tours: Tour[] = [
  {
    slug: "istanbul-cikisli-kapadokya-turu",
    code: "KAP",
    name: "İstanbul Çıkışlı Kapadokya Turu",
    destination: "Kapadokya",
    guide: { regionSlug: "ic-anadolu", citySlug: "kapadokya" },
    duration: "2 gece 3 gün (1 gece yolda, 1 gece otelde)",
    transport: "Otobüs",
    summary: "Göreme, Uçhisar, Paşabağları ve yeraltı şehrini kapsayan, otobüsle hafta sonu Kapadokya turu.",
    intro:
      "Cuma akşamı İstanbul'dan otobüsle yola çıkılır, cumartesi sabahı Kapadokya'ya varılır. İki gün boyunca vadiler, peri bacaları ve yeraltı şehri gezilir, pazar gecesi İstanbul'a dönülür. Balon turu isteğe bağlıdır ve fiyata dahil değildir.",
    departurePoints: ["Kadıköy", "Ataşehir", "Mecidiyeköy", "Bakırköy"],
    program: [
      { title: "0. gün: İstanbul'dan hareket", items: ["Akşam saatlerinde belirtilen noktalardan hareket", "Gece boyunca yolculuk"] },
      {
        title: "1. gün: Göreme ve Uçhisar",
        items: ["Kahvaltı molası", "Göreme Açık Hava Müzesi", "Uçhisar Kalesi manzara noktası", "Paşabağları ve Devrent Vadisi", "Otele yerleşme"],
      },
      {
        title: "2. gün: Yeraltı şehri ve dönüş",
        items: ["Otelde kahvaltı", "Kaymaklı veya Derinkuyu Yeraltı Şehri", "Avanos'ta çömlek atölyesi", "Akşamüstü İstanbul'a hareket"],
      },
    ],
    included: ["Otobüsle ulaşım", "1 gece otel konaklaması ve kahvaltı", "Profesyonel rehberlik", "Seyahat sigortası"],
    excluded: ["Müze ve ören yeri girişleri", "Balon turu", "Öğle ve akşam yemekleri", "Kişisel harcamalar"],
    dates: [
      { start: "2026-12-18", end: "2026-12-20" },
      { start: "2027-01-08", end: "2027-01-10" },
    ],
  },
  {
    slug: "istanbul-cikisli-uludag-turu",
    code: "ULU",
    name: "İstanbul Çıkışlı Uludağ Turu",
    destination: "Uludağ",
    guide: { regionSlug: "marmara", citySlug: "bursa" },
    duration: "Günübirlik",
    transport: "Otobüs",
    summary: "Sabah İstanbul'dan çıkıp akşam dönülen, kayak ve kar keyfi için günübirlik Uludağ turu.",
    intro:
      "Sabah erken saatte İstanbul'dan hareket edilir, öğleye doğru Uludağ'a varılır. Gün kayak, kızak veya kar yürüyüşüyle geçer, akşam İstanbul'a dönülür. Kayak ekipmanı ve ders isteğe bağlıdır.",
    departurePoints: ["Kadıköy", "Mecidiyeköy"],
    program: [
      {
        title: "Gün içinde",
        items: ["Sabah erken hareket, yolda kahvaltı molası", "Uludağ'a varış, serbest zaman", "Akşamüstü dönüş yolculuğu"],
      },
    ],
    included: ["Otobüsle ulaşım", "Rehber eşliği", "Seyahat sigortası"],
    excluded: ["Kayak ekipmanı ve ders", "Teleferik", "Yemekler"],
    dates: [{ start: "2026-12-19", end: "2026-12-19" }],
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
  const when = date ? ` (${formatTourDate(date)})` : "";
  const text = `Merhaba, Yol Defteri'nde gördüğüm "${tour.name}"${when} hakkında bilgi almak istiyorum. [YD-${tour.code}]`;
  return `https://wa.me/${TOUR_OPERATOR.whatsapp}?text=${encodeURIComponent(text)}`;
}
