// Yer ve şehir fotoğrafları (2026-12-03). Kartlarda başka yerlerin stok
// fotoğrafları gösteriliyordu; bu betik her yer için yalnızca KENDİ fotoğrafını
// bulur. Kaynak: Türkçe Vikipedi'deki maddesinin ana görseli (Wikimedia
// Commons, özgür lisans). Bir fotoğraf ancak şu koşulların hepsi tutarsa alınır:
//   1. Madde adı yerin adıyla eşleşir (birebir ya da biri diğerini kapsar)
//   2. Maddenin koordinatı bizim kayıttaki konuma yakındır (tarihi yer 1,5 km,
//      etkinlik 3 km, doğa/plaj 10 km, şehir 25 km)
//   3. Görsel fotoğraftır (svg/png harita, logo, bayrak, konum haritası değil)
// Tutmayan yerde fotoğraf yoktur; kartta kategori simgesi kalır.
// Çıktı: src/lib/data/placeImages.json (yer id'si / şehir slug'ı -> görsel)
//   npx tsx scripts/find-place-images.ts
import { writeFile, readFile } from "fs/promises";
import path from "path";
import { allCities } from "../src/lib/data/cities";

const API = "https://tr.wikipedia.org/w/api.php";
const UA = "yoldefteri-image-match/1.0 (https://www.yoldefterim.com.tr)";
const OUT = path.join(process.cwd(), "src/lib/data/placeImages.json");
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

type Pt = { lat: number; lng: number };
type Img = { src: string; file: string; page: string; author: string; license: string; licenseUrl?: string };

function km(a: Pt, b: Pt) {
  const R = 6371, dLat = ((b.lat - a.lat) * Math.PI) / 180, dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
const norm = (s: string) =>
  s.toLocaleLowerCase("tr-TR").replace(/\(.*?\)/g, "").replace(/[^a-zçğıöşü0-9 ]/g, " ").replace(/\s+/g, " ").trim();
function nameMatch(title: string, name: string) {
  const t = norm(title), n = norm(name);
  if (!t || !n) return false;
  if (t === n) return true;
  const [short, long] = t.length < n.length ? [t, n] : [n, t];
  return long.includes(short) && short.length >= long.length * 0.6 && short.split(" ").length >= 2;
}
const BAD_FILE = /(\.svg|\.png|\.gif|\.tiff?|map|harita|locator|location|konum|flag|bayrak|logo|seal|coat_of_arms|arma|amblem|emblem|plan|diagram|signature|imza)/i;

async function api(params: Record<string, string>) {
  const u = new URL(API);
  for (const [k, v] of Object.entries({ format: "json", formatversion: "2", ...params })) u.searchParams.set(k, v);
  for (let i = 0; i < 5; i++) {
    const r = await fetch(u, { headers: { "User-Agent": UA } });
    if (r.status === 429 || r.status >= 500) { await sleep(5000 * (i + 1)); continue; }
    return r.json() as Promise<WikiJson>;
  }
  throw new Error("API erişilemedi");
}

// Wikipedia/Wikidata API yanıtları derin ve serbest biçimli; tek seferlik bakım
// betiğinde her alanı modellemek yerine bilinçli olarak gevşek tipli.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type WikiJson = any;

type Page = { title: string; coord?: Pt; image?: string; qid?: string };
// Türkçe maddelerin çoğunda koordinat yok; Wikidata'daki (P625) kullanılır.
const wdCache = new Map<string, Pt | null>();
async function fillCoords(ps: Page[]) {
  const need = [...new Set(ps.filter((p) => !p.coord && p.qid && !wdCache.has(p.qid)).map((p) => p.qid!))];
  for (let i = 0; i < need.length; i += 50) {
    const u = new URL("https://www.wikidata.org/w/api.php");
    for (const [k, v] of Object.entries({ action: "wbgetentities", ids: need.slice(i, i + 50).join("|"), props: "claims", format: "json" })) u.searchParams.set(k, v);
    const r = await fetch(u, { headers: { "User-Agent": UA } });
    const j = (await r.json()) as WikiJson;
    for (const id of need.slice(i, i + 50)) {
      const v = j.entities?.[id]?.claims?.P625?.[0]?.mainsnak?.datavalue?.value;
      wdCache.set(id, v ? { lat: v.latitude, lng: v.longitude } : null);
    }
    await sleep(300);
  }
  for (const p of ps) if (!p.coord && p.qid) p.coord = wdCache.get(p.qid) ?? undefined;
}
// Hiç koordinat yoksa: maddenin giriş paragrafında şehir adı geçmeli.
async function introMentions(title: string, city: string) {
  const j = await api({ action: "query", titles: title, prop: "extracts", exintro: "1", explaintext: "1", redirects: "1" });
  const ex: string = j.query?.pages?.[0]?.extract ?? "";
  await sleep(250);
  return norm(ex).includes(norm(city));
}
async function pages(titles: string[]): Promise<Map<string, Page>> {
  const out = new Map<string, Page>();
  for (let i = 0; i < titles.length; i += 50) {
    const j = await api({ action: "query", titles: titles.slice(i, i + 50).join("|"), redirects: "1", prop: "coordinates|pageimages|pageprops", ppprop: "wikibase_item", piprop: "name", pilicense: "free" });
    const alias = new Map<string, string>();
    for (const r of [...(j.query?.normalized ?? []), ...(j.query?.redirects ?? [])]) alias.set(r.from, r.to);
    const byTitle = new Map<string, Page>();
    for (const p of j.query?.pages ?? []) {
      if (p.missing) continue;
      const c = p.coordinates?.[0];
      byTitle.set(p.title, { title: p.title, coord: c ? { lat: c.lat, lng: c.lon } : undefined, image: p.pageimage, qid: p.pageprops?.wikibase_item });
    }
    for (const t of titles.slice(i, i + 50)) {
      let k = t; for (let n = 0; n < 3 && alias.has(k); n++) k = alias.get(k)!;
      const p = byTitle.get(k); if (p) out.set(t, p);
    }
    await sleep(300);
  }
  await fillCoords([...out.values()]);
  return out;
}

// Kabul: görsel fotoğraf, ad eşleşiyor ve konum tutuyor. Koordinat hiç yoksa
// yalnızca ad birebir aynıysa ve giriş paragrafında şehir adı geçiyorsa.
async function ok(p: Page | undefined, name: string, city: string, at: Pt, maxKm: number, checkName = true) {
  if (!p || !p.image || BAD_FILE.test(p.image)) return false;
  if (checkName && !nameMatch(p.title, name)) return false;
  if (p.coord) return km(p.coord, at) <= maxKm;
  if (norm(p.title) !== norm(name)) return false;
  return introMentions(p.title, city);
}

// Gözle kontrolde elenenler (2026-12-03): harita/uydu görüntüsü, tabela,
// temsili çizim ya da yerin kendisini göstermeyen fotoğraf.
const REJECT = new Set(["giresun-kumbet-yaylasi", "giresun-bektas-yaylasi", "gumushane-santa-harabeleri", "burdur-salda-golu", "burdur-burdur-golu", "bodrum-halikarnas-mozole", "edirne-uzunkopru", "eskisehir-luletasi-muzesi", "kars-cildir-golu"]);

const radius = (cat: string) => (cat === "nature" || cat === "beach" ? 10 : cat === "activity" ? 3 : 1.5);

async function main() {
  const targets: { id: string; name: string; city: string; at: Pt; maxKm: number; isCity?: boolean }[] = [];
  for (const c of allCities) {
    targets.push({ id: c.slug, name: c.name, city: c.name, at: c.location, maxKm: 25, isCity: true });
    for (const a of c.attractions) targets.push({ id: a.id, name: a.name, city: c.name, at: a.location, maxKm: radius(a.category) });
  }
  // 1) Birebir madde adı: "Ad" ve "Ad (Şehir)"
  const exact = await pages([...new Set(targets.flatMap((t) => [t.name, `${t.name} (${t.city})`, ...(t.isCity ? [`${t.name} (il)`] : [])]))]);
  const found = new Map<string, { page: Page; how: string }>();
  for (const t of targets) {
    for (const title of [t.name, `${t.name} (${t.city})`]) {
      const p = exact.get(title);
      if (await ok(p, t.name, t.city, t.at, t.maxKm, !t.isCity)) { found.set(t.id, { page: p!, how: p!.coord ? "ad+konum" : "ad+metin" }); break; }
    }
  }
  console.log(`birebir: ${found.size}/${targets.length}`);
  // 2) Arama (yalnızca yerler; şehirde birebir madde zorunlu)
  let k = 0;
  for (const t of targets) {
    if (found.has(t.id) || t.isCity) continue;
    const s = await api({ action: "query", list: "search", srsearch: `${t.name} ${t.city}`, srlimit: "5", srnamespace: "0" });
    const titles: string[] = (s.query?.search ?? []).map((r: { title: string }) => r.title).filter((x: string) => nameMatch(x, t.name));
    if (titles.length) {
      const ps = await pages(titles);
      for (const ti of titles) { const p = ps.get(ti); if (await ok(p, t.name, t.city, t.at, t.maxKm)) { found.set(t.id, { page: p!, how: p!.coord ? "arama+konum" : "arama+metin" }); break; } }
    }
    if (++k % 50 === 0) console.log(`arama ${k}, bulunan ${found.size}`);
    await sleep(400);
  }
  // 3) Dosya bilgisi: 960 px küçük boy, yazar, lisans
  const files = [...new Set([...found.values()].map((f) => f.page.image!))];
  const info = new Map<string, Img>();
  for (let i = 0; i < files.length; i += 50) {
    const j = await api({ action: "query", titles: files.slice(i, i + 50).map((f) => `Dosya:${f}`).join("|"), prop: "imageinfo", iiprop: "url|extmetadata|size", iiurlwidth: "960" });
    for (const p of j.query?.pages ?? []) {
      const ii = p.imageinfo?.[0]; if (!ii) continue;
      const m = ii.extmetadata ?? {};
      const strip = (h?: string) => (h ?? "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
      const file = p.title.replace(/^(Dosya|File):/, "").replace(/ /g, "_");
      if (ii.width < 400 || ii.height < 250) continue; // çok küçük
      info.set(file, {
        src: (ii.thumburl || ii.url).split("?")[0],
        file,
        page: ii.descriptionurl,
        author: strip(m.Artist?.value).slice(0, 80) || "Wikimedia Commons",
        license: strip(m.LicenseShortName?.value) || "Özgür lisans",
        licenseUrl: m.LicenseUrl?.value,
      });
    }
    await sleep(300);
  }
  const result: Record<string, Img & { title: string; how: string }> = {};
  for (const t of targets) {
    // Şehir görselleri cityImages.ts'te (Vikipedi ana görselleri, elle seçilmiş); burada yalnızca yerler.
    if (t.isCity || REJECT.has(t.id)) continue;
    const f = found.get(t.id); if (!f) continue;
    const im = info.get(f.page.image!.replace(/ /g, "_")); if (!im) continue;
    result[t.id] = { ...im, title: f.page.title, how: f.how };
  }
  let prev: Record<string, unknown> = {};
  try { prev = JSON.parse(await readFile(OUT, "utf8")); } catch {}
  await writeFile(OUT, JSON.stringify(result, null, 1) + "\n");
  const cities = targets.filter((t) => t.isCity).length;
  const cityHit = targets.filter((t) => t.isCity && result[t.id]).length;
  console.log(`BITTI: ${Object.keys(result).length} görsel (şehir ${cityHit}/${cities}, yer ${Object.keys(result).length - cityHit}/${targets.length - cities}); önceki ${Object.keys(prev).length}`);
}
main();
