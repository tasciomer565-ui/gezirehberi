# Content Quality Findings (yoldefterim.com.tr)

Status: COMPLETE. Audit fetched 2026-11-25 to 2026-12-01, 24 URLs, raw HTML (no SPA, no browser render), 1 req/s.
Method: main-element text extraction, 6-word shingle overlap after normalizing city names and numbers, Atesman readability, metadata_template.py on 22 title/description pairs.
Read-only: no site code was changed. Frozen titles (/tr/mesafe, /tr/gunubirlik, until 2026-12-08) are not touched by any fix below.

## Scores
- Content quality: **61/100**
- E-E-A-T (internal model): Experience 35, Expertise 55, Authoritativeness 35, Trust 65, so **weighted 49/100**
- AI citation readiness: **68/100**. Q&A headings, exact km and time values, and a published method all help. Contradictory numbers and no visible dates hurt.
- Templated metadata: site_risk **low**, templated_ratio 0.0, no shared CTA phrases. Only flag: /tr/iletisim has the brand suffix in its description (secondary).

## Critical

**C1. Auto-generated "N-day route" plans on city pages are nonsensical and contradict the About page's "hand-written" claim**
- /tr/bolgeler/marmara/istanbul, Day 1: "Kahvaltı: Pandeli", then lunch, then dinner at Mikla. Only after dinner come Yerebatan Sarnıcı and Ayasofya. No sights are scheduled before evening.
- Same page, Day 2: dinner at Refik, followed by the Büyükada köşkleri and Aya Yorgi.
- Same page, Day 3: "Kahvaltı: Kadıköy … meze ve rakı" and "Öğle Yemeği: Balat … serpme kahvaltı". The meal slots are swapped.
- /tr/bolgeler/ic-anadolu/aksaray: Belisırma Köyü comes after dinner, with a 70-minute "UZUN TRANSFER" at the end of the day.
- Same page: a "~0.3 km · ~4 dk yürüyüş" link joins breakfast to a 14 km canyon.
- Same page: Eskil leads to lunch at Ihlara with "~82.2 km · ~154 dk", and Day 3 breakfast at Tuz Gölü is followed by "~90.6 km · ~170 dk".
- Every day shows "Bütçe ve Harcama: 0 ₺". /tr/bolgeler/ic-anadolu/nigde has the same pattern (5 UZUN TRANSFER).
- The restaurant slots are anonymous placeholders ("Öğle Yemeği: Merkez, Aksaray çevresinde"). In Istanbul they name real businesses (Pandeli, Mikla, Sunset Grill, Refik), and the site has no visible way to show these were verified.
- /tr/hakkimizda says "Gezilecek yerler ve rehber yazıları: elle yazılır". This is the clearest QRG "low-effort / auto-generated" signal on the site, and it sits on the most important pages.
- Fix:
  - Remove the generated plan block from city pages, or limit it to verified data:
    - order stops by time of day (meals at meal times, sights before dinner);
    - leave out any leg over 45 min inside a single day;
    - hide the "0 ₺" budget row and the empty tracking/"Genel İlerleme 0%" widgets.
  - Better still, replace it with the hand-written "İdeal Süre" line the district pages already have (for example Beşiktaş: "1 gün: sabah Dolmabahçe ve Çarşı…").
  - Re-check every named business before it is shown again. Business names are a fabrication risk under site rules.

## High

**H1. Distance pages contradict their own headline figures**
- /tr/mesafe/ankara-istanbul:
  - The headline says 4 sa 40 dk and ~31 L.
  - The calculator defaults to "110 km/sa → ~4 saat", "molalı toplam: ~4 sa 30 dk", and "~7,8 L/100 km ile yaklaşık 34,6 L". The time including breaks comes out shorter than the time without breaks.
- /tr/mesafe/ardahan-kars:
  - The headline says 1 sa 15 dk (an average of 72 km/h on a two-lane road).
  - The calculator says "110 km/sa → ~49 dk".
- Both users and LLMs quote whichever number they see first.
- Fix:
  - Seed the calculator with the route's own duration and fuel figures (440.9 km, 4:40, 7 L/100).
  - Base the break total on the headline duration.
  - Default the road type to "Çift Yönlü Yol 90" when the route average is below 80 km/h.

**H2. Day-trip pages list attractions that are not in the destination and repeat items**
- /tr/gunubirlik/izmir, Aydın (117 km): "Didim Apollon Tapınağı, Didyma Apollon Tapınağı, Miletos". This is the same temple twice, and both sites are near Didim (158 km), not Aydın.
- Same page: the Didim entry has no description at all. Balıkesir (204 km) lists Cunda (already covered under Ayvalık), Kaz Dağları, and Manyas, which are far apart.
- /tr/gunubirlik/bayburt, Erzincan: "Kemaliye Taş Yolu (Karanlık Kanyon), Karanlık Kanyon" is a duplicate, and Kemaliye is far from Erzincan city, so it does not suit a 1:55 day trip.
- Fix:
  - For province rows, list only attractions within about 30 min of the target centre, or show each attraction's own km and time from the route data.
  - Deduplicate the lists.
  - Hide rows that have no description.
- Titles stay as they are (frozen).

**H3. /tr/gunubirlik/bayburt does not answer "Bayburt'a yakın yerler"**
- The page lists only other provinces (5 rows, 440 words).
- It has nothing inside the province, even though that is what the search is asking for: Baksı Müzesi, Aydıntepe yeraltı şehri, Sirakayalar Şelalesi.
- Two different "nearest" definitions conflict: "En yakını Erzurum (125 km)" and "en yakın il Gümüşhane (81 km)".
- Fix:
  - Add a hand-written "il içi" block of 3 to 5 verified places with OSRM distances, for low-row pages first (row count under 6).
  - Use one sort key (time) and one "en yakın" definition.

**H4. No people behind the content (Experience and Expertise)**
- /tr/hakkimizda (238 words) names no editor, writer, or founder, and gives no founding year.
- Guides show no byline and no visible date. /tr/rehberler/istanbul-kapadokya-arabayla-rota has dates only in its Article JSON-LD (2026-10-20), and that JSON-LD has no `author`.
- There are no first-hand markers: no "we drove this road in …", no own photos credited, no trip notes.
- Fix:
  - Add a real editor or author block (name, short bio, the routes they have driven) to the About page and to every /tr/rehberler page.
  - Show "Yayın / Güncelleme" dates.
  - Add `author` to Article (coordinate with schema.md).
  - Add genuine field notes only where they actually exist. Do not invent experience.

**H5. Factual errors on visible, quotable claims**
- /tr/yoresel-lezzetler: the title says "Türkiye Yöresel Lezzetleri: 85 İl", but Türkiye has 81 provinces. The 85 figure is cities plus resorts (Bodrum, Çeşme, Kapadokya…).
- /tr/rehberler/turkiye-vize-pasaport-bilgisi: "pasaportunuzun genellikle giriş tarihinden itibaren en az 60 gün geçerli olması". The usual rule is 60 days beyond the permitted stay (often stated as 150 days from entry for a 90-day visa). This is advice-type content where trust matters.
- /tr/bolgeler/marmara/istanbul: grammar bug "İstanbul'in Ünlü İsimleri" (should be İstanbul'un). This is a Turkish vowel-harmony suffix template error and probably affects other cities.
- Fix:
  - Change "85 İl" to "85 Şehir ve Tatil Beldesi" (not frozen).
  - Correct the passport rule and cite evisa.gov.tr.
  - Use the existing Turkish suffix helper for every templated "X'in/X'ın/X'un/X'ün" string.

## Medium

**M1. Template boilerplate share (shingle overlap after name and number normalization)**

| Template | Pages compared | Shared share |
|---|---|---|
| /tr/mesafe | ardahan-kars vs burdur-isparta | 54-58% |
| /tr/mesafe | ankara-istanbul vs burdur-isparta | 35/54% |
| /tr/mesafe/sehir | ankara vs kars | Kars 79% (334 words) |
| /tr/gunubirlik | izmir vs bayburt | 32/46% |
| /tr/gunubirlik | izmir vs ankara | 36-38% |
| City | aksaray vs nigde | 47-49% |
| District | besiktas vs kadikoy / adalar | 23-26% (healthy, body is hand-written) |

- Distance pages without route POIs (ardahan-kars has no "Yol Üstünde Görülecek Yerler") are mostly fill-in-the-blank. Three FAQs repeat the opening paragraph word for word.
- Fix:
  - On short routes with no stops, drop the duplicate FAQs (Q1 and Q3 restate the H2 answers).
  - Add verified route-specific notes where the data exists (passes, winter closures, ferry legs).
  - Consider noindex for pairs that have no stops, no POIs, and under 100 km, unless they have real search demand. Use GSC impressions to decide.

**M2. District pages inherit city-level fields word for word**
- /tr/bolgeler/marmara/istanbul/adalar and /besiktas show the same "Bütçe: Yüksek — Türkiye'nin pahalı gezi rotalarından" and the same İstanbul "En İyi Zaman".
- They also share the stock sentence "Bölge genelinde Ayasofya, Topkapı Sarayı, Boğaz Turu, Kapalıçarşı…".
- The FAQ repeats the info cards verbatim, so the same text appears twice on the page.
- Fix: hide inherited fields on district pages unless a district-specific value exists, and drop FAQ items that only repeat cards.

**M3. "800 yemek" count is padded**
- /tr/yoresel-lezzetler pads the count with raw products (Amasya/Niğde Elması, several "Balı" and "Fındığı" entries), umbrella entries ("Antep Kebabı Çeşitleri", "Mengen Mutfağı Lezzetleri"), and near-duplicates ("Urfa İsot Biberi"/"Urfa İsotu", "Giresun Fındığı"/"Giresun Tombul Fındığı", "Şırnak Balı"/"Şırnak Dağ Balı").
- Fix: separate "yemek" from "yöresel ürün", merge duplicates, and restate the count truthfully in the H1 and description.

**M4. Thin hub and guide pages**
- /tr/mesafe/sehir/kars covers only 18 destinations (Ankara covers 84). Erzincan, Bayburt, and Muş are missing, even though they are regional neighbours.
- /tr/rehberler/istanbul-kapadokya-arabayla-rota is 513 words.
- /tr/rehberler/turkiye-vize-pasaport-bilgisi is 247 words and written in Turkish for foreign visitors, which is an intent mismatch.
- Fix:
  - Add regional pairs to eastern hubs from real OSRM data.
  - Expand route guides with verified stage tables, toll and bridge notes linked to KGM, and fuel stop spacing.
  - Noindex or merge the vize page, or retarget it to Turkish citizens' needs.

**M5. Unverifiable accessibility and schedule claims**
- Examples: "Tekerlekli sandalye erişimine uygun rampalar mevcuttur" (Dolmabahçe), "Erişilebilir", "Dolmabahçe Sarayı pazartesi günleri kapalıdır".
- Ticketing labels also need checking: Selime Manastırı and Ağzıkarahan are shown as "Ücretsiz". Verify against MüzeKart/ören yeri listings.
- Fix: keep these only with a source link, or replace them with "ziyaret öncesi resmî kaynaktan kontrol edin" (the site already uses this wording for prices).

## Low

- **L1.** Reverse-direction slugs return 404: /tr/mesafe/kars-ardahan (the canonical page is /ardahan-kars). They are not linked internally. Optionally add 301s in Cloudflare `_redirects` for the top pairs only. Pages allows about 2,000 static rules, so do not add all 1,133.
- **L2.** Template string leak: "her iki şehirde (ve ara durakta)" appears on routes with no intermediate stop (ardahan-kars).
- **L3.** Single-letter artifacts in main text ("S", "M", "Y", "T" before addresses on place cards), plus loading placeholders ("Yükleniyor…", "Rotalar yükleniyor…") in the HTML. Add aria-hidden or render them client-side only.
- **L4.** The airport FAQ (/tr/havalimani/antalya-havalimani) has 11 near-identical Q&As that restate the table. Keep 3 to 4 and add verified public-transport modes with source links.
- **L5.** Readability (Atesman): 38 to 65, average sentence 11 to 23 words. That is "orta güçlük", fine for adults. Aksaray (38) and İzmir günübirlik (39) are pulled down by run-on sentences built from list fields. Split them.
- **L6.** All-caps H2s in guides ("GÜZERGAH", "MEVSİM VE HAVA"). Use sentence case for better snippet and LLM quoting.
- **L7.** "kış lastiği zorunluluğu dönemini araç ruhsatınızdaki … kurala göre öğrenin" (istanbul-kapadokya guide) is misleading, because the vehicle registration (ruhsat) does not contain this rule. Link to the official KGM/EGM announcement instead.

## Strengths (keep)
- The method is transparent (OSRM plus KGM cross-check, OurAirports), as is the "no unverifiable price/rating" policy (/tr/hakkimizda, /tr/yoresel-lezzetler FAQ).
- Affiliate links are disclosed beside each link. Contact details include a phone number and city. Privacy, cookie, and terms pages exist.
- District bodies (Beşiktaş, Adalar, Kadıköy) are specific and useful. Route POIs on ankara-istanbul carry km markers, which makes them highly quotable.
