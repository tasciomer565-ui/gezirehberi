# SXO Findings: yoldefterim.com.tr (2026-12-01, analysis only)

**SXO Gap Score (route page /tr/mesafe/ankara-istanbul): 55/100.** This is separate from the SEO Health Score.
Data sources: render_page.py (`--mode never`; the site is static HTML with is_spa=false, so no browser and no sandbox were used), WebSearch for 5 Turkish queries, and the GSC page export (last 3 months, web, top 1000 pages) in the scratchpad.

## Key diagnosis: the problem is the page type and the answer format, not ranking
GSC page export, grouped by URL type:

| Type | Pages | Impr. | Clicks | CTR | Pos |
|---|---|---|---|---|---|
| /mesafe/{a}-{b} routes | 892 | 2,239,526 | 2,396 | 0.11% | 7.3 |
| /mesafe/sehir/{x} tables | 42 | 39,231 | 284 | 0.72% | 7.3 |
| /gunubirlik/{x} | 24 | 2,570 | 58 | 2.26% | 7.2 |
| /havalimani/{x} | 19 | 7,245 | 25 | 0.35% | 8.8 |

- Route pages account for 97.7% of impressions. At the same average position, table pages get about 6.5x their CTR and günübirlik pages about 20x.
- 670 of the 892 route pages average position 5–8. They get 0.12% CTR on 1.65M impressions. Pages at position 8–12 get 0.07%. Mobile accounts for 94% of impressions at 0.11% CTR. Position 7 on mobile is below several screens of SERP features.
- Very high impressions with almost no clicks fits a **zero-click SERP**. The query asks for one number (km or hours), and the SERP answers it before any click: competitor titles already contain the km figure, and an AI answer may too (the WebSearch summaries answered "~440–455 km" directly from rome2rio and e-sehir). *Not verified:* WebSearch does not show Google's own SERP features (Maps directions card, AI Overview, PAA). Check 5 queries in a mobile incognito session before acting.
- Table and listicle pages answer "many numbers / which places" queries, which a SERP card cannot answer in full, so users click through. The single-route page answers one number that the SERP already shows.

## SERP backwards analysis (WebSearch, TR)
| Query | Page types ranking | Our page type | Mismatch |
|---|---|---|---|
| ankara istanbul arası kaç km | Tool (rome2rio, e-sehir, arasikackm ×10 address variants), news (istiklal) | Tool/Interactive (route) | ALIGNED. Our page is at pos 12.1 (GSC), and arasikackm floods the SERP with many address-variant URLs |
| izmir antalya kaç saat | News explainer (haberturk: "uçakla, otobüsle, arabayla"), bus-ticket product pages (obilet ×2, turna, flixbus ×2), omio, rome2rio, ADAC | Tool (car-only) | **MEDIUM**. In the SERP, "kaç saat" means every mode (bus 6 h 48 min, flight 45 min). Our page answers car only |
| izmir'e yakın gezilecek yerler günübirlik | Blog listicles (yolcu360, enuygun, etstur, flypgs, yeniasir, bizevdeyokuz) | Listicle with km/time | ALIGNED. Our page adds km and time, which the listicles mostly lack |
| antalya havalimanı kemer kaç km | arasikackm, transfer-company blogs (ulasimtransfer: zone ranges 35–70 km), rome2rio, Wikipedia | Tool/table hub | MEDIUM. Competitors split Kemer into sub-zones (Beldibi/Göynük/Tekirova) and give transfer options. Ours lists one point per town |
| ankaradan illere mesafe tablosu | Foreign matrices (geodatos, luftlinie, turkeytravelplanner 2019), local news | Table | ALIGNED, with weak competition. This is the best opportunity |

## CRITICAL
1. **Most of the site's impressions come from a near-zero-click page type.** The fix is not a higher ranking but giving users a reason to click that the SERP answer cannot match. Route pages have no route map (only 1 img, no iframe), no mode-specific times for the pair (YHT, bus and flight times are absent; "Ulaşım Seçenekleri" is generic text per city), and no TL cost estimate (toll is deliberately not shown, and fuel cost needs user input). Recommendation: put a pair-specific comparison above the fold, "Araba / Otobüs / YHT / Uçak: süre", using only data you can source. Also add a static route map image and a precomputed fuel-cost example ("~31 L ≈ X TL, [tarih] fiyatıyla"). These things cannot fit in a SERP card.

## HIGH
2. **Shift internal weight and crawl priority toward the page types that convert clicks.** Sehir tables (0.72%) and günübirlik pages (2.26%) earn clicks but have about 1.8% of route impressions. Link them prominently from every route page above the fold (e.g. "Ankara'dan tüm illere mesafe tablosu →"), and add more günübirlik cities (24 pages today). The GSC export shows 2 günübirlik-type clicks per 100 impressions versus 0.1 for routes.
3. **The route page H1 is direction-locked.** /tr/mesafe/antalya-izmir is the canonical page (the reverse /izmir-antalya returns 404 by design), but users search "izmir antalya kaç saat". The H1 and the first paragraph only say "Antalya - İzmir". Adding both directions to the H1/intro ("İzmir–Antalya / Antalya–İzmir") is not covered by the A/B test (H1 ≠ title) and helps snippet matching.
4. **"kaç saat" intent mismatch.** In the SERP, top results answer per transport mode. Ours gives one car time ("5 sa 23 dk"). Add a short "Otobüsle / uçakla kaç saat?" FAQ per pair with real data only. FAQPage markup is already present.

## MEDIUM
5. **Data inconsistency hurts trust.** The antalya-izmir route page says "Antalya Havalimanı … merkeze 13 km". /tr/havalimani/antalya-havalimani says "Antalya merkezine 18 km (24 dk)". Both pages give "18 km" for İzmir Airport, so check that figure too. Generate both from a single data source.
6. **Airport pages are too coarse for resort queries.** Antalya airport lists 11 points. Kemer/Belek/Side searchers compare sub-zones and transfer options. Add sub-zone rows (Beldibi, Göynük, Tekirova…) only where you have computed routes.
7. **Freshness signal is missing.** htmldate resolves to 2026-01-01 on all programmatic pages, and no visible "Güncellendi" date appears on route pages. Add a visible last-updated date and `dateModified`.
8. **The /tr/mesafe/sehir/ankara table has only one H2 (SSS) besides the H1.** Splitting it into distance bands ("200 km içi", "500 km içi") with H2s would give more snippet and sitelink anchors.

## LOW
9. Reverse-direction slugs return a hard 404 (istanbul-ankara, kirikkale-ankara, mardin-gaziantep, izmir-antalya). They are not linked internally, so this is low risk. A static `_redirects` 301 to the canonical page would catch typed or shared URLs. Check the hosting constraints first (memory note: no proxy or dynamic additions on Vercel Hobby).
10. /tr/bolgeler/marmara/istanbul is strong (4,877 words, 35 images, TouristDestination schema). It does not appear in the top-1000 export as a standalone row, so measure it separately in GSC.

## User stories (each tied to a SERP signal)
- Awareness: "Gitmeden önce kabaca kaç km/saat?" (Signal: SERP AI answer + km in titles.) This need is satisfied without a click.
- Consideration: "Otobüs mü, uçak mı, araba mı?" (Signal: obilet, flixbus and haberturk rank with "uçakla, otobüsle, arabayla".)
- Consideration: "İzmir'den bir günde nereye gidebilirim?" (Signal: listicle-dominated SERP.)
- Decision: "Havalimanından otelime (Göynük) ne kadar, nasıl?" (Signal: transfer blogs giving zone ranges.)
- Decision: "Yolda ne kadar harcarım?" (Signal: the fuel-calculator section exists, and the SERP has no TL-cost competitor in the top 10.)

## Persona scores (Relevance/Clarity/Trust/Action, out of 25 each), weakest first
| Persona | R | C | T | A | Total | Fix |
|---|---|---|---|---|---|---|
| Bus/YHT traveller | 8 | 15 | 14 | 6 | 43 | Add pair-specific mode times and a link to operators |
| Airport-to-resort tourist | 14 | 17 | 12 | 9 | 52 | Add sub-zones and transfer options; fix the 13 vs 18 km conflict |
| Quick-number checker | 22 | 22 | 15 | 5 | 64 | Already answered in the SERP. Offer what the SERP lacks (map, TL cost) |
| Road-trip planner | 20 | 18 | 15 | 15 | 68 | Static map, visible update date, stops with times |
| Day-tripper (günübirlik) | 22 | 20 | 15 | 16 | 73 | Add more cities, link from routes |

## Gap score breakdown (ankara-istanbul route)
Page type 12/15 · Content depth 11/15 (1,462 words, car-only) · UX 10/15 (KPI box above the fold, no map) · Schema 9/15 (FAQPage + Breadcrumb; no dateModified/Place) · Media 3/15 (1 image) · Authority 6/15 · Freshness 4/10 = **55/100**.

## After 2026-12-08 (A/B test lock): title/description ideas
- Wait for the A/B result first. If the variant with the answer in the title ("458 Km, 5 Sa 23 Dk") does not beat the other one, the cause is that the number in the title satisfies the user without a click. In that case, move the number to the description and use the title to promise what the SERP lacks, e.g. "İzmir – Antalya Kaç Saat? Araba, Otobüs, Uçak + Yakıt Maliyeti".
- Descriptions: lead with a differentiator ("mola noktaları, yakıt TL hesabı, harita"). Write both directions ("İzmir–Antalya / Antalya–İzmir").
- Günübirlik titles: keep the count and the "km" pattern (CTR 2.26%). Only test adding "(Harita)" after a map actually exists.

## Limitations
- Google SERP features (AI Overview, Maps directions card, PAA, ads) could not be observed. The zero-click cause is inferred from the GSC CTR pattern, not seen directly.
- WebSearch ranking ≠ google.com.tr mobile ranking, and it has no personalization or location.
- The GSC export is limited to the top 1000 pages and has no query-level data. /tr/bolgeler/marmara/istanbul is not in the export.
- Pages were fetched raw (`--mode never`). They are static (is_spa=false), so the result should match the rendered DOM, but the above-the-fold layout was inferred from DOM order, not screenshots.
- Persona scores are analyst judgement based on the rubric. For deeper checks: `/seo content` (E-E-A-T), `/seo schema` (dateModified/Place), `/seo page`. Want a PDF report? Use `/seo google report`.
