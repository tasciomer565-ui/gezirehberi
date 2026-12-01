// Rota sayfası başlık deneyi değerlendirmesi (deney 2026-11-15'te başladı,
// karar tarihi 2026-12-08).
//
// Kullanım:
//   node scripts/ab-baslik-degerlendir.mjs "<GSC dışa aktarımındaki Sayfalar CSV'si>"
//
// GSC'de tarih aralığını 2026-11-17 ve sonrası seçin (site 12-16 Kasım
// arasında kapalıydı), Arama türü: Web. Dışa aktarılan zip'teki sayfa
// CSV'sini ("Sayfalar.csv") verin.
//
// Grup kuralı src/app/[locale]/mesafe/[pair]/page.tsx ile aynı:
// slug karakter kodları toplamı tek → B (rakamsız başlık), çift → A (rakamlı).
// TO sıralamaya çok bağlı olduğu için genel TO'nun yanında pozisyon
// dilimleri içinde de karşılaştırma yapılır; karar dilim içi farka göre
// verilmeli.
import fs from "node:fs";

const file = process.argv[2];
if (!file) {
  console.error("Kullanım: node scripts/ab-baslik-degerlendir.mjs <Sayfalar.csv>");
  process.exit(1);
}

const group = (slug) => {
  let sum = 0;
  for (const ch of slug) sum += ch.charCodeAt(0);
  return sum % 2 === 1 ? "B" : "A";
};

const num = (s) => Number(String(s).replace("%", "").replace(",", "."));
const rows = fs
  .readFileSync(file, "utf8")
  .replace(/^﻿/, "")
  .split(/\r?\n/)
  .slice(1)
  .filter(Boolean)
  .map((line) => {
    const [url, clicks, impr, , pos] = line.split(",");
    return { url, clicks: num(clicks), impr: num(impr), pos: num(pos) };
  })
  .map((r) => ({ ...r, slug: (r.url.match(/\/tr\/mesafe\/([^/?#]+)$/) || [])[1] }))
  .filter((r) => r.slug && r.slug !== "sehir");

const agg = (list) => {
  const clicks = list.reduce((s, r) => s + r.clicks, 0);
  const impr = list.reduce((s, r) => s + r.impr, 0);
  const pos = impr ? list.reduce((s, r) => s + r.pos * r.impr, 0) / impr : 0;
  return { pages: list.length, clicks, impr, ctr: impr ? clicks / impr : 0, pos };
};

// İki oran z testi (sayfa içi kümelenmeyi yok sayar; kaba bir işaret).
const zTest = (a, b) => {
  const p = (a.clicks + b.clicks) / (a.impr + b.impr);
  const se = Math.sqrt(p * (1 - p) * (1 / a.impr + 1 / b.impr));
  return se ? (b.ctr - a.ctr) / se : 0;
};

const pct = (x) => (x * 100).toFixed(3) + "%";
const line = (name, s) =>
  `${name.padEnd(10)} ${String(s.pages).padStart(5)} sayfa  ${String(s.clicks).padStart(6)} tık  ${String(s.impr).padStart(9)} gösterim  TO ${pct(s.ctr).padStart(8)}  poz ${s.pos.toFixed(2)}`;

const A = rows.filter((r) => group(r.slug) === "A");
const B = rows.filter((r) => group(r.slug) === "B");
const a = agg(A), b = agg(B);

console.log(`Rota sayfası: ${rows.length} (dosyada sadece ilk 1000 sayfa olabilir)\n`);
console.log(line("A rakamlı", a));
console.log(line("B rakamsız", b));
const z = zTest(a, b);
console.log(`\nGenel fark (B - A): ${pct(b.ctr - a.ctr)}  göreli ${a.ctr ? (((b.ctr / a.ctr) - 1) * 100).toFixed(1) : "-"}%  z=${z.toFixed(2)}`);

console.log("\nPozisyon dilimlerinde:");
const buckets = [[0, 3], [3, 5], [5, 8], [8, 12], [12, 100]];
let wDiff = 0, wImpr = 0;
for (const [lo, hi] of buckets) {
  const ba = agg(A.filter((r) => r.pos >= lo && r.pos < hi));
  const bb = agg(B.filter((r) => r.pos >= lo && r.pos < hi));
  if (!ba.impr || !bb.impr) continue;
  const w = ba.impr + bb.impr;
  wDiff += (bb.ctr - ba.ctr) * w;
  wImpr += w;
  console.log(
    `  poz ${String(lo).padStart(2)}-${String(hi).padEnd(3)} A ${pct(ba.ctr).padStart(8)} (${ba.impr})   B ${pct(bb.ctr).padStart(8)} (${bb.impr})   z=${zTest(ba, bb).toFixed(2)}`
  );
}
const adj = wImpr ? wDiff / wImpr : 0;
console.log(`\nPozisyona göre düzeltilmiş fark (B - A): ${pct(adj)}`);

// Taban: 15 Kasım dışa aktarımı (deney öncesi 3 ay): A %0,091, B %0,094.
console.log("Deney öncesi taban: A %0,091, B %0,094 (B zaten +%0,003 öndeydi)");
const verdict =
  Math.abs(z) < 2
    ? "Fark istatistiksel olarak belirsiz (|z| < 2). Mevcut başlıklardan TO'su yüksek olanı seçmek yerine deneyi 1-2 hafta uzatmayı düşünün."
    : adj > 0.00003
      ? "B (rakamsız başlık) önde: tüm rota sayfalarına B başlığını uygulayın."
      : adj < -0.00003
        ? "A (rakamlı başlık) önde: tüm rota sayfalarına A başlığını uygulayın."
        : "Pozisyon düzeltmesinden sonra fark yok denecek kadar küçük.";
console.log(`\nSonuç: ${verdict}`);
