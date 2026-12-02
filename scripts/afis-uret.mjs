// Okul afişleri: her İstanbul üniversitesi için Instagram boyutunda (1080x1350)
// Uludağ turu afişi üretir (2026-12-02, tasarım v2: çizim kış sahnesi).
//
// Kullanım:  node scripts/afis-uret.mjs            -> afisler/*.png (tümü)
//            node scripts/afis-uret.mjs itu boun   -> yalnızca bu okullar
//
// QR kod doğrudan WhatsApp'ı açar; mesajın sonunda okul adı (parantez içinde) hazır
// gelir, böylece hangi okuldan kayıt geldiği görünür. Okul logosu
// kullanılmaz (marka hakkı), yalnızca okul adı yazılır. Görsellerin tamamı
// bu betikte çizilir (fotoğraf yok, lisans sorunu yok).
// Veri: src/lib/data/universities.ts ve src/lib/data/tours.ts (TOUR_OPERATOR).
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import QRCode from "qrcode";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");

// --- Veri (TS dosyalarından basit ayrıştırma) ---
const uniSrc = read("src/lib/data/universities.ts");
const unis = [...uniSrc.matchAll(/\{\s*ref:\s*"([^"]+)",\s*name:\s*"([^"]+)"([^}]*)\}/g)].map((m) => ({
  ref: m[1],
  name: m[2],
  departure: (m[3].match(/departure:\s*"([^"]+)"/) || [])[1],
}));
const toursSrc = read("src/lib/data/tours.ts");
const pick = (key) => (toursSrc.match(new RegExp(`${key}:\\s*"([^"]*)"`)) || [])[1] || "";
const OP = { organizer: pick("organizer"), name: pick("name"), tursabNo: pick("tursabNo"), whatsapp: pick("whatsapp") };
if (!/^90\d{10}$/.test(OP.whatsapp)) throw new Error("tours.ts içinde WhatsApp numarası yok");
const phone = `0${OP.whatsapp.slice(2, 5)} ${OP.whatsapp.slice(5, 8)} ${OP.whatsapp.slice(8, 10)} ${OP.whatsapp.slice(10)}`;

const TOUR = {
  code: "ULU",
  dates: [
    { d: "19-20 ARALIK · 4.999 TL'DEN", p: "1 GECE 2 GÜN", small: true },
    { d: "TUR SONRASI · GECE BAŞI +3.999 TL", p: "+ EKSTRA GECE", small: true },
  ],
  hotels: "Anemon 4.999 · Velmore 5.499 · Nefes 5.999 · Holiday Inn 6.499 · Ramada 6.999 TL",
  allStops: "Beylikdüzü 04:00 · Avcılar · İncirli · Mecidiyeköy · Kadıköy · Kartal · Gebze",
};

const F = "Segoe UI, Arial, sans-serif";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const upper = (s) => s.toLocaleUpperCase("tr-TR");

function wrap(text, max) {
  const lines = [];
  let cur = "";
  for (const w of text.split(" ")) {
    if ((cur + " " + w).trim().length > max && cur) {
      lines.push(cur);
      cur = w;
    } else cur = (cur + " " + w).trim();
  }
  if (cur) lines.push(cur);
  return lines;
}

function rng(seed) {
  let s = seed;
  return () => ((s = (s * 9301 + 49297) % 233280) / 233280);
}

// Altı kollu kar tanesi
function flake(x, y, r, op) {
  let arms = "";
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i;
    const ex = x + Math.cos(a) * r;
    const ey = y + Math.sin(a) * r;
    const bx = x + Math.cos(a) * r * 0.55;
    const by = y + Math.sin(a) * r * 0.55;
    const b1 = a + 0.6;
    const b2 = a - 0.6;
    arms += `M${x} ${y}L${ex.toFixed(1)} ${ey.toFixed(1)}M${bx.toFixed(1)} ${by.toFixed(1)}L${(bx + Math.cos(b1) * r * 0.3).toFixed(1)} ${(by + Math.sin(b1) * r * 0.3).toFixed(1)}M${bx.toFixed(1)} ${by.toFixed(1)}L${(bx + Math.cos(b2) * r * 0.3).toFixed(1)} ${(by + Math.sin(b2) * r * 0.3).toFixed(1)}`;
  }
  return `<path d="${arms}" stroke="#fff" stroke-width="${Math.max(1.5, r / 8).toFixed(1)}" stroke-linecap="round" fill="none" opacity="${op}"/>`;
}

function sky(seed) {
  const r = rng(seed);
  let out = "";
  for (let i = 0; i < 120; i++) {
    out += `<circle cx="${Math.round(r() * 1080)}" cy="${Math.round(r() * 1000)}" r="${(r() * 2.6 + 0.8).toFixed(1)}" fill="#fff" opacity="${(r() * 0.5 + 0.3).toFixed(2)}"/>`;
  }
  const spots = [
    [70, 140, 26], [1010, 120, 22], [960, 330, 18], [110, 420, 16], [1000, 560, 24], [60, 640, 14], [880, 210, 12], [200, 250, 11],
  ];
  for (const [x, y, s] of spots) out += flake(x, y, s, 0.75);
  return out;
}

// Karlı çam ağacı (x: gövde ortası, y: taban, h: yükseklik)
function pine(x, y, h) {
  const w = h * 0.55;
  const tiers = 4;
  let out = `<rect x="${x - h * 0.03}" y="${y - h * 0.08}" width="${h * 0.06}" height="${h * 0.1}" fill="#3b2a1e"/>`;
  for (let i = 0; i < tiers; i++) {
    const ty = y - h * 0.08 - i * h * 0.2;
    const tw = w * (1 - i * 0.2);
    const top = ty - h * 0.34;
    out += `<polygon points="${x - tw / 2},${ty} ${x},${top} ${x + tw / 2},${ty}" fill="${i % 2 ? "#14532d" : "#166534"}"/>`;
    out += `<path d="M${x - tw / 2} ${ty} Q${x - tw / 4} ${ty - h * 0.06} ${x} ${ty - h * 0.03} Q${x + tw / 4} ${ty - h * 0.07} ${x + tw / 2} ${ty} Q${x} ${ty + h * 0.02} ${x - tw / 2} ${ty}Z" fill="#f1f7ff"/>`;
  }
  out += `<polygon points="${x - w * 0.09},${y - h * 0.86} ${x},${y - h} ${x + w * 0.09},${y - h * 0.86}" fill="#f1f7ff"/>`;
  return out;
}

// Fırça darbesi görünümlü etiket (çerçeve x,y,w,h; dönüş derecesi)
function brush(x, y, w, h, rot, fill) {
  const j = [6, -4, 8, -6, 5, -3, 7];
  const top = j.map((d, i) => `${(x + (w / (j.length - 1)) * i).toFixed(0)},${y + d}`).join(" ");
  const bot = j
    .slice()
    .reverse()
    .map((d, i) => `${(x + w - (w / (j.length - 1)) * i).toFixed(0)},${y + h - d}`)
    .join(" ");
  return `<polygon points="${x - 18},${y + h * 0.35} ${top} ${x + w + 22},${y + h * 0.55} ${bot}" fill="${fill}" transform="rotate(${rot} ${x + w / 2} ${y + h / 2})"/>`;
}

// Basit çizgi ikonlar (24x24 tabanlı, ölçeklenir)
const ICONS = {
  bus: `<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 18v3M16 18v3"/><circle cx="8" cy="14.5" r="1"/><circle cx="16" cy="14.5" r="1"/>`,
  bed: `<path d="M3 19V7M3 14h18v5M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="2"/>`,
  food: `<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 2-2 6 0 8v10"/>`,
  music: `<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>`,
  mountain: `<path d="M2 20l7-12 4 6 3-4 6 10z"/><path d="M7.5 10.5l1.5 1.5 1.5-1.5"/>`,
  shield: `<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>`,
};
function icon(name, x, y, size, color) {
  const s = size / 24;
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${color}" stroke-width="${(2 / s) * s * 1.1}" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</g>`;
}

async function poster(uni) {
  const ref = uni?.ref;
  // Kısa mesaj = seyrek QR, basılı afişte kolay okunur.
  // Okul afişinde sonuna okul adı, genel öğrenci afişinde "(Üniversite
  // öğrencisiyim)", herkese açık afişte hiçbir şey eklenmez.
  const tag = uni?.public ? "" : uni ? ` (${uni.name})` : " (Üniversite öğrencisiyim)";
  const msg = `Merhaba, Uludağ turu hakkında bilgi almak istiyorum.${tag}`;
  const wa = `https://wa.me/${OP.whatsapp}?text=${encodeURIComponent(msg)}`;
  const qr = (await QRCode.toString(wa, { type: "svg", margin: 1, errorCorrectionLevel: "M", color: { dark: "#0b2a5b", light: "#ffffff" } }))
    .replace(/<\?xml[^>]*>/, "")
    .replace("<svg ", '<svg x="78" y="1072" width="196" height="196" ');

  // uni.public: okul/öğrenci vurgusu olmayan, herkese açık afiş.
  const pub = !!uni?.public;
  const nameLines = pub ? ["KAR · EĞLENCE · DOĞA"] : uni ? wrap(upper(uni.name), 24).slice(0, 3) : ["İSTANBUL'DAKİ TÜM", "ÜNİVERSİTELİLER"];
  const nameSize = nameLines.length >= 3 ? 40 : 46;
  const lineH = nameSize + 8;
  const pillH = nameLines.length * lineH + 34;
  const pillY = 98;
  const nameSvg = nameLines
    .map(
      (l, i) =>
        `<text x="540" y="${pillY + 22 + nameSize * 0.82 + i * lineH}" text-anchor="middle" font-family="${F}" font-weight="900" font-size="${nameSize}" fill="#ffffff">${esc(l)}</text>`
    )
    .join("");
  const titleTop = pillY + pillH; // isim kutusunun altı

  const features = [
    ["bus", "Gidiş-dönüş", "ulaşım"],
    ["bed", "Otel", "konaklaması"],
    ["food", "Kahvaltı +", "akşam yemeği"],
    ["music", "Club", "etkinliği"],
    ["mountain", "Macera", "parkı"],
    ["shield", "Rehber +", "sigorta"],
  ];
  const featSvg = features
    .map(([ic, a, b], i) => {
      const cx = 115 + i * 170;
      return (
        `<circle cx="${cx}" cy="852" r="40" fill="#0b2a5b"/>` +
        icon(ic, cx - 21, 831, 42, "#ffd166") +
        `<text x="${cx}" y="922" text-anchor="middle" font-family="${F}" font-weight="800" font-size="23" fill="#0b2a5b">${esc(a)}</text>` +
        `<text x="${cx}" y="950" text-anchor="middle" font-family="${F}" font-weight="600" font-size="21" fill="#26446f">${esc(b)}</text>`
      );
    })
    .join("");

  const dateSvg = TOUR.dates
    .map(({ d, p, small }, i) => {
      const x = i ? 560 : 70;
      const y = titleTop + 330;
      const rot = i ? 3 : -3;
      return (
        brush(x, y, 450, 118, rot, i ? "#ffffff" : "#0b2a5b") +
        `<g transform="rotate(${rot} ${x + 225} ${y + 59})">` +
        `<text x="${x + 225}" y="${y + 54}" text-anchor="middle" font-family="${F}" font-weight="900" font-size="44" fill="${i ? "#0b2a5b" : "#ffffff"}">${esc(p)}</text>` +
        `<text x="${x + 225}" y="${y + 96}" text-anchor="middle" font-family="${F}" font-weight="800" font-size="${small ? 22 : 30}" letter-spacing="${small ? 0 : 2}" fill="${i ? "#1f5fb8" : "#ffd166"}">${esc(d)}</text>` +
        `</g>`
      );
    })
    .join("");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#06164a"/><stop offset="0.38" stop-color="#1b4fb0"/><stop offset="0.62" stop-color="#5d9be6"/><stop offset="0.74" stop-color="#ffc78a"/><stop offset="0.8" stop-color="#ffe3bf"/>
    </linearGradient>
    <radialGradient id="sun" cx="0.72" cy="0.6" r="0.35">
      <stop offset="0" stop-color="#fff3d6" stop-opacity="0.95"/><stop offset="1" stop-color="#fff3d6" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ice" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff"/><stop offset="0.55" stop-color="#e3f1ff"/><stop offset="1" stop-color="#9fd0ff"/>
    </linearGradient>
    <linearGradient id="snowg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dcebff"/>
    </linearGradient>
    <filter id="sh" x="-10%" y="-20%" width="120%" height="150%"><feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#021033" flood-opacity="0.55"/></filter>
    <filter id="soft" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="6" stdDeviation="10" flood-color="#0b2a5b" flood-opacity="0.25"/></filter>
  </defs>

  <rect width="1080" height="1350" fill="url(#bg)"/>
  <rect width="1080" height="1350" fill="url(#sun)"/>
  ${sky(ref ? ref.length * 97 + ref.charCodeAt(0) : 7)}

  <!-- dağ katmanları -->
  <path d="M0 860 L120 700 L210 760 L330 600 L430 700 L560 560 L700 720 L800 640 L930 760 L1080 650 L1080 1000 L0 1000Z" fill="#7aa6dd"/>
  <path d="M330 600 L372 652 L350 648 L330 670 L310 650 L292 652Z M560 560 L606 612 L584 606 L560 630 L538 608 L516 612Z M800 640 L836 680 L818 676 L800 694 L782 678 L766 680Z M120 700 L150 738 L134 734 L120 748 L106 736 L94 734Z" fill="#ffffff" opacity="0.95"/>
  <path d="M0 900 L180 790 L330 860 L520 760 L700 870 L880 780 L1080 880 L1080 1000 L0 1000Z" fill="#a9c8ee"/>
  <!-- teleferik -->
  <path d="M-10 230 Q540 330 1090 170" stroke="#0b2a5b" stroke-width="3" fill="none" opacity="0.6"/>
  <g transform="translate(24 268)">
    <line x1="18" y1="-30" x2="18" y2="0" stroke="#0b2a5b" stroke-width="3"/>
    <rect x="0" y="0" width="36" height="34" rx="7" fill="#0b2a5b"/><rect x="5" y="6" width="26" height="12" rx="3" fill="#9fd0ff"/>
  </g>
  <!-- ön kar ve ağaçlar -->
  <path d="M0 960 Q270 900 540 950 T1080 930 L1080 1350 L0 1350Z" fill="url(#snowg)"/>
  ${pine(70, 1000, 300)}${pine(165, 990, 200)}${pine(1010, 1000, 320)}${pine(915, 985, 210)}${pine(860, 975, 130)}

  <text x="60" y="66" font-family="${F}" font-weight="900" font-size="26" letter-spacing="4" fill="#ffd166">YOL DEFTERİ</text>
  <text x="1020" y="66" text-anchor="end" font-family="${F}" font-weight="800" font-size="24" letter-spacing="4" fill="#cfe3ff">İSTANBUL ÇIKIŞLI</text>

  <rect x="${540 - 470}" y="${pillY}" width="940" height="${pillH}" rx="${Math.min(40, pillH / 2)}" fill="#0b2a5b" opacity="0.72"/>
  ${nameSvg}
  <text x="540" y="${titleTop + 52}" text-anchor="middle" font-family="${F}" font-weight="900" font-size="34" letter-spacing="8" fill="#ffd166">${pub ? "HERKES DAVETLİ" : "ÖĞRENCİLERİ İÇİN"}</text>
  <text x="540" y="${titleTop + 208}" text-anchor="middle" font-family="${F}" font-weight="900" font-size="178" letter-spacing="-2" fill="url(#ice)" stroke="#0b2a5b" stroke-width="6" paint-order="stroke" filter="url(#sh)">ULUDAĞ</text>
  <text x="540" y="${titleTop + 300}" text-anchor="middle" font-family="${F}" font-style="italic" font-weight="900" font-size="96" fill="#ffffff" stroke="#0b2a5b" stroke-width="5" paint-order="stroke" transform="rotate(-4 540 ${titleTop + 270})">TURU</text>

  ${dateSvg}

  <rect x="40" y="800" width="1000" height="170" rx="30" fill="#ffffff" opacity="0.9" filter="url(#soft)"/>
  ${featSvg}

  <text x="540" y="1010" text-anchor="middle" font-family="${F}" font-weight="800" font-size="24" fill="#b8321f">${esc(
    uni?.departure ? `Okuluna en yakın kalkış: ${uni.departure}` : `Kalkış: ${TOUR.allStops}`
  )}</text>
  <text x="540" y="1040" text-anchor="middle" font-family="${F}" font-weight="600" font-size="21" fill="#26446f">${esc(`Konaklama: ${TOUR.hotels}`)}</text>

  <rect x="40" y="1056" width="1000" height="228" rx="32" fill="#0b2a5b" filter="url(#soft)"/>
  <rect x="70" y="1064" width="212" height="212" rx="18" fill="#ffffff"/>
  ${qr}
  <circle cx="345" cy="1132" r="30" fill="#25d366"/>
  <path d="M333 1121c1-3 3-4 5-2l4 5c1 2 0 3-1 4l-2 2c1 3 4 6 7 7l2-2c1-1 2-2 4-1l5 4c2 2 1 4-2 5-6 3-22-11-22-22z" fill="#ffffff"/>
  <text x="392" y="1120" font-family="${F}" font-weight="900" font-size="26" letter-spacing="3" fill="#7ee2a8">KAYIT İÇİN WHATSAPP</text>
  <text x="392" y="1158" font-family="${F}" font-weight="600" font-size="22" fill="#cfe3ff">QR'ı okut, mesajın hazır gelsin</text>
  <text x="320" y="1234" font-family="${F}" font-weight="900" font-size="78" fill="#ffffff">${esc(phone)}</text>
  <text x="322" y="1268" font-family="${F}" font-weight="700" font-size="22" fill="#ffd166">yoldefterim.com.tr/tr/turlar</text>

  <text x="540" y="1322" text-anchor="middle" font-family="${F}" font-weight="600" font-size="18" fill="#0b2a5b">${esc(
    `Organizasyon: ${OP.organizer} · Seyahat acentası: ${OP.name}, TÜRSAB belge no ${OP.tursabNo}`
  )}</text>
</svg>`;

  const outDir = path.join(root, "afisler");
  fs.mkdirSync(outDir, { recursive: true });
  const file = path.join(outDir, `uludag-${ref ?? "genel"}.png`);
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  fs.writeFileSync(file, png);

  // Instagram hikâyesi sürümü (1080x1920, 9:16): gönderi afişi ortada,
  // üstte gece göğü, altta kar. Instagram arayüzü üst ve alt ~250 px'i
  // kapattığı için afiş 285-1635 arasına oturur; alttaki boşluk bağlantı
  // çıkartması için kullanılabilir.
  const storyBg = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920">
    <defs><linearGradient id="t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#030b26"/><stop offset="1" stop-color="#06164a"/></linearGradient>
    <linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcebff"/><stop offset="1" stop-color="#c9dcf5"/></linearGradient></defs>
    <rect width="1080" height="300" fill="url(#t)"/>${(() => {
      const r = rng(11);
      let o = "";
      for (let i = 0; i < 45; i++) o += `<circle cx="${Math.round(r() * 1080)}" cy="${Math.round(r() * 285)}" r="${(r() * 2.4 + 0.8).toFixed(1)}" fill="#fff" opacity="${(r() * 0.5 + 0.3).toFixed(2)}"/>`;
      return o + flake(120, 150, 22, 0.7) + flake(960, 110, 18, 0.7);
    })()}
    <rect y="1620" width="1080" height="300" fill="url(#b)"/>
    <text x="540" y="1716" text-anchor="middle" font-family="${F}" font-weight="900" font-size="38" fill="#0b2a5b">Kayıt için bağlantıya dokun</text>
    <text x="540" y="1770" text-anchor="middle" font-family="${F}" font-weight="700" font-size="30" fill="#1f5fb8">ya da WhatsApp: ${esc(phone)}</text>
  </svg>`;
  const storyDir = path.join(outDir, "hikaye");
  fs.mkdirSync(storyDir, { recursive: true });
  await sharp(Buffer.from(storyBg))
    .composite([{ input: png, top: 285, left: 0 }])
    .png()
    .toFile(path.join(storyDir, `uludag-${ref ?? "genel"}-hikaye.png`));
  return file;
}

const only = process.argv.slice(2);
const list = only.length ? unis.filter((u) => only.includes(u.ref)) : unis;
const files = [];
if (!only.length || only.includes("herkes")) files.push(await poster({ ref: "herkes", public: true }));
if (!only.length) files.push(await poster(null));
for (const u of list) files.push(await poster(u));
// Okul listesi: afiş, video, site bağlantısı ve hikâye çıkartması için WhatsApp
// bağlantısı (mesajın sonunda okul adı yazar).
const waLink = (tag) => `https://wa.me/${OP.whatsapp}?text=${encodeURIComponent(`Merhaba, Uludağ turu hakkında bilgi almak istiyorum.${tag}`)}`;
fs.writeFileSync(
  path.join(root, "afisler", "okul-kodlari.csv"),
  "﻿Hedef;Afiş;Video;Site bağlantısı;WhatsApp bağlantısı (hikâye çıkartması)\n" +
    [
      `Herkese açık;uludag-herkes.png;video/hikaye-uludag-herkes.mp4;https://www.yoldefterim.com.tr/tr/turlar/istanbul-cikisli-uludag-turu;${waLink("")}`,
      `Tüm üniversiteliler;uludag-genel.png;video/hikaye-uludag-genel.mp4;https://www.yoldefterim.com.tr/tr/turlar/universite-ogrencileri;${waLink(" (Üniversite öğrencisiyim)")}`,
      ...unis.map(
        (u) =>
          `${u.name};uludag-${u.ref}.png;video/hikaye-uludag-${u.ref}.mp4;https://www.yoldefterim.com.tr/tr/turlar/universite-ogrencileri?ref=${u.ref};${waLink(` (${u.name})`)}`
      ),
    ].join("\n") +
    "\n"
);
console.log(`${files.length} afiş üretildi -> ${path.join(root, "afisler")}`);
