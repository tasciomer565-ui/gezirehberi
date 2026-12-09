// İstanbul çıkışlı turlar (2026-12-02). Rezervasyon ve ödeme YOK: her tur
// sayfası, Yol Defteri sahibinin WhatsApp hattına hazır bir
// mesajla yönlendirir. Satış, sözleşme ve fatura acentededir; Yol Defteri
// yalnızca yönlendirir. Mesajdaki "Yol Defteri'nde gördüğüm" ifadesi talebin buradan geldiğini
// acenteye gösterir.
//
// YAYIN KURALI: TOURS_DRAFT true iken (ya da acente bilgisi boşken) sayfalar
// noindex, sitemap'te yok, WhatsApp butonu pasif ve sayfada taslak uyarısı
// var. Acente unvanı, TÜRSAB no ve WhatsApp numarası girilmeden false yapılmaz.
//
// Tur bilgileri yalnızca acentenin verdiği bilgiden (afiş, program) girilir;
// bilinmeyen alan (fiyat, kalkış noktası, saat) boş bırakılır, uydurulmaz.

export const TOURS_DRAFT = false;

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
  whatsapp: "905551663380", // ülke koduyla, boşluksuz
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
  hotels?: TourHotel[]; // bu tarihin otelleri ve fiyatları, tur geneli listeden farklıysa
}

export interface TourDay {
  title: string; // ör. "1. gün: Göreme ve Uçhisar" ya da paket adı
  items: string[];
}

export interface TourHotel {
  name: string;
  note?: string; // ör. "Alkolsüz her şey dahil"
  priceTL?: number; // kişi başı tur fiyatı bu otelle (1 gece 2 gün)
  soldOut?: boolean; // kontenjan doldu: listede "Tükendi" yazar, "...den başlayan" fiyata katılmaz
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
  departureTimes?: { time: string; place: string }[]; // gidiş günü araç kalkış saatleri
  program: TourDay[];
  hotels?: TourHotel[];
  hotelsLabel?: string; // hotels listesi yalnızca bir tarih içinse, ör. "19-20 Aralık"
  included: string[];
  excluded: string[];
  dates: TourDate[];
  faq?: { q: string; a: string }[];
}

const tours: Tour[] = [
  // Kaynak: organizatörün Aralık 2026 Uludağ Festivali duyurusu ve afişleri
  // (kullanıcı 2026-12-02'de iletti). Duyurudaki telefon kullanılmaz; kayıt
  // hattı TOUR_OPERATOR.whatsapp.
  {
    slug: "istanbul-cikisli-uludag-turu",
    code: "ULU",
    name: "İstanbul Çıkışlı Uludağ Turu",
    destination: "Uludağ",
    guide: { regionSlug: "marmara", citySlug: "bursa", label: "Bursa ve Uludağ" },
    duration: "1 gece 2 gün (isteğe bağlı ekstra gece)",
    transport: "Otobüs (gidiş-dönüş)",
    summary:
      "19-20 Aralık ve 9-10 Ocak Uludağ Festivali, kişi başı 4.999 TL'den başlayan fiyatlarla: kar, club etkinliği ve macera parkında ateş başında müzik, 1 gece konaklamalı. İsteyen tur bitiminde gece başı +3.999 TL ile kalışını uzatıp Cumalıkızık, Trilye ve Gölyazı'yı da gezebilir.",
    intro:
      "19-20 Aralık ve 9-10 Ocak Uludağ Festivali için İstanbul'dan gidiş-dönüş ulaşımlı, otel konaklamalı tur. Tur 1 gece 2 gündür: Uludağ'da kar, club etkinliği, macera parkı ve ateş başında müzik eğlencesi var; yolculukta araç içi kahvaltı, eğlence ve sürpriz hediyeler. Tur tarihleri sabittir; isteyen tur bitiminde gece başı +3.999 TL ile istediği kadar ekstra gece ekleyerek kalışını uzatabilir ve Bursa çevresinde Cumalıkızık, Trilye, Gölyazı, Cin Aralığı ve Ulubat Gölü'nü de gezer. Araç sabah 04:00'te Beylikdüzü'nden yola çıkar, İstanbul'da Avcılar, İncirli, Mecidiyeköy, Kadıköy ve Kartal'dan yolcu alır.",
    departurePoints: ["Beylikdüzü", "Avcılar", "İncirli", "Mecidiyeköy", "Kadıköy", "Kartal", "Gebze"],
    departureTimes: [
      { time: "04:00", place: "Beylikdüzü, Migros önü" },
      { time: "04:15", place: "Avcılar Metrobüs" },
      { time: "04:30", place: "İncirli, Dilek Pastanesi önü" },
      { time: "04:50", place: "Mecidiyeköy İETT durakları" },
      { time: "05:20", place: "Kadıköy Evlendirme Dairesi" },
      { time: "05:40", place: "Kartal Köprüsü (Ankara yönü)" },
      { time: "06:00", place: "Çayırova McDonald's" },
      { time: "06:15", place: "Gebze Center" },
      { time: "07:00", place: "Yalova Otogar Kavşağı (OPET önü)" },
      { time: "08:00", place: "Bursa Otogar önü" },
    ],
    program: [
      {
        title: "Tur programı (1 gece 2 gün)",
        items: [
          "Sabah erken saatlerde kalkış, araç içi kahvaltı paketi, eğlence ve sürpriz hediyeler",
          "Uludağ'da kar keyfi ve macera parkı",
          "Macera parkında ateş başında müzik eğlencesi (19-20 Aralık)",
          "Club etkinliği",
          "1 gece otel konaklaması, akşam yemeği ve açık büfe kahvaltı",
          "İstanbul'a dönüş",
        ],
      },
      {
        title: "Ekstra gece eklenirse (tur bitiminden sonra, gece başı +3.999 TL)",
        items: [
          "Tur bitiminde, eklenen gece sayısı kadar ek konaklama",
          "Cumalıkızık",
          "Trilye",
          "Gölyazı",
          "Cin Aralığı",
          "Ulubat Gölü",
        ],
      },
    ],
    hotelsLabel: "19-20 Aralık",
    hotels: [
      // Fiyatlar: organizatörün fiyat ekranı (kullanıcı 2026-12-02), kişi başı, 1 gece 2 gün.
      { name: "Anemon Gönülferah Hotel", note: "Kampanyalı", priceTL: 4999, soldOut: true }, // 2026-12-03 doldu
      { name: "Velmore Hotel", priceTL: 5499 },
      { name: "Hotel Gold Majesty", priceTL: 5500 }, // 2026-12-03 eklendi
      { name: "Nefes Bungalov Evleri", priceTL: 5999 },
      { name: "Ramada by Wyndham Nilüfer", priceTL: 5999 }, // 2026-12-03: 6.999 -> 5.999
      { name: "Holiday Inn City Centre", priceTL: 6499 },
    ],
    included: [
      "Gidiş-dönüş ulaşım",
      "Club etkinliği",
      "1 gece konaklama",
      "1 sabah kahvaltısı (açık büfe)",
      "1 akşam yemeği (set menü ve açık büfe)",
      "Macera parkı giriş alanı",
      "Macera parkında ateş başında müzik eğlencesi (19-20 Aralık)",
      "Araç içi kahvaltı paketi",
      "Araç içi eğlence ve sürpriz hediyeler (19-20 Aralık)",
      "Rehberlik hizmeti",
      "Seyahat sigortası",
      "Milli park giriş ücreti",
      "Ekstra gece eklenirse: Cumalıkızık, Trilye, Gölyazı, Cin Aralığı ve Ulubat Gölü",
    ],
    excluded: ["İlk gün öğle yemeği", "Son gün öğle yemeği", "Kişisel harcamalar"],
    dates: [
      { start: "2026-12-19", end: "2026-12-20", label: "1 gece 2 gün", priceTL: 5499 /* Anemon (4.999) doldu */, note: "Tur bitiminden sonra isteğe bağlı ekstra gece: gece başı +3.999 TL" },
      // 2026-12-09 kullanıcı iletti: organizatörün 9-10 Ocak duyurusu ve afişi (fiyatlar afişten, kişi başı, 1 gece 2 gün).
      // Program, dahil/hariç ve kalkış saatleri 19-20 Aralık ile aynı.
      {
        start: "2027-01-09",
        end: "2027-01-10",
        label: "1 gece 2 gün",
        priceTL: 4999,
        note: "Tur bitiminden sonra isteğe bağlı ekstra gece: gece başı +3.999 TL",
        hotels: [
          { name: "Anemon Gönülferah Hotel", priceTL: 4999 },
          { name: "Ramada by Wyndham", priceTL: 5999 },
        ],
      },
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
  const text = `Merhaba, Yol Defteri'nde gördüğüm "${tour.name}"${when} hakkında bilgi almak istiyorum.`;
  return `https://wa.me/${TOUR_OPERATOR.whatsapp}?text=${encodeURIComponent(text)}`;
}
