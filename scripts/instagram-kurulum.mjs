// @yoldefterim.tr Instagram kurulumu (2026-12-02): ilk 9 gönderi (1080x1350)
// ve öne çıkan hikâye kapakları (1080x1920). Çıktı: afisler/instagram/.
// Kullanım: node scripts/instagram-kurulum.mjs
// Görseller bu betikte çizilir (fotoğraf/logo yok). 9. gönderi, okul afişleri
// betiğinin ürettiği herkese açık Uludağ afişidir (scripts/afis-uret.mjs).
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const out = path.join(root, "afisler", "instagram");
fs.mkdirSync(out, { recursive: true });

const F = "Segoe UI, Arial, sans-serif";
const NAVY = "#0b2a5b", GOLD = "#ffd166", KIREMIT = "#b33a25", SAFRAN = "#e4a335", INK = "#1f2937";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function rng(seed) { let s = seed; return () => ((s = (s * 9301 + 49297) % 233280) / 233280); }
function dots(n, seed, h) {
  const r = rng(seed); let o = "";
  for (let i = 0; i < n; i++) o += `<circle cx="${Math.round(r() * 1080)}" cy="${Math.round(r() * h)}" r="${(r() * 2.6 + 0.8).toFixed(1)}" fill="#fff" opacity="${(r() * 0.5 + 0.3).toFixed(2)}"/>`;
  return o;
}
function wrap(text, max) {
  const lines = []; let cur = "";
  for (const w of text.split(" ")) { if ((cur + " " + w).trim().length > max && cur) { lines.push(cur); cur = w; } else cur = (cur + " " + w).trim(); }
  if (cur) lines.push(cur);
  return lines;
}

// Kış teması: lacivert gök, dağ silueti, kar
function winterBg(seed, h = 1350) {
  return `<defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#06164a"/><stop offset="0.6" stop-color="#1b4fb0"/><stop offset="1" stop-color="#5d9be6"/></linearGradient>
    <filter id="sh" x="-10%" y="-20%" width="120%" height="150%"><feDropShadow dx="0" dy="6" stdDeviation="7" flood-color="#021033" flood-opacity="0.5"/></filter>
  </defs>
  <rect width="1080" height="${h}" fill="url(#bg)"/>
  <path d="M0 ${h - 230} L180 ${h - 360} L330 ${h - 290} L520 ${h - 420} L700 ${h - 300} L880 ${h - 390} L1080 ${h - 280} L1080 ${h} L0 ${h}Z" fill="#7aa6dd" opacity="0.55"/>
  <path d="M0 ${h - 120} Q270 ${h - 190} 540 ${h - 140} T1080 ${h - 160} L1080 ${h} L0 ${h}Z" fill="#eaf3ff"/>
  ${dots(110, seed, h - 150)}`;
}
// Yol Defteri marka teması: kâğıt rengi, kiremit vurgu
function paperBg() {
  return `<rect width="1080" height="1350" fill="#fbf7f0"/>
  <rect x="0" y="0" width="1080" height="18" fill="${KIREMIT}"/>
  <path d="M60 1180 C 300 1100, 520 1260, 780 1160 S 1040 1120, 1060 1100" stroke="${SAFRAN}" stroke-width="6" stroke-dasharray="4 18" stroke-linecap="round" fill="none"/>`;
}
const header = (dark) =>
  `<text x="70" y="96" font-family="${F}" font-weight="900" font-size="30" letter-spacing="5" fill="${dark ? GOLD : KIREMIT}">YOL DEFTERİ</text>
   <text x="1010" y="96" text-anchor="end" font-family="${F}" font-weight="700" font-size="26" letter-spacing="2" fill="${dark ? "#cfe3ff" : "#6b7280"}">@yoldefterim.tr</text>`;
const footer = (dark) =>
  `<text x="540" y="1300" text-anchor="middle" font-family="${F}" font-weight="800" font-size="28" fill="${dark ? NAVY : KIREMIT}">yoldefterim.com.tr</text>`;
function title(lines, y, { size = 84, color = "#fff", stroke = NAVY } = {}) {
  return lines
    .map((l, i) => `<text x="540" y="${y + i * (size + 8)}" text-anchor="middle" font-family="${F}" font-weight="900" font-size="${size}" fill="${color}" ${stroke ? `stroke="${stroke}" stroke-width="6" paint-order="stroke"` : ""} filter="url(#sh)">${esc(l)}</text>`)
    .join("");
}
// Numaralı/işaretli liste kartı
function listCard(items, { y = 420, numbered = true, dark = true, size = 38, sub = 28 } = {}) {
  const rowH = items.some((i) => i[1]) ? 112 : 82;
  const h = items.length * rowH + 50;
  let o = `<rect x="70" y="${y}" width="940" height="${h}" rx="36" fill="${dark ? "#ffffff" : "#ffffff"}" opacity="0.95"/>`;
  items.forEach(([a, b], i) => {
    const cy = y + 40 + i * rowH;
    o += `<circle cx="130" cy="${cy + 26}" r="26" fill="${dark ? NAVY : KIREMIT}"/>`;
    o += numbered
      ? `<text x="130" y="${cy + 36}" text-anchor="middle" font-family="${F}" font-weight="900" font-size="28" fill="${dark ? GOLD : "#fff"}">${i + 1}</text>`
      : `<path d="M118 ${cy + 26} l8 9 l16 -18" stroke="${dark ? GOLD : "#fff"}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    o += `<text x="180" y="${cy + 38}" font-family="${F}" font-weight="800" font-size="${size}" fill="${dark ? NAVY : INK}">${esc(a)}</text>`;
    if (b) o += `<text x="180" y="${cy + 78}" font-family="${F}" font-weight="600" font-size="${sub}" fill="${dark ? "#33507f" : "#6b7280"}">${esc(b)}</text>`;
  });
  return { svg: o, bottom: y + h };
}
function pill(text, y, { bg = GOLD, color = NAVY, size = 36 } = {}) {
  const w = text.length * size * 0.62 + 70;
  return `<rect x="${540 - w / 2}" y="${y - size - 6}" width="${w}" height="${size + 34}" rx="${(size + 34) / 2}" fill="${bg}"/>
  <text x="540" y="${y + 6}" text-anchor="middle" font-family="${F}" font-weight="900" font-size="${size}" fill="${color}">${esc(text)}</text>`;
}

async function save(name, body, h = 1350) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="${h}" viewBox="0 0 1080 ${h}">${body}</svg>`;
  await sharp(Buffer.from(svg)).png().toFile(path.join(out, name));
}

// ---------------- 9 gönderi (paylaşım sırası 1 -> 9) ----------------
const posts = [];

// 1) Yol Defteri nedir (marka tanıtımı)
posts.push(["01-yol-defteri-nedir.png", () => {
  const l = listCard(
    [
      ["85 şehir ve tatil beldesi rehberi", "Gezilecek yerler, ne yenir, nerede kalınır"],
      ["Şehirler arası mesafe ve yakıt", "Süre, yol üstü duraklar, yakıt hesabı"],
      ["Günübirlik rotalar", "Şehrine 3 saat mesafedeki yerler"],
      ["İstanbul çıkışlı turlar", "Program, kalkış saatleri, WhatsApp'tan kayıt"],
    ],
    { y: 470, numbered: false, dark: false }
  );
  return `${paperBg()}${header(false)}
    <text x="540" y="250" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="92" fill="${INK}">Yol Defteri</text>
    <text x="540" y="330" text-anchor="middle" font-family="${F}" font-weight="700" font-size="38" fill="${KIREMIT}">Yola çıkmadan önce oku, yolda not düş.</text>
    <text x="540" y="410" text-anchor="middle" font-family="${F}" font-weight="600" font-size="30" fill="#6b7280">Bu hesapta seni neler bekliyor?</text>
    ${l.svg}
    <text x="540" y="${l.bottom + 110}" text-anchor="middle" font-family="${F}" font-weight="800" font-size="34" fill="${INK}">Takip et, yeni rotaları ve turları kaçırma</text>${footer(false)}`;
}]);

// 2) Uludağ'da yapılacak 5 şey
posts.push(["02-uludagda-yapilacak-5-sey.png", () => {
  const l = listCard(
    [
      ["Kayak ve snowboard", "Ekipman ve ders pistlerde kiralanabiliyor"],
      ["Kızak keyfi", "Kayak bilmeyenler için en eğlencelisi"],
      ["Teleferikle manzara", "Bursa'dan dağa uzanan teleferik hattı"],
      ["Macera parkı", "Turumuzda girişi dahil"],
      ["Kar yürüyüşü ve fotoğraf", "Çam ormanı ve zirve manzarası"],
    ],
    { y: 420 }
  );
  return `${winterBg(21)}${header(true)}${title(["ULUDAĞ'DA", "YAPILACAK 5 ŞEY"], 210, { size: 80 })}${l.svg}${footer(true)}`;
}]);

// 3) Uludağ'a ne giyilir
posts.push(["03-uludaga-ne-giyilir.png", () => {
  const l = listCard(
    [
      ["Su geçirmez mont ve pantolon"],
      ["Katmanlı giyim: termal içlik + polar"],
      ["Bere, eldiven, atkı"],
      ["Kaymayan, su geçirmez bot"],
      ["Güneş gözlüğü ve güneş kremi"],
      ["Yedek çorap"],
      ["Powerbank (soğukta şarj hızlı biter)"],
      ["Kimlik / öğrenci belgesi"],
    ],
    { y: 400, numbered: false, size: 36 }
  );
  return `${winterBg(33)}${header(true)}${title(["ULUDAĞ'A", "NE GİYİLİR?"], 200, { size: 84 })}${l.svg}
    <text x="540" y="${l.bottom + 60}" text-anchor="middle" font-family="${F}" font-weight="800" font-size="30" fill="#fff">Kaydet, çantanı hazırlarken lazım olacak</text>${footer(true)}`;
}]);

// 4) Bursa'nın tarihi köyleri (ekstra gece paketi)
posts.push(["04-bursa-tarihi-koyler.png", () => {
  const l = listCard(
    [
      ["Cumalıkızık", "Osmanlı köyü, UNESCO Dünya Mirası listesinde"],
      ["Trilye", "Mudanya'da taş evli, deniz kenarı köy"],
      ["Gölyazı", "Uluabat Gölü'nde yarımada köyü"],
      ["Uluabat Gölü", "Kuş cenneti, gün batımıyla ünlü"],
    ],
    { y: 470 }
  );
  return `${winterBg(44)}${header(true)}${title(["ULUDAĞ'DAN SONRA", "BİR GECE DAHA"], 200, { size: 72 })}
    ${pill("Ekstra gece: gece başı +3.999 TL", 400, { size: 34 })}${l.svg}
    <text x="540" y="${l.bottom + 60}" text-anchor="middle" font-family="${F}" font-weight="800" font-size="30" fill="#fff">Tur bitiminde kalışını uzat, Bursa'yı da gez</text>${footer(true)}`;
}]);

// 5) Konaklama seçenekleri
posts.push(["05-konaklama.png", () => {
  const l = listCard(
    [
      ["Anemon Gönülferah · 4.999 TL", "Kampanyalı"],
      ["Velmore Hotel · 5.499 TL"],
      ["Nefes Bungalov Evleri · 5.999 TL"],
      ["Holiday Inn City Centre · 6.499 TL"],
      ["Ramada by Wyndham Nilüfer · 6.999 TL"],
      ["Karinna Otel", "Alkollü her şey dahil · fiyat için sor"],
      ["Fahri Otel", "Alkolsüz her şey dahil · fiyat için sor"],
    ],
    { y: 360, numbered: false, size: 36, sub: 26 }
  );
  return `${winterBg(55)}${header(true)}${title(["OTELLER VE", "KİŞİ BAŞI FİYATLAR"], 190, { size: 72 })}${l.svg}${footer(true)}`;
}]);

// 6) Kalkış noktaları ve saatleri
posts.push(["06-kalkis-saatleri.png", () => {
  const stops = [
    ["04:00", "Beylikdüzü, Migros önü"], ["04:15", "Avcılar Metrobüs"], ["04:30", "İncirli, Dilek Pastanesi önü"],
    ["04:50", "Mecidiyeköy İETT durakları"], ["05:20", "Kadıköy Evlendirme Dairesi"], ["05:40", "Kartal Köprüsü (Ankara yönü)"],
    ["06:00", "Çayırova McDonald's"], ["06:15", "Gebze Center"], ["07:00", "Yalova Otogar Kavşağı"], ["08:00", "Bursa Otogar önü"],
  ];
  let rows = `<rect x="70" y="330" width="940" height="${stops.length * 76 + 40}" rx="36" fill="#fff" opacity="0.95"/>`;
  stops.forEach(([t, p], i) => {
    const y = 390 + i * 76;
    rows += `<rect x="100" y="${y - 40}" width="140" height="56" rx="16" fill="${NAVY}"/><text x="170" y="${y - 2}" text-anchor="middle" font-family="${F}" font-weight="900" font-size="32" fill="${GOLD}">${t}</text>`;
    rows += `<text x="270" y="${y - 2}" font-family="${F}" font-weight="800" font-size="34" fill="${NAVY}">${esc(p)}</text>`;
  });
  return `${winterBg(66)}${header(true)}${title(["KALKIŞ NOKTALARI", "VE SAATLERİ"], 180, { size: 70 })}${rows}${footer(true)}`;
}]);

// 7) Fiyata dahil olanlar
posts.push(["07-fiyata-dahil.png", () => {
  const items = [
    "Gidiş-dönüş ulaşım", "1 gece otel konaklaması", "Açık büfe kahvaltı", "Akşam yemeği", "Club etkinliği",
    "Macera parkı girişi", "Ateş başında müzik", "Araç içi kahvaltı + sürpriz hediye", "Rehber + seyahat sigortası", "Milli park girişi",
  ];
  const l = listCard(items.map((x) => [x]), { y: 340, numbered: false, size: 35 });
  return `${winterBg(77)}${header(true)}${title(["FİYATA", "DAHİL OLANLAR"], 170, { size: 76 })}${l.svg}
    <text x="540" y="${l.bottom + 42}" text-anchor="middle" font-family="${F}" font-weight="800" font-size="26" fill="${NAVY}">Dahil değil: ilk ve son gün öğle yemeği, kişisel harcamalar</text>${footer(true)}`;
}]);

// 8) Kampüs temsilcisi arıyoruz
posts.push(["08-kampus-temsilcisi.png", () => {
  const l = listCard(
    [
      ["Okulunda turu duyur", "Sana özel afiş, video ve WhatsApp bağlantısı veriyoruz"],
      ["Arkadaşların kayıt olsun", "Senin bağlantınla gelen her kayıt sana yazılır"],
      ["Kazan", "Detaylar için WhatsApp'tan ya da DM'den yaz"],
    ],
    { y: 520 }
  );
  return `${winterBg(88)}${header(true)}${title(["KAMPÜS", "TEMSİLCİSİ", "ARIYORUZ"], 200, { size: 92 })}${l.svg}
    <text x="540" y="${l.bottom + 70}" text-anchor="middle" font-family="${F}" font-weight="900" font-size="44" fill="#fff">WhatsApp: 0555 166 33 80</text>${footer(true)}`;
}]);

for (const [name, fn] of posts) await save(name, fn());

// 9) Duyuru: herkese açık Uludağ afişi
const duyuru = path.join(root, "afisler", "uludag-herkes.png");
if (fs.existsSync(duyuru)) fs.copyFileSync(duyuru, path.join(out, "09-uludag-turu-duyuru.png"));
else console.warn("Önce: node scripts/afis-uret.mjs herkes");

// ---------------- Öne çıkan hikâye kapakları (1080x1920) ----------------
const ICONS = {
  kar: `<path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"/><path d="M9 3.5l3 2.5 3-2.5M9 20.5l3-2.5 3 2.5M3.5 9l2.5 3-2.5 3M20.5 9l-2.5 3 2.5 3"/>`,
  otobus: `<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 18v3M16 18v3"/><circle cx="8" cy="14.5" r="1"/><circle cx="16" cy="14.5" r="1"/>`,
  otel: `<path d="M3 19V7M3 14h18v5M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="2"/>`,
  dahil: `<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.5 2.5 5.5-6"/>`,
  kayit: `<path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5"/>`,
  rehber: `<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M9 7h6"/>`,
};
const covers = [
  ["kapak-uludag.png", "kar", NAVY],
  ["kapak-kalkis.png", "otobus", NAVY],
  ["kapak-oteller.png", "otel", NAVY],
  ["kapak-dahil.png", "dahil", NAVY],
  ["kapak-kayit.png", "kayit", "#1f9d55"],
  ["kapak-rehber.png", "rehber", KIREMIT],
];
for (const [name, ic, color] of covers) {
  // Instagram kapakta yalnızca ortadaki daireyi gösterir; ikon tam ortada.
  await save(
    name,
    `<rect width="1080" height="1920" fill="${color}"/>
     <circle cx="540" cy="960" r="300" fill="#ffffff" opacity="0.12"/>
     <g transform="translate(540 960) scale(14) translate(-12 -12)" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICONS[ic]}</g>`,
    1920
  );
}
console.log(`Hazır: ${out}`);
