// Kapak görsellerinin fotoğrafçı ve lisans bilgisi (2026-12-10).
// Wikimedia Commons lisansları (CC BY, CC BY-SA...) yazar ve lisansın
// gösterilmesini ister; sayfa altındaki genel "Wikimedia Commons kaynaklıdır"
// notu bunun için yetmez. Bu betik cityImages.ts'deki her kaynak URL için
// Commons API'den yazar, lisans ve dosya sayfasını alır ve
// src/lib/data/coverCredits.json'a yazar (anahtar: kaynak URL).
// Çalıştırma: npx tsx scripts/fetch-cover-credits.ts
import fs from "fs";
import path from "path";
import { REGION_IMAGE_SOURCES, CITY_IMAGE_SOURCES } from "../src/lib/cityImages";

const OUT = path.join(process.cwd(), "src", "lib", "data", "coverCredits.json");
const UA = "YolDefteriImageCache/1.0 (static site build; contact via site)";

export interface CoverCredit {
  author: string;
  license: string;
  page: string;
}

// .../commons/thumb/a/ab/Ad.jpg/960px-Ad.jpg veya .../commons/a/ab/Ad.jpg -> "File:Ad.jpg"
function fileTitle(url: string): string | undefined {
  const m = url.match(/\/commons\/(?:thumb\/)?[0-9a-f]\/[0-9a-f]{2}\/([^/?]+)/);
  return m ? `File:${decodeURIComponent(m[1]).replace(/_/g, " ")}` : undefined;
}

const clean = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();

async function api(titles: string[]) {
  const u =
    "https://commons.wikimedia.org/w/api.php?" +
    new URLSearchParams({ action: "query", format: "json", titles: titles.join("|"), prop: "imageinfo", iiprop: "extmetadata|url", redirects: "1" });
  for (let k = 1; k <= 6; k++) {
    const r = await fetch(u, { headers: { "User-Agent": UA } });
    const t = await r.text();
    try {
      return JSON.parse(t);
    } catch {
      await new Promise((res) => setTimeout(res, 10000 * k));
    }
  }
  throw new Error("Commons API yanıt vermedi");
}

async function main() {
  const urls = [...new Set([...Object.values(REGION_IMAGE_SOURCES), ...Object.values(CITY_IMAGE_SOURCES)])];
  const byTitle = new Map<string, string[]>();
  for (const u of urls) {
    const t = fileTitle(u);
    if (!t) {
      console.log(`başlık çıkarılamadı: ${u}`);
      continue;
    }
    byTitle.set(t, [...(byTitle.get(t) ?? []), u]);
  }
  const titles = [...byTitle.keys()];
  const out: Record<string, CoverCredit> = {};
  for (let i = 0; i < titles.length; i += 40) {
    const j = await api(titles.slice(i, i + 40));
    // normalize/redirect eşlemesi: istenen başlık -> sonuç başlığı
    const alias = new Map<string, string>();
    for (const n of [...(j.query?.normalized ?? []), ...(j.query?.redirects ?? [])]) alias.set(n.to, n.from);
    for (const p of Object.values(j.query?.pages ?? {}) as { title: string; imageinfo?: { descriptionurl: string; extmetadata?: Record<string, { value: string }> }[] }[]) {
      const ii = p.imageinfo?.[0];
      let asked = p.title;
      while (alias.has(asked)) asked = alias.get(asked)!;
      const srcUrls = byTitle.get(asked) ?? byTitle.get(p.title);
      if (!ii || !srcUrls) {
        console.log(`bilgi yok: ${p.title}`);
        continue;
      }
      const m = ii.extmetadata ?? {};
      const credit = {
        author:
          clean(m.Artist?.value ?? "")
            .replace(/^No machine-readable author provided\. (.+?) assumed.*$/, "$1")
            .replace(/\s+Camera:.*$/, "")
            .slice(0, 60) || "Wikimedia Commons kullanıcısı",
        license: clean(m.LicenseShortName?.value ?? ""),
        page: ii.descriptionurl,
      };
      for (const u of srcUrls) out[u] = credit;
    }
    await new Promise((r) => setTimeout(r, 2000));
  }
  const missing = urls.filter((u) => !out[u]);
  fs.writeFileSync(OUT, JSON.stringify(Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b))), null, 1) + "\n");
  console.log(`${Object.keys(out).length}/${urls.length} kaynak için bilgi yazıldı.`);
  if (missing.length) console.log("eksik:\n" + missing.join("\n"));
}

main();
