// Şehir/ilçe/bölge kapak görsellerini Wikimedia'dan bir kez indirip
// public/img/kapak/ altına 480, 720 ve 960px WebP olarak kaydeder (2026-12-08).
// Neden: kapak görseli her sayfanın LCP öğesi; Wikimedia'dan gelen 960px JPEG
// ~390 KB, ayrı alan adı bağlantısı da ek gecikme. Kendi alan adımızdan, küçük
// WebP sunmak LCP'yi kısaltır.
//
// Çalıştırma: npx tsx scripts/fetch-city-images.ts
// Var olan dosyalar atlanır; yeni şehir eklenince yeniden çalıştırmak yeterli.
// Eşleme src/lib/data/localCoverImages.json'a yazılır (kaynak URL -> yerel taban yol).

import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { CITY_IMAGE_SOURCES, REGION_IMAGE_SOURCES } from "../src/lib/cityImages";

const OUT_DIR = path.join(process.cwd(), "public", "img", "kapak");
const MAP_FILE = path.join(process.cwd(), "src", "lib", "data", "localCoverImages.json");
const WIDTHS = [480, 720, 960] as const;
const UA = "YolDefteriImageCache/1.0 (static site build; contact via site)";

function slugifyKey(key: string) {
  return key.toLowerCase().replace(/[^a-z0-9-]/g, "-");
}

async function download(url: string): Promise<Buffer> {
  for (let attempt = 1; attempt <= 6; attempt++) {
    const res = await fetch(url, { headers: { "User-Agent": UA } });
    if (res.ok) return Buffer.from(await res.arrayBuffer());
    if (res.status === 429 || res.status >= 500) {
      await new Promise((r) => setTimeout(r, 10000 * attempt));
      continue;
    }
    throw new Error(`${res.status} ${url}`);
  }
  throw new Error(`tekrar denemeler bitti: ${url}`);
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const map: Record<string, string> = fs.existsSync(MAP_FILE) ? JSON.parse(fs.readFileSync(MAP_FILE, "utf8")) : {};

  const entries: [string, string][] = [
    ...Object.entries(REGION_IMAGE_SOURCES).map(([k, v]) => [`bolge-${k}`, v] as [string, string]),
    ...Object.entries(CITY_IMAGE_SOURCES),
  ];

  let made = 0;
  let skipped = 0;
  const failed: string[] = [];
  for (const [key, url] of entries) {
    if (map[url] && WIDTHS.every((w) => fs.existsSync(path.join(process.cwd(), "public", `${map[url]}-${w}.webp`)))) {
      skipped++;
      continue;
    }
    // Kaynak değişince eski dosyanın üzerine yazılmaz: /img/kapak/* 30 gün
    // önbelleklendiği için aynı ad eski görseli gösterirdi. Ad başka bir URL'de
    // kullanılıyorsa -v2, -v3... eklenir.
    const used = new Set(Object.entries(map).filter(([u]) => u !== url).map(([, b]) => b));
    let base = `/img/kapak/${slugifyKey(key)}`;
    for (let v = 2; used.has(base); v++) base = `/img/kapak/${slugifyKey(key)}-v${v}`;
    try {
      const buf = await download(url);
      for (const w of WIDTHS) {
        await sharp(buf)
          .rotate()
          .resize({ width: w, withoutEnlargement: true })
          .webp({ quality: w === 960 ? 70 : 66, effort: 5 })
          .toFile(path.join(process.cwd(), "public", `${base}-${w}.webp`));
      }
      map[url] = base;
      made++;
      console.log(`ok  ${key}`);
      await new Promise((r) => setTimeout(r, 3000));
    } catch (e) {
      failed.push(`${key}: ${(e as Error).message}`);
      console.log(`HATA ${key}: ${(e as Error).message}`);
    }
  }

  // Artık kaynaklarda olmayan URL'ler haritadan çıkar; dosyaları elle silinir.
  const live = new Set(entries.map(([, u]) => u));
  for (const u of Object.keys(map)) {
    if (!live.has(u)) {
      console.log(`eski (silinebilir): ${map[u]}-{480,720,960}.webp`);
      delete map[u];
    }
  }
  const sorted = Object.fromEntries(Object.entries(map).sort(([a], [b]) => a.localeCompare(b)));
  fs.writeFileSync(MAP_FILE, JSON.stringify(sorted, null, 1) + "\n");
  console.log(`\nyeni: ${made}, atlanan: ${skipped}, hata: ${failed.length}`);
  if (failed.length) console.log(failed.join("\n"));
}

main();
