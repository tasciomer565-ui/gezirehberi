// Instagram hikâye videoları (1080x1920 MP4) için yerel üretim sunucusu
// (2026-12-02). Videolar tarayıcıda WebCodecs ile kodlanır
// (scripts/hikaye/index.html), bu sunucu sayfayı ve veriyi verir, bitenleri
// afisler/video/ altına kaydeder.
//
// Kullanım:
//   node scripts/hikaye-uret.mjs
//   Tarayıcıda (Chrome/Edge):
//     http://127.0.0.1:3178/?refs=genel          -> yalnızca genel video
//     http://127.0.0.1:3178/?refs=itu,boun       -> seçili okullar
//     http://127.0.0.1:3178/?refs=all            -> genel + tüm okullar
//     http://127.0.0.1:3178/?preview=5&ref=itu   -> 5. saniyenin karesi
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const outDir = path.join(root, "afisler", "video");

function data() {
  const uniSrc = read("src/lib/data/universities.ts");
  const unis = [...uniSrc.matchAll(/\{\s*ref:\s*"([^"]+)",\s*name:\s*"([^"]+)"([^}]*)\}/g)].map((m) => ({
    ref: m[1],
    name: m[2],
    departure: (m[3].match(/departure:\s*"([^"]+)"/) || [])[1],
  }));
  const tours = read("src/lib/data/tours.ts");
  const pick = (k) => (tours.match(new RegExp(`${k}:\\s*"([^"]*)"`)) || [])[1] || "";
  const wa = pick("whatsapp");
  const hotels = [...tours.matchAll(/\{\s*name:\s*"([^"]+)"(?:,\s*note:\s*"([^"]+)")?\s*\}/g)].map((m) => ({ name: m[1], note: m[2] }));
  return {
    unis,
    common: {
      phone: `0${wa.slice(2, 5)} ${wa.slice(5, 8)} ${wa.slice(8, 10)} ${wa.slice(10)}`,
      organizer: pick("organizer"),
      agency: pick("name"),
      tursab: pick("tursabNo"),
      hotels,
      included: [
        "Gidiş-dönüş ulaşım",
        "1 gece otel konaklaması",
        "Açık büfe kahvaltı",
        "Akşam yemeği (set menü & açık büfe)",
        "Club etkinliği",
        "Macera parkı girişi",
        "Ateş başında müzik eğlencesi",
        "Araç içi kahvaltı ve sürpriz hediyeler",
        "Rehberlik ve seyahat sigortası",
        "Milli park giriş ücreti",
      ],
    },
  };
}

const types = { ".html": "text/html; charset=utf-8", ".mjs": "text/javascript", ".js": "text/javascript", ".json": "application/json" };

http
  .createServer((req, res) => {
    const url = new URL(req.url, "http://x");
    if (req.method === "POST" && url.pathname === "/save") {
      const file = path.basename(url.searchParams.get("file") || "");
      if (!/^[\w.-]+\.mp4$/.test(file)) return res.writeHead(400).end();
      const chunks = [];
      req.on("data", (c) => chunks.push(c));
      req.on("end", () => {
        fs.mkdirSync(outDir, { recursive: true });
        fs.writeFileSync(path.join(outDir, file), Buffer.concat(chunks));
        console.log("kaydedildi:", file);
        res.writeHead(200).end("ok");
      });
      return;
    }
    let f;
    if (url.pathname === "/" || url.pathname === "/index.html") f = path.join(root, "scripts", "hikaye", "index.html");
    else if (url.pathname === "/lib/mp4-muxer.mjs") f = path.join(root, "node_modules", "mp4-muxer", "build", "mp4-muxer.mjs");
    else if (url.pathname === "/data.json") {
      res.writeHead(200, { "Content-Type": types[".json"] });
      return res.end(JSON.stringify(data()));
    } else return res.writeHead(404).end();
    res.writeHead(200, { "Content-Type": types[path.extname(f)] || "application/octet-stream" });
    fs.createReadStream(f).pipe(res);
  })
  .listen(3178, "127.0.0.1", () => console.log("hazır: http://127.0.0.1:3178/?refs=genel"));
