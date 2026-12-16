import { BRAND_NAME, TITLE_SUFFIX, clampDescription, stripParenthetical } from "./metaText";

export { BRAND_NAME, TITLE_SUFFIX, stripParenthetical };

function cleanPlaceNames(names: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of names) {
    const clean = stripParenthetical(raw);
    if (!clean) continue;
    const key = clean.toLocaleLowerCase("tr-TR");
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(clean);
  }
  return out;
}

const DEFAULT_MAX_TITLE_TOTAL = 65;

/**
 * Marka eki (" | Yol Defterim", 15 karakter) dahil 55–65 karakter aralığında
 * kalan en uygun başlık adayını seçer. Hiçbiri sığmazsa en kısa adayı döner.
 */
export function pickTitle(candidates: string[], maxTotal = DEFAULT_MAX_TITLE_TOTAL): string {
  const maxInner = maxTotal - TITLE_SUFFIX.length;
  for (const c of candidates) {
    if (c.length <= maxInner) return c;
  }
  const last = candidates[candidates.length - 1] ?? "";
  return last.length <= maxInner + 5 ? last : clampDescription(last, maxInner).replace(/…$/, "");
}

/**
 * 140–155 karakter hedef aralığına en yakın, cümle/kelime kesmeyen meta
 * description seçer.
 */
export function pickDescription(candidates: string[], min = 135, max = 155): string {
  for (const c of candidates) {
    const t = c.trim();
    if (t.length >= min && t.length <= max) return t;
  }
  const withinMax = candidates
    .map((c) => c.trim())
    .filter((t) => t.length <= max)
    .sort((a, b) => b.length - a.length);
  if (withinMax.length > 0) return withinMax[0];
  return clampDescription(candidates[0] ?? "", max);
}

export function buildHomeSeo(distanceCount: number) {
  return {
    titleAbsolute: `${BRAND_NAME}: Türkiye Gezi Rehberi, Mesafe ve Rota Planı`,
    description: pickDescription([
      `Türkiye gezi rehberi, 85 şehir, ${distanceCount}+ şehirler arası mesafe hesaplama, en güzel plajlar ve araçla rota planlama. 2026 seyahat rehberi Yol Defterim'de.`,
      "Türkiye gezi rehberi, 85 şehir, şehirler arası mesafe hesaplama, en güzel plajlar ve araçla rota planlama. 2026 güncel seyahat rehberi Yol Defterim'de.",
    ]),
  };
}

export function buildCityDistanceTableSeo(
  cityName: string,
  rowCount: number,
  nearestName: string,
  nearestKm: number
) {
  const title = pickTitle(
    [
      `${cityName} İllere Mesafe Tablosu (2026): Km ve Kaç Saat?`,
      `${cityName} İllere Mesafe Tablosu (2026): Km ve Saat`,
      `${cityName} İllere Mesafe Tablosu (2026): Kaç Km?`,
      `${cityName} İllere Mesafe Tablosu (2026)`,
    ],
    66
  );

  const cleanNearest = stripParenthetical(nearestName);
  const description = pickDescription([
    `${cityName} çıkışlı ${rowCount} ile karayolu mesafeleri, araçla kaç saat sürer, tahmini yakıt maliyeti ve en hızlı güzergah (en yakın: ${cleanNearest} ${nearestKm} km).`,
    `${cityName} çıkışlı tüm illere karayolu mesafeleri, araçla kaç saat sürer, tahmini yakıt maliyeti, mola noktaları ve en hızlı güzergah rehberi.`,
    `${cityName} çıkışlı tüm illere karayolu mesafeleri, araçla kaç saat sürer, tahmini yakıt maliyeti ve en hızlı güzergah rehberi.`,
  ]);

  return { title, description };
}

export function buildDistancePairSeo(opts: {
  cityA: string;
  cityB: string;
  roundedKm: number;
  durationShort: string;
  durationLong: string;
  liters: number;
  stopNames?: string;
}) {
  const { cityA, cityB, roundedKm, durationShort, durationLong, liters, stopNames } = opts;
  const pair = `${cityA} - ${cityB}`;
  const title = pickTitle(
    [
      `${pair} Arası Kaç Km, Kaç Saat? (${roundedKm} km)`,
      `${pair} Kaç Km, Kaç Saat? (${roundedKm} km)`,
      `${pair} Kaç Km? (${roundedKm} km, ${durationShort})`,
      `${pair} Mesafe: ${roundedKm} Km`,
    ],
    66
  );

  const cleanStops = stopNames ? stripParenthetical(stopNames) : undefined;
  const description = pickDescription([
    ...(cleanStops
      ? [
          `${pair} arası karayoluyla ${roundedKm} km, araçla ~${durationLong}. Tahmini ~${liters} L yakıt maliyeti, ${cleanStops} güzergahı ve mola durakları.`,
        ]
      : []),
    `${pair} arası karayoluyla ${roundedKm} km, araçla ~${durationLong} sürer. Tahmini ~${liters} L yakıt maliyeti, mola durakları ve en hızlı güzergah rehberi.`,
    `${pair} arası karayoluyla ${roundedKm} km, araçla ~${durationLong}. Tahmini ~${liters} L yakıt maliyeti ve en hızlı yol tarifi rehberi.`,
  ]);

  return { title, description };
}

export function buildDistanceHubSeo(totalRoutes: number) {
  return {
    title: pickTitle(["Şehirler Arası Mesafe Tablosu (2026): Km ve Saat"]),
    description: pickDescription([
      `Türkiye'de ${totalRoutes} şehir çifti için karayolu mesafeleri, araçla kaç saat sürer, tahmini yakıt maliyeti, mola noktaları ve en hızlı güzergah rehberi.`,
      `Türkiye'de ${totalRoutes} şehir çifti için karayolu mesafeleri, araçla kaç saat sürer, tahmini yakıt maliyeti ve en hızlı güzergah rehberi tek tabloda.`,
    ]),
  };
}

export function buildRegionSeo(opts: {
  regionName: string;
  cityCount: number;
  topPlaces: string[];
  hasBeaches: boolean;
}) {
  const { regionName, cityCount, topPlaces, hasBeaches } = opts;
  const title = pickTitle(
    hasBeaches
      ? [
          `${regionName} Gezi Rehberi (2026): Yerler, Plajlar ve Rota`,
          `${regionName} Gezi Rehberi (2026): Gezilecek Yerler, Plaj`,
          `${regionName} Gezi Rehberi (2026): Gezilecek Yerler`,
          `${regionName} Bölgesi Gezi Rehberi (2026)`,
        ]
      : [
          `${regionName} Gezi Rehberi (2026): Gezilecek Yerler ve Rota`,
          `${regionName} Gezi Rehberi (2026): Gezilecek Yerler`,
          `${regionName} Bölgesi Gezi Rehberi (2026)`,
        ],
    66
  );

  const places2 = cleanPlaceNames(topPlaces).slice(0, 2).join(", ");
  const description = pickDescription(
    hasBeaches
      ? [
          ...(places2
            ? [
                `${regionName} Bölgesi gezilecek yerler (${places2}), en güzel plajlar, ulaşım rehberi ve 2026 güncel gezi tavsiyeleri: ${cityCount} şehir tek rehberde.`,
              ]
            : []),
          `${regionName} Bölgesi gezilecek yerler, en güzel plajlar, ulaşım rehberi ve 2026 güncel gezi tavsiyeleri: ${cityCount} şehir ve öne çıkan gezi rotaları.`,
          `${regionName} Bölgesi gezilecek yerler, en güzel plajlar, ulaşım rehberi ve 2026 güncel gezi tavsiyeleri.`,
        ]
      : [
          ...(places2
            ? [
                `${regionName} Bölgesi gezilecek yerler (${places2}), yöresel lezzetler, ulaşım rehberi ve 2026 güncel gezi tavsiyeleri: ${cityCount} şehir tek rehberde.`,
              ]
            : []),
          `${regionName} Bölgesi gezilecek yerler, yöresel lezzetler, ulaşım rehberi ve 2026 güncel gezi tavsiyeleri: ${cityCount} şehir ve öne çıkan rotalar.`,
          `${regionName} Bölgesi gezilecek yerler, ulaşım rehberi ve 2026 güncel gezi tavsiyeleri.`,
        ]
  );

  return { title, description };
}

export function buildCitySeo(opts: {
  cityName: string;
  attractionCount: number;
  topPlaces: string[];
  beachCount: number;
}) {
  const { cityName, attractionCount, topPlaces, beachCount } = opts;
  const hasBeaches = beachCount > 0;

  const title = pickTitle(
    hasBeaches
      ? [
          `${cityName} Gezi Rehberi (2026): Yerler, Plajlar ve Rota`,
          `${cityName} Gezi Rehberi (2026): Gezilecek Yerler, Plaj`,
          `${cityName} Gezi Rehberi (2026): Gezilecek Yerler`,
          `${cityName} Gezi Rehberi (2026)`,
        ]
      : [
          `${cityName} Gezi Rehberi (2026): Gezilecek Yerler ve Rota`,
          `${cityName} Gezi Rehberi (2026): Gezilecek Yerler`,
          `${cityName} Gezi Rehberi (2026): Rota ve Duraklar`,
          `${cityName} Gezi Rehberi (2026)`,
        ],
    66
  );

  const cleanedPlaces = cleanPlaceNames(topPlaces);
  const p2 = cleanedPlaces.slice(0, 2).join(", ");
  const p1 = cleanedPlaces[0] ?? "";
  const description = pickDescription(
    hasBeaches
      ? [
          ...(p2
            ? [
                `${cityName} gezilecek yerler (${p2}), en güzel plajlar, ulaşım rehberi ve 2026 güncel gezi tavsiyeleri: ${attractionCount} durakla eksiksiz rota.`,
              ]
            : []),
          ...(p1
            ? [
                `${cityName} gezilecek yerler (${p1}), en güzel plajlar, ne yenir, ulaşım rehberi ve 2026 güncel gezi tavsiyeleri tek rehberde.`,
              ]
            : []),
          `${cityName} gezilecek yerler, en güzel plajlar, ulaşım rehberi, konaklama ve 2026 güncel gezi tavsiyeleri: ${attractionCount} duraklı rota.`,
        ]
      : [
          ...(p2
            ? [
                `${cityName} gezilecek yerler (${p2}), yöresel lezzetler, ulaşım rehberi ve 2026 güncel gezi tavsiyeleri: ${attractionCount} durakla eksiksiz rota.`,
              ]
            : []),
          ...(p1
            ? [
                `${cityName} gezilecek yerler (${p1}), ne yenir, ulaşım rehberi ve 2026 güncel gezi tavsiyeleri: ${attractionCount} durak ve şehir içi rota.`,
              ]
            : []),
          `${cityName} gezilecek yerler, yöresel lezzetler, ulaşım rehberi, konaklama ve 2026 güncel gezi tavsiyeleri: ${attractionCount} duraklı rota.`,
        ]
  );

  return { title, description };
}

export function buildDistrictSeo(opts: {
  districtName: string;
  cityName: string;
  distKm?: number;
  durationText?: string;
}) {
  const { districtName, cityName, distKm, durationText } = opts;
  const title = pickTitle(
    [
      `${districtName} Gezi Rehberi (2026): Gezilecek Yerler ve Rota`,
      `${districtName} Gezi Rehberi (2026): Gezilecek Yerler`,
      `${districtName} (${cityName}) Gezi Rehberi (2026)`,
      `${districtName} Gezi Rehberi (2026)`,
    ],
    66
  );

  const cleanDistrict = stripParenthetical(districtName);
  const cleanCity = stripParenthetical(cityName);
  const description = pickDescription([
    ...(distKm && durationText
      ? [
          `${cleanDistrict} (${cleanCity}) gezilecek yerler, plajlar ve lezzetler: ${cleanCity} merkezinden ${distKm} km (${durationText}) ulaşım ve 2026 gezi tavsiyeleri.`,
        ]
      : []),
    `${cleanDistrict} (${cleanCity}) gezilecek yerler, ne yenir, ulaşım rehberi, konaklama seçenekleri ve 2026 güncel gezi tavsiyeleri tek sayfada.`,
    `${cleanDistrict} gezilecek yerler, ulaşım rehberi ve 2026 güncel gezi tavsiyeleri.`,
  ]);

  return { title, description };
}

export function buildBeachesSeo(totalBeaches: number) {
  return {
    title: pickTitle(["Türkiye'nin En Güzel Plajları ve Koyları (2026)"]),
    description: pickDescription([
      `Türkiye'nin en güzel ${totalBeaches} plajı ve koyu: Ege, Akdeniz, Marmara ve Karadeniz'de giriş bilgileri, sahil özellikleri ve bölgeye göre rehber.`,
      "Türkiye'nin en güzel plajları, koyları, giriş bilgileri, sahil özellikleri ve bölgeye göre filtreleme rehberi 2026 güncel listesiyle burada.",
    ]),
  };
}

export function buildDayTripsSeo(opts: {
  cityName: string;
  toCity: string;
  stopCount: number;
  nearestName?: string;
  nearestKm?: number;
  nearestDuration?: string;
}) {
  const { cityName, toCity, stopCount, nearestName, nearestKm, nearestDuration } = opts;
  const title = pickTitle(
    [
      `${toCity} Yakın ${stopCount} Günübirlik Tur ve Rota (2026)`,
      `${toCity} Yakın Günübirlik Turlar ve Rotalar (2026)`,
      `${toCity} Yakın ${stopCount} Günübirlik Rota (2026)`,
      `${toCity} Yakın Günübirlik Rotalar (2026)`,
    ],
    66
  );

  const cleanNearest = nearestName ? stripParenthetical(nearestName) : undefined;
  const description = pickDescription([
    ...(cleanNearest && nearestKm && nearestDuration
      ? [
          `Hafta sonu ve aile gezileri için ${cityName} çıkışlı ${stopCount} günübirlik tur rotası: en yakın ${cleanNearest} (${nearestKm} km, ${nearestDuration}) ve duraklar.`,
        ]
      : []),
    `Hafta sonu gezginleri ve aileler için ${cityName} çıkışlı ${stopCount} günübirlik tur ve rota önerisi: araçla 3 saate kadar mesafeler ve öne çıkan duraklar.`,
  ]);

  return { title, description };
}

export function buildGuideSeo(opts: { title: string; seoTitle?: string; summary: string }) {
  const title = pickTitle([opts.seoTitle ?? opts.title, opts.title], 66);
  const description = pickDescription([
    opts.summary,
    `${opts.summary} Güzergah durakları, sürüş süresi ve 2026 gezi notları.`,
  ]);
  return { title, description };
}
