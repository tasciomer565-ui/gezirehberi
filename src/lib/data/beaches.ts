import { allCities } from "./cities";
import type { RegionSlug } from "@/lib/types";

export interface BeachItem {
  name: string;
  description: string;
  citySlug: string;
  cityName: string;
  regionSlug: RegionSlug;
  /** Locale'siz hedef rehber bağlantısı (ilçe sayfası varsa ona, yoksa şehir sayfasına) */
  href: string;
  /** Hedef rehber etiketi (ör. "Alanya Gezi Rehberi", "Antalya Gezi Rehberi") */
  guideLabel: string;
}

type CuratedBeachInput = Omit<BeachItem, "href" | "guideLabel"> & {
  href?: string;
  guideLabel?: string;
};

// Şehir veri dosyalarındaki mevcut plaj/koy kayıtlarına ek olarak,
// Türkiye'nin kıyı illerindeki doğrulanmış ünlü halk plajları ve koyları.
// Uydurma fiyat/ücret/saat yok; yalnızca coğrafi özellikler.
// Not: Şehir dosyalarında zaten bulunan plajlar (Ilıca, Sarımsaklı, Atakum,
// Karasu, Amasra Büyük Liman, Akçakoca Çuhallı) mükerrer olmaması için burada
// tekrarlanmaz. Alanya ve Kemer plajları geçerli sayfa URL'lerine bağlanır.
const CURATED_BEACHES: CuratedBeachInput[] = [
  // Akdeniz
  {
    name: "Lara Halk Plajı",
    description: "Antalya doğu yakasında ince kumlu yapısı ve uzun sahil şeridiyle bilinen geniş halk plajı.",
    citySlug: "antalya",
    cityName: "Antalya",
    regionSlug: "akdeniz",
  },
  {
    name: "Kleopatra Plajı (Alanya)",
    description: "Alanya Kalesi eteklerinde yer alan, ince altın kumları ve berrak suyuyla ünlü şehir plajı.",
    citySlug: "antalya",
    cityName: "Antalya",
    regionSlug: "akdeniz",
    href: "/bolgeler/akdeniz/antalya/alanya",
    guideLabel: "Alanya Gezi Rehberi",
  },
  {
    name: "Damlataş Plajı (Alanya)",
    description: "Damlataş Mağarası önündeki sakin ve sığ deniziyle aileler tarafından tercih edilen Alanya plajı.",
    citySlug: "antalya",
    cityName: "Antalya",
    regionSlug: "akdeniz",
    href: "/bolgeler/akdeniz/antalya/alanya",
    guideLabel: "Alanya Gezi Rehberi",
  },
  {
    name: "İncekum Plajı (Alanya)",
    description: "Alanya–Avsallar arasında adını ince sarı kumlarından alan, sığ ve çam ormanıyla çevrili plaj.",
    citySlug: "antalya",
    cityName: "Antalya",
    regionSlug: "akdeniz",
    href: "/bolgeler/akdeniz/antalya/alanya",
    guideLabel: "Alanya Gezi Rehberi",
  },
  {
    name: "Ayışığı Plajı ve Koyu (Kemer)",
    description: "Antalya Kemer merkezde çam ağaçlarıyla çevrili, dalgasız ve kumlu yapısıyla bilinen koy.",
    citySlug: "antalya",
    cityName: "Antalya",
    regionSlug: "akdeniz",
  },
  {
    name: "Phaselis Koyu (Kemer)",
    description: "Phaselis Antik Kenti kalıntıları arasında yer alan, çam gölgeli ve sakin sulara sahip tarihi koy.",
    citySlug: "antalya",
    cityName: "Antalya",
    regionSlug: "akdeniz",
  },
  {
    name: "Çıralı Sahili (Kemer)",
    description: "Caretta caretta üreme alanı olarak korunan, çakıl ve kum karışımlı doğal Akdeniz sahili.",
    citySlug: "antalya",
    cityName: "Antalya",
    regionSlug: "akdeniz",
  },
  {
    name: "Kızkalesi Halk Plajı",
    description: "Deniz ortasındaki Kızkalesi manzarasına karşı uzanan sığ ve kumlu Mersin sahili.",
    citySlug: "mersin",
    cityName: "Mersin",
    regionSlug: "akdeniz",
  },
  {
    name: "Susanoğlu (Atakent) Plajı",
    description: "Silifke yakınlarında geniş kumsalı ve sığ deniziyle bilinen Mersin halk plajı.",
    citySlug: "mersin",
    cityName: "Mersin",
    regionSlug: "akdeniz",
  },
  {
    name: "İztuzu Plajı",
    description: "Dalyan'da tatlı su ile denizi ayıran doğal kumul şeridi ve caretta caretta koruma alanı.",
    citySlug: "fethiye",
    cityName: "Fethiye",
    regionSlug: "akdeniz",
  },
  {
    name: "Kumburnu Plajı (Ölüdeniz)",
    description: "Ölüdeniz Lagünü girişinde durgun ve sığ suyuyla bilinen korumalı tabiat parkı plajı.",
    citySlug: "fethiye",
    cityName: "Fethiye",
    regionSlug: "akdeniz",
    href: "/bolgeler/akdeniz/fethiye/oludeniz",
    guideLabel: "Ölüdeniz Gezi Rehberi",
  },
  {
    name: "Kabak Koyu",
    description: "Faralya eteklerinde çam ormanı ve kayalıklar arasına gizlenmiş doğal taşlık ve kumlu koy.",
    citySlug: "fethiye",
    cityName: "Fethiye",
    regionSlug: "akdeniz",
  },

  // Ege
  {
    name: "Altınkum Plajı (Çeşme)",
    description: "Çeşme yarımadasının güneyinde ince altın kumları ve berrak serin deniziyle bilinen plaj.",
    citySlug: "cesme",
    cityName: "Çeşme",
    regionSlug: "ege",
  },
  {
    name: "Kum Denizi Halk Plajı (Urla)",
    description: "İzmir Urla kıyısında sakin denizi ve düzenli yürüyüş yoluyla öne çıkan aile dostu halk plajı.",
    citySlug: "izmir",
    cityName: "İzmir",
    regionSlug: "ege",
  },
  {
    name: "Bitez Plajı",
    description: "Bodrum yarımadasında sığ denizi, kumlu sahili ve mandalina bahçeleriyle bilinen koy.",
    citySlug: "bodrum",
    cityName: "Bodrum",
    regionSlug: "ege",
  },
  {
    name: "Gümbet Plajı",
    description: "Bodrum merkeze en yakın, su sporlarına elverişli uzun kumlu sahil şeridi.",
    citySlug: "bodrum",
    cityName: "Bodrum",
    regionSlug: "ege",
  },
  {
    name: "Yahşi (Ortakent) Plajı",
    description: "Bodrum'un en uzun sahillerinden birine sahip, berrak ve serin suyuyla bilinen koy.",
    citySlug: "bodrum",
    cityName: "Bodrum",
    regionSlug: "ege",
  },
  {
    name: "İçmeler Plajı",
    description: "Marmaris'in çam ormanlarıyla çevrili koyunda berrak ve dalgasız suyuyla öne çıkan plaj.",
    citySlug: "marmaris",
    cityName: "Marmaris",
    regionSlug: "ege",
  },
  {
    name: "Kleopatra (Sedir Adası) Plajı",
    description: "Gökova Körfezi'nde özel koruma altındaki organik kum taneleriyle bilinen tarihi ada plajı.",
    citySlug: "marmaris",
    cityName: "Marmaris",
    regionSlug: "ege",
  },
  {
    name: "Altınkum Plajı (Didim)",
    description: "Sığ ve uzun kumsalıyla çocuklu ailelerin yoğun ilgi gösterdiği Aydın kıyısı.",
    citySlug: "aydin",
    cityName: "Aydın",
    regionSlug: "ege",
  },
  {
    name: "Dilek Yarımadası Koyları",
    description: "Milli park sınırları içinde İçmeler, Aydınlık, Kavaklıburun ve Karasu koylarını kapsayan doğal sahiller.",
    citySlug: "aydin",
    cityName: "Aydın",
    regionSlug: "ege",
    href: "/bolgeler/ege/aydin/kusadasi",
    guideLabel: "Kuşadası Gezi Rehberi",
  },
  {
    name: "Kadınlar Denizi Plajı (Kuşadası)",
    description: "Kuşadası'nda ince kumlu yapısı ve merkezine yakınlığıyla bilinen uzun halk plajı.",
    citySlug: "aydin",
    cityName: "Aydın",
    regionSlug: "ege",
    href: "/bolgeler/ege/aydin/kusadasi",
    guideLabel: "Kuşadası Gezi Rehberi",
  },

  // Marmara
  {
    name: "Ayazma Plajı (Bozcaada)",
    description: "Bozcaada'nın güneyinde berrak turkuaz suyu ve ince kumuyla öne çıkan popüler ada plajı.",
    citySlug: "canakkale",
    cityName: "Çanakkale",
    regionSlug: "marmara",
    href: "/bolgeler/marmara/canakkale/bozcaada",
    guideLabel: "Bozcaada Gezi Rehberi",
  },
  {
    name: "Kadırga Koyu (Assos)",
    description: "Behramkale yakınlarında zeytin ağaçlarıyla çevrili uzun çakıl ve kum karışımlı temiz koy.",
    citySlug: "canakkale",
    cityName: "Çanakkale",
    regionSlug: "marmara",
  },
  {
    name: "Kilyos (Kumköy) Plajları",
    description: "İstanbul'un Karadeniz kıyısında geniş kumsalıyla yaz aylarında en çok tercih edilen yüzme alanı.",
    citySlug: "istanbul",
    cityName: "İstanbul",
    regionSlug: "marmara",
  },
  {
    name: "Şile Ayazma Plajı",
    description: "Şile merkezde ince kumlu yapısı ve uzun sahil şeridiyle bilinen Karadeniz plajı.",
    citySlug: "istanbul",
    cityName: "İstanbul",
    regionSlug: "marmara",
  },
  {
    name: "Kerpe ve Cebeci Plajları",
    description: "Kandıra kıyılarında kayalık koyları ve geniş kumlu aile plajlarıyla bilinen Karadeniz sahili.",
    citySlug: "kocaeli",
    cityName: "Kocaeli",
    regionSlug: "marmara",
  },

  // Karadeniz
  {
    name: "İnkumu Plajı",
    description: "Bartın merkeze yakın konumda yaklaşık 3 km uzanan ince kumlu Batı Karadeniz sahili.",
    citySlug: "amasra",
    cityName: "Amasra",
    regionSlug: "karadeniz",
  },
  {
    name: "Çakraz Plajı",
    description: "Amasra doğusunda sakin koyu, ince kumu ve yeşil yamaçlarıyla bilinen sahil köyü plajı.",
    citySlug: "amasra",
    cityName: "Amasra",
    regionSlug: "karadeniz",
  },
  {
    name: "Karakum Plajı",
    description: "Sinop yarımadasında volkanik koyu renkli kumu ve sakin suyuyla dikkat çeken plaj.",
    citySlug: "sinop",
    cityName: "Sinop",
    regionSlug: "karadeniz",
  },
  {
    name: "Kumkapı Plajı",
    description: "Sinop merkez yakınında düzenli halk plajı olarak hizmet veren berrak Karadeniz sahili.",
    citySlug: "sinop",
    cityName: "Sinop",
    regionSlug: "karadeniz",
  },
];

function normalizeBeachKey(citySlug: string, name: string): string {
  const base = name
    .toLocaleLowerCase("tr")
    .replace(/\(.*?\)/g, " ")
    .replace(/\b(plajı|plajları|plaj|sahili|sahil|koyu|koyları|halk|ve)\b/g, " ")
    .replace(/[^a-z0-9ğüşıöç\s]/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  return `${citySlug}::${base || name.toLocaleLowerCase("tr").trim()}`;
}

let cachedBeaches: BeachItem[] | undefined;

export function getAllBeaches(): BeachItem[] {
  if (cachedBeaches) return cachedBeaches;
  const seen = new Set<string>();
  const list: BeachItem[] = [];

  const add = (item: BeachItem) => {
    const key = normalizeBeachKey(item.citySlug, item.name);
    if (seen.has(key)) return;
    seen.add(key);
    list.push(item);
  };

  for (const city of allCities) {
    for (const a of city.attractions) {
      const isBeach = a.category === "beach" || /(plajı|koyu|lagünü|sahili)$/i.test(a.name.trim());
      if (!isBeach) continue;
      if (/oteli|pansiyon|restoran|restaurant|balıkçısı|pazar yeri/i.test(a.name)) continue;
      // Bozcaada bir ilçe/ada girişi — Ayazma Plajı zaten Bozcaada için ayrıca ekli.
      if (a.id === "canakkale-bozcaada") continue;
      add({
        name: a.name,
        description: a.description,
        citySlug: city.slug,
        cityName: city.name,
        regionSlug: city.regionSlug,
        href: `/bolgeler/${city.regionSlug}/${city.slug}`,
        guideLabel: `${city.name} Gezi Rehberi`,
      });
    }
  }

  for (const b of CURATED_BEACHES) {
    add({
      name: b.name,
      description: b.description,
      citySlug: b.citySlug,
      cityName: b.cityName,
      regionSlug: b.regionSlug,
      href: b.href ?? `/bolgeler/${b.regionSlug}/${b.citySlug}`,
      guideLabel: b.guideLabel ?? `${b.cityName} Gezi Rehberi`,
    });
  }

  cachedBeaches = list;
  return list;
}

export function getBeachesForCity(citySlug: string): BeachItem[] {
  return getAllBeaches().filter((b) => b.citySlug === citySlug);
}

export function getBeachesForRegion(regionSlug: string): BeachItem[] {
  return getAllBeaches().filter((b) => b.regionSlug === regionSlug);
}
