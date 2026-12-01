// Okul afişleri: her İstanbul üniversitesi için Instagram boyutunda (1080x1350)
// Uludağ turu afişi üretir (2026-12-02).
//
// Kullanım:  node scripts/afis-uret.mjs            -> afisler/*.png (tümü)
//            node scripts/afis-uret.mjs itu boun   -> yalnızca bu okullar
//
// QR kod doğrudan WhatsApp'ı açar; mesajda okul kodu ([YD-ULU-itu]) hazır
// gelir, böylece hangi okuldan kayıt geldiği görünür. Okul logosu
// kullanılmaz (marka hakkı), yalnızca okul adı yazılır.
// Veri: src/lib/data/universities.ts ve src/lib/data/tours.ts (TOUR_OPERATOR).
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import QRCode from "qrcode";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");

// --- Veri (TS dosyalarından basit ayrıştırma) ---
const uniSrc = read("src/lib/data/universities.ts");
const unis = [...uniSrc.matchAll(/\{\s*ref:\s*"([^"]+)",\s*name:\s*"([^"]+)"[^}]*?(?:departure:\s*"([^"]+)")?[^}]*\}/g)].map((m) => ({
  ref: m[1],
  name: m[2],
  departure: m[3],
}));
const toursSrc = read("src/lib/data/tours.ts");
const pick = (key) => (toursSrc.match(new RegExp(`${key}:\\s*"([^"]*)"`)) || [])[1] || "";
const OP = { organizer: pick("organizer"), name: pick("name"), tursabNo: pick("tursabNo"), whatsapp: pick("whatsapp") };
if (!/^90\d{10}$/.test(OP.whatsapp)) throw new Error("tours.ts içinde WhatsApp numarası yok");
const phone = `0${OP.whatsapp.slice(2, 5)} ${OP.whatsapp.slice(5, 8)} ${OP.whatsapp.slice(8, 10)} ${OP.whatsapp.slice(10)}`;

const TOUR = {
  code: "ULU",
  name: "İstanbul Çıkışlı Uludağ Turu",
  dates: [
    ["18-20 ARALIK", "2 GECE 3 GÜN"],
    ["19-20 ARALIK", "1 GECE 2 GÜN"],
  ],
  extra: "2 gecelik pakette Cumalıkızık, Trilye, Gölyazı ve Ulubat Gölü dahil",
  included: ["Gidiş-dönüş ulaşım", "Otel konaklaması", "Kahvaltı ve akşam yemeği", "Club etkinliği", "Macera parkı girişi", "Rehber ve seyahat sigortası"],
};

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

// Tekrarlanabilir kar taneleri
function snow(n, seed) {
  let s = seed;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  let out = "";
  for (let i = 0; i < n; i++) {
    const x = Math.round(rnd() * 1080);
    const y = Math.round(rnd() * 1350);
    const r = (rnd() * 3.2 + 1).toFixed(1);
    out += `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${(rnd() * 0.5 + 0.35).toFixed(2)}"/>`;
  }
  return out;
}

async function poster(uni) {
  const ref = uni?.ref;
  // Kısa mesaj = seyrek QR, basılı afişte kolay okunur.
  const msg = `Merhaba, Uludağ turu hakkında bilgi almak istiyorum. [YD-${TOUR.code}${ref ? `-${ref}` : ""}]`;
  const wa = `https://wa.me/${OP.whatsapp}?text=${encodeURIComponent(msg)}`;
  const qr = (await QRCode.toString(wa, { type: "svg", margin: 1, errorCorrectionLevel: "M", color: { dark: "#0b2a5b", light: "#ffffff" } }))
    .replace(/<\?xml[^>]*>/, "")
    .replace("<svg ", '<svg x="70" y="1046" width="230" height="230" ');

  const F = "Segoe UI, Arial, sans-serif";
  const nameLines = uni ? wrap(upper(uni.name), 22).slice(0, 3) : ["İSTANBUL'DAKİ", "ÜNİVERSİTELİLER"];
  const nameSize = nameLines.length >= 3 ? 52 : 60;
  const nameY0 = 170;
  const nameSvg = nameLines
    .map((l, i) => `<text x="540" y="${nameY0 + i * (nameSize + 10)}" text-anchor="middle" font-family="${F}" font-weight="800" font-size="${nameSize}" fill="#ffffff">${esc(l)}</text>`)
    .join("");
  const afterName = nameY0 + (nameLines.length - 1) * (nameSize + 10);

  const dateRows = TOUR.dates
    .map(
      ([d, p], i) =>
        `<text x="120" y="${598 + i * 62}" font-family="${F}" font-weight="900" font-size="40" fill="#0b2a5b">${esc(d)}</text>` +
        `<text x="960" y="${598 + i * 62}" text-anchor="end" font-family="${F}" font-weight="700" font-size="34" fill="#1f5fb8">${esc(p)}</text>`
    )
    .join("");
  const inc = TOUR.included
    .map((t, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = col ? 560 : 110;
      const y = 800 + row * 52;
      return `<circle cx="${x + 14}" cy="${y - 11}" r="15" fill="#ffd166"/><path d="M${x + 7} ${y - 11} l5 6 l10 -12" stroke="#0b2a5b" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="${x + 42}" y="${y}" font-family="${F}" font-weight="700" font-size="30" fill="#ffffff">${esc(t)}</text>`;
    })
    .join("");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#071d44"/><stop offset="0.55" stop-color="#1650a8"/><stop offset="1" stop-color="#6fb2f2"/>
    </linearGradient>
    <filter id="sh" x="-10%" y="-10%" width="120%" height="140%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#000" flood-opacity="0.35"/></filter>
  </defs>
  <rect width="1080" height="1350" fill="url(#bg)"/>
  <polygon points="0,1010 180,820 300,900 470,700 640,880 780,760 1080,990 1080,1350 0,1350" fill="#dcecff" opacity="0.25"/>
  ${snow(140, ref ? ref.length * 97 + ref.charCodeAt(0) : 7)}

  <text x="60" y="78" font-family="${F}" font-weight="800" font-size="28" letter-spacing="3" fill="#ffd166">YOL DEFTERİ</text>
  <text x="1020" y="78" text-anchor="end" font-family="${F}" font-weight="700" font-size="26" letter-spacing="3" fill="#cfe3ff">İSTANBUL ÇIKIŞLI</text>

  ${nameSvg}
  <text x="540" y="${afterName + 62}" text-anchor="middle" font-family="${F}" font-weight="800" font-size="36" letter-spacing="6" fill="#ffd166">ÖĞRENCİLERİ İÇİN</text>
  <text x="540" y="${afterName + 200}" text-anchor="middle" font-family="${F}" font-weight="900" font-size="132" fill="#ffffff" filter="url(#sh)">ULUDAĞ TURU</text>

  <rect x="80" y="540" width="920" height="186" rx="28" fill="#ffffff" opacity="0.95"/>
  ${dateRows}
  <text x="120" y="708" font-family="${F}" font-weight="600" font-size="24" fill="#33507f">${esc(TOUR.extra)}</text>

  ${inc}

  <rect x="40" y="1016" width="1000" height="290" rx="32" fill="#06183a" opacity="0.88"/>
  <rect x="60" y="1036" width="250" height="250" rx="18" fill="#ffffff"/>
  ${qr}
  <text x="350" y="1100" font-family="${F}" font-weight="800" font-size="30" letter-spacing="2" fill="#7ee2a8">KAYIT İÇİN WHATSAPP</text>
  <text x="350" y="1176" font-family="${F}" font-weight="900" font-size="68" fill="#ffffff">${esc(phone)}</text>
  <text x="350" y="1226" font-family="${F}" font-weight="600" font-size="26" fill="#cfe3ff">QR'ı okut, mesajın hazır gelsin</text>
  <text x="350" y="1266" font-family="${F}" font-weight="700" font-size="26" fill="#ffd166">yoldefterim.com.tr/tr/turlar</text>

  <text x="540" y="1334" text-anchor="middle" font-family="${F}" font-weight="600" font-size="18" fill="#0b2a5b">${esc(
    `Organizasyon: ${OP.organizer} · Seyahat acentası: ${OP.name}, TÜRSAB belge no ${OP.tursabNo}`
  )}</text>
</svg>`;

  const outDir = path.join(root, "afisler");
  fs.mkdirSync(outDir, { recursive: true });
  const file = path.join(outDir, `uludag-${ref ?? "genel"}.png`);
  await sharp(Buffer.from(svg)).png().toFile(file);
  return file;
}

const only = process.argv.slice(2);
const list = only.length ? unis.filter((u) => only.includes(u.ref)) : unis;
const files = [];
if (!only.length) files.push(await poster(null));
for (const u of list) files.push(await poster(u));
// WhatsApp'a gelen [YD-ULU-kod] etiketinin hangi okul olduğunu gösteren liste.
fs.writeFileSync(
  path.join(root, "afisler", "okul-kodlari.csv"),
  "﻿Kod;Okul;Afiş;Site bağlantısı\n" +
    unis.map((u) => `YD-ULU-${u.ref};${u.name};uludag-${u.ref}.png;https://www.yoldefterim.com.tr/tr/turlar/universite-ogrencileri?ref=${u.ref}`).join("\n") +
    "\n"
);
console.log(`${files.length} afiş üretildi -> ${path.join(root, "afisler")}`);
