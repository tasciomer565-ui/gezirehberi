# GEO / AI Search Readiness: yoldefterim.com.tr

Status: COMPLETE. Read-only audit; no site code changed. Pages fetched 2026-11-25 (server HTML, `--mode never`, all 7 pages SSR, `is_spa=false`). robots.txt and llms.txt re-checked 2026-12-01 and unchanged.
Constraint: titles/descriptions of /tr/mesafe/* and /tr/gunubirlik/* are frozen until 2026-12-08 (A/B test). Every title suggestion below is marked "after 2026-12-08".

## GEO Readiness Score: 68/100 (estimate)

| Dimension | Weight | Score | Notes |
|---|---|---|---|
| Citability | 25% | 80 | The distance, airport and day-trip pages answer the question in the first sentence. Home and district pages are weaker. |
| Structural readability | 20% | 80 | Headings are phrased as questions, FAQPage markup matches the visible text, and distances are in real HTML tables |
| Multi-modal | 15% | 50 | Tables are strong. Image and map value was not checked in depth. |
| Authority & brand | 20% | 40 | No dates, no named author or editor, Organization only on the home page, method only explained on /hakkimizda |
| Technical accessibility | 20% | 85 | Pages are server-rendered, every AI crawler gets HTTP 200, and robots.txt is open. No llms.txt. |

## AI crawler access (robots.txt plus live user-agent tests)
robots.txt has `User-Agent: *` with `Allow: /`. It has no AI-specific groups, and Cloudflare's managed robots.txt block is not inserted. I requested /tr/mesafe/ankara-istanbul with each user-agent below and every request returned 200, with no challenge or 403. Headers show `Server: cloudflare` and `cf-cache-status: DYNAMIC`.

| Bot | What it controls | Status |
|---|---|---|
| OAI-SearchBot | ChatGPT Search citations | Allowed (200) |
| Claude-SearchBot | Claude search citations | Allowed (200) |
| PerplexityBot | Perplexity index | Allowed (200) |
| Googlebot | Google Search and AI Overviews | Allowed (200) |
| GPTBot | OpenAI training only | Allowed (200) |
| ClaudeBot | Anthropic training only | Allowed (200) |
| CCBot | Common Crawl / training | Allowed (200) |
| Google-Extended | Gemini/Vertex training and grounding. Has no effect on AI Overviews. | Allowed (no group) |
| Applebot-Extended | Apple Intelligence training only | Allowed (no group) |

Caveat: I tested with spoofed user-agents from one IP. Cloudflare "Block AI bots" or AI Crawl Control checks verified bot IPs, so a spoofed test cannot rule it out. Confirm in the Cloudflare dashboard (Security > Bots and AI Crawl Control) that the search bots (OAI-SearchBot, Claude-SearchBot, PerplexityBot) are not blocked or charged pay-per-crawl.

## llms.txt / RSL
/llms.txt, /llms-full.txt and /license.xml all return 404, served as the HTML "Sayfa Bulunamadı" page with noindex. This is optional and low impact.

## Critical
None. No crawler blocks, no client-side-rendering problems, and no noindex on the key pages.

## High
1. **There is no freshness signal anywhere.** None of the 7 pages has a datePublished or dateModified in JSON-LD, a `<time>` element, or a visible "Son güncelleme" line. The sitemap does have lastmod values (1,219 URLs at 2026-10-01, 268 at 2026-11-18). Answer engines and Perplexity favour content that shows a date.
   Fix: add a visible "Son güncelleme: <tarih>" line plus `dateModified` in JSON-LD on mesafe, gunubirlik, havalimani and district pages. Take the date from the same source the sitemap lastmod uses so the two never disagree. This is a body change, so it is allowed during the A/B freeze. Effort: about 2 hours.
2. **The data's source is not stated on the pages that get cited.** /hakkimizda explains the method well: an OpenStreetMap-based routing engine, checked against the Karayolları Genel Müdürlüğü (KGM) table, with airport locations from OurAirports. /tr/mesafe/sehir/ankara mentions OpenStreetMap only in its FAQ. /tr/mesafe/ankara-istanbul gives no source near its numbers.
   Fix: add one sentence directly under the stat box, for example "Mesafe OpenStreetMap tabanlı rota motoruyla hesaplanır ve KGM il merkezleri arası mesafe tablosuyla karşılaştırılır; süre trafiksizdir", and link it to /hakkimizda#veriler. Sourced statistics are the strongest citability signal this site can add. Effort: about 1 hour, done once in the template.
3. **Entity markup is only on the home page.** The Organization schema (name, url, logo `/icon`, sameAs Instagram and TikTok @yoldefterim.tr) appears on /tr only. Six of the 7 audited pages have no Organization or publisher. /hakkimizda has no Organization or AboutPage schema, even though it is the natural home for the entity.
   Fix: give the Organization an `@id` (`https://www.yoldefterim.com.tr/#org`) and reference it as `publisher` from a WebPage or Article node on every page. Add AboutPage plus the full Organization on /hakkimizda, including `foundingDate`, `email` or `contactPoint`, and `description`. Point the logo at a static PNG, not `/icon`. Coordinate with findings/schema.md. Effort: about 3 hours.

## Medium
4. **No named author or editor.** The guide text is "elle yazılır ve gözden geçirilir" (written and reviewed by hand), but no person is named. Add an editor or author byline with a short bio on /hakkimizda and in Person schema. Only do this if a real person is willing to be named; do not invent one. Effort: about 2 hours.
5. **The home page is hard to extract.** Trafilatura pulled only 58 words, which were the region taglines. The H1 is a slogan ("Yola çıkmadan önce oku, yolda not düş.") with the descriptive part in a span. Add a 2–3 sentence definition paragraph near the top: what Yol Defteri is, that it covers 85 cities and 1,133 road distances, and where the data comes from. This is a body change. Effort: under 1 hour.
6. **The district page (Kadıköy) has no direct-answer opening.** It starts with history ("antik Kalkedon..."). Its FAQ is in schema, but the H3s are place names rather than questions. Open with a single answer sentence of 40–60 words: what to see, how to get there (the ferry takes about 20 minutes, a figure already on the page) and the best season. The H1 also extracts as "KadıköyGezilecek" with no space between the two words; add a space or separator in the markup. Effort: about 1 hour in the template.
7. **The mesafe intro has filler.** Its second paragraph ("Ankara İç Anadolu bölgesinde ... iki farklı bölgeyi birbirine bağlıyor") adds nothing citable. Replace it with route-specific facts already in the data: tolled motorway (Anadolu Otoyolu), the halfway stop (Düzce, km 232) and fuel use. Also, "440.9 km (441 kilometre)" repeats itself; use "yaklaşık 441 km" and keep the decimal only in the stat box. This is a body change. Effort: about 1 hour.
8. **The airport table splits words.** Cells extract as "Antalyamerkez", "Ispartamerkez" and "Kaşmerkez" because a label sits in a separate span with no space. Machine readers see the run-together string. Add a space or use "Antalya (merkez)". Effort: 15 minutes.
9. **og:type is "website" on every page.** Content pages could use "article". The effect on GEO is minor, but it is consistent with adding dateModified.

## Low
10. Add a small `/llms.txt` that lists the hub pages (mesafe/sehir, gunubirlik, havalimani, bolgeler, hakkimizda with the method) and states the data sources. AI crawlers rarely use it. Effort: 30 minutes.
11. After 2026-12-08 only: the mesafe titles already use the question format, so keep them. On gunubirlik, consider aligning the title count ("11 Günübirlik Rota") with the H1, depending on the A/B result. Do not change either before the test ends.
12. The 404 page for .txt and .xml paths returns HTML. That is harmless.

## Passage citability by page

| Page | Answer in first 60 words? | Notes |
|---|---|---|
| /tr | No | Slogan H1, region cards only |
| /tr/mesafe/ankara-istanbul | Yes. "Ankara ile İstanbul arası karayoluyla yaklaşık 440.9 km ... 4 saat 40 dakika" | Strong. Question H2s and an FAQ with both directions. Source missing. |
| /tr/mesafe/sehir/ankara | Yes. 84 cities, nearest is Kırıkkale at 72 km | The 84-row HTML table is excellent for extraction |
| /tr/gunubirlik/istanbul | Yes. Kocaeli 104 km / 1 sa 16 dk; Yalova is the nearest province at 101 km | ItemList plus FAQ. The "en yakın" vs "en yakın il" distinction is explained clearly. |
| /tr/havalimani/antalya-havalimani | Yes. AYT to the centre is 18 km, about 24 min, with Airport schema and IATA code | Practical "+30 dk" tip. Cell labels run together (item 8). |
| /tr/bolgeler/marmara/istanbul/kadikoy | No | History-first intro (item 6) |
| /tr/hakkimizda | Partly | Best E-E-A-T text on the site, but no schema, no people and no date |

## Brand / entity presence
Not verified: no web search or DataForSEO tools were available in this session. From the site itself: sameAs lists only Instagram and TikTok. There is no Wikipedia or Wikidata entity, no YouTube channel and no LinkedIn linked. YouTube mentions correlate most strongly with AI citation (about 0.74). A YouTube channel with short route videos, such as "Ankara–İstanbul 441 km, nerede mola?", added to sameAs, is the highest-leverage off-site move. Reddit (r/Turkey, r/istanbul) and Ekşi Sözlük answers that cite the distance tables are the next step. A Wikidata item is possible only once the site meets notability; do not force it.

## Platform readiness (estimate)

| Platform | Score | Driver |
|---|---|---|
| Google AI Overviews | 72 | Server-rendered pages, question H2s, FAQ, tables. Freshness and author are missing. |
| ChatGPT Search (OAI-SearchBot) | 66 | Accessible. Weak entity and off-site brand signals. |
| Perplexity | 64 | Gives weight to dates and sources, both missing on the pages |
| Bing Copilot | 66 | Same as above. IndexNow status was not checked. |

## Top 5 by impact
1. Visible "Son güncelleme" line plus dateModified (High #1), about 2 hours
2. One-line data-source sentence on mesafe, havalimani and gunubirlik (High #2), about 1 hour
3. Site-wide Organization @id plus publisher, and AboutPage on /hakkimizda (High #3), about 3 hours
4. Direct-answer opening on district pages and a definition paragraph on the home page (#5, #6), about 2 hours
5. YouTube channel added to sameAs, plus Reddit and Ekşi presence (off-site), ongoing

## audit-data.json (AI Search Readiness)
```json
{"category":"AI Search Readiness","score":68,"findings":[
{"id":"geo-freshness","severity":"high","title":"No datePublished/dateModified or visible update date on any page"},
{"id":"geo-source-attribution","severity":"high","title":"Distance data source (OSM + KGM check) not stated on mesafe/havalimani pages"},
{"id":"geo-org-entity","severity":"high","title":"Organization schema only on homepage; no publisher @id, no AboutPage"},
{"id":"geo-author","severity":"medium","title":"No named author/editor"},
{"id":"geo-home-extract","severity":"medium","title":"Homepage yields 58 extractable words; slogan H1"},
{"id":"geo-district-answer","severity":"medium","title":"District pages lack direct-answer intro; H1 word join 'KadıköyGezilecek'"},
{"id":"geo-mesafe-filler","severity":"medium","title":"Generic region filler paragraph in mesafe intro (body only; titles frozen to 2026-12-08)"},
{"id":"geo-airport-cells","severity":"medium","title":"Airport table labels concatenate ('Antalyamerkez')"},
{"id":"geo-llms-txt","severity":"low","title":"llms.txt missing (optional)"},
{"id":"geo-crawlers","severity":"info","title":"All AI search and training crawlers allowed; 200 for spoofed UAs; verify Cloudflare AI Crawl Control"}]}
```
