# Schema / Structured Data Audit - yoldefterim.com.tr (2026-11-25)

Method: raw fetch (render_page --mode never), JSON-LD extracted from server HTML. Schema is server-rendered (good). All blocks parse as valid JSON, @context https://schema.org, absolute URLs.

## Detection per page
| Page | Blocks | Types |
|---|---|---|
| /tr | 2 | Organization, WebSite |
| /tr/bolgeler/marmara/istanbul | 13 | BreadcrumbList, TouristDestination, 10x TouristAttraction, FAQPage (24 Q) |
| .../istanbul/besiktas | 3 | BreadcrumbList(4), TouristDestination, FAQPage (5 Q) |
| /tr/mesafe/ankara-istanbul | 2 | FAQPage (4 Q), BreadcrumbList |
| /tr/mesafe/sehir/ankara | 2 | FAQPage (4 Q), BreadcrumbList |
| /tr/gunubirlik/izmir | 3 | FAQPage (6 Q), ItemList (12), BreadcrumbList |
| /tr/havalimani/antalya-havalimani | 2 | Airport + FAQPage (array in one script), BreadcrumbList |
| /tr/rehberler (index) | 0 | none |
| guide (arabayla-seyahat-planlama-rehberi, ekim-ayinda-nereye-gidilir) | 2 | Article, BreadcrumbList |
| /tr/plaka-kodlari | 2 | FAQPage (4 Q), BreadcrumbList |
| /tr/yoresel-lezzetler | 3 | ItemList (20 listed / numberOfItems 800), FAQPage (2 Q), BreadcrumbList |

Generators: src/app/[locale]/**/page.tsx, src/components/FAQSection.tsx, Breadcrumbs.tsx, CityPopularQuestions.tsx.

## Validation
PASS: BreadcrumbList on all inner pages (positions sequential, absolute URLs, last item without `item` is allowed). Article has headline, dates (ISO), author, publisher+logo, image, mainEntityOfPage. Airport has name, iataCode, geo. Organization has logo + sameAs (Instagram, TikTok).

Issues, by priority:
1. (Medium) /tr/yoresel-lezzetler ItemList: numberOfItems=800 but only 20 itemListElement entries. Mismatch; also ItemList is not a Google rich-result type for non-carousel pages. Fix: set numberOfItems to the listed count, or list all/ paginate. Items link to #fragment URLs (ne-yenir) - acceptable but not distinct pages.
2. (Medium) Organization: logo = https://www.yoldefterim.com.tr/icon (likely small favicon-style image). Google wants a logo at least 112x112 px, crawlable, ideally square PNG/SVG/WebP. Verify /icon dimensions. Only 2 sameAs; fine if those are the only real profiles (no Wikipedia/Wikidata/Facebook/YouTube unless they exist). Add `@id` to Organization and reference it from WebSite.publisher and Article.publisher/author for entity consolidation.
3. (Low) WebSite has no `inLanguage` ("tr") and no SearchAction. Sitelinks searchbox is retired by Google, so skip SearchAction; add inLanguage only.
4. (Low) Istanbul TouristDestination: population/elevation stored as PropertyValue with value "15.754.053" (a Turkish-formatted string, ambiguous) - use numeric 15754053 with unitText, or drop. Addresses on TouristAttraction lack postalCode (optional). Keep.
5. (Low) Istanbul city FAQ has 24 questions, several thin/duplicative ("hangi ay gidilir" vs "en ideal zaman", "kac gunde gezilir" vs "kac gun ayirmak"). Budget answer is "Yuksek - Turkiye'nin pahali gezi rotalarindan..." (odd, truncated-looking text). Boilerplate answers repeated verbatim across all districts (Besiktas: "ideal zaman" answer identical to Istanbul's, generic). Verify each FAQ also appears visibly on the page (mismatch is a spam-policy risk); the content appears generated from the same data as visible FAQSection.
6. (Low) Besiktas: TouristDestination image is a Wikimedia URL (hotlinked, attribution/licence not marked up). Consider self-hosting or adding license/creditText only if displayed.
7. (Info) Airport page: Airport + FAQPage placed in one JSON-LD array - valid. Airport lacks `url`, `address`/`containedInPlace` (data exists: city). Could add `address` {addressLocality: Antalya, addressCountry: TR}.
8. (Info) Article: author is Organization (fine). `image` points to a generic /tr/opengraph-image shared by every article - works but not unique; datePublished==dateModified on both guides (fine if true). No `inLanguage`.
9. (Info) /tr/rehberler index: no schema at all. BreadcrumbList is also missing on /tr/rehberler index? (0 blocks) - add BreadcrumbList (Ana Sayfa > Rehberler) and optionally CollectionPage + ItemList of the guide links already visible.

## FAQPage status (important)
Google ended FAQ rich results for ALL sites (May 7, 2026; the earlier 2023 gov/health restriction is superseded). The site has no eligible FAQ SERP feature. Keeping the existing FAQPage markup is harmless: it is valid, does not cause penalties or Search Console errors that matter, and costs only HTML bytes (Istanbul block ~6.5 KB). Treat as INFO, not an error. Any benefit for AI/GEO is unconfirmed. Do not invest in adding FAQPage to new pages for SERP reasons; only keep it where the Q&A is visible on the page. The visible FAQ content itself still has user/SEO value independent of markup. Optional: drop schema on pages where payload is large and answers are boilerplate (city page with 24 Q) to reduce bytes - low priority.

## Missing opportunities (only where data is visible)
- /tr/rehberler index: BreadcrumbList + CollectionPage/ItemList of listed guides (visible list).
- Mesafe route page (ankara-istanbul): no entity type beyond FAQ/breadcrumb. No Google rich result exists for distances; optional `WebPage` with `about` is not worthwhile. Skip.
- Guide pages: add `@id` for Organization and `inLanguage: "tr"`; unique per-article image if available. Do NOT add Review/Rating.
- /tr/mesafe/sehir/ankara and /tr/plaka-kodlari: an ItemList of the visible tables would be valid but yields no rich result; low value.
- Site-wide: Organization `@id` linking; consider adding `WebSite.inLanguage`.
- Do not add: AggregateRating, Offer/price, HowTo, SpecialAnnouncement (none supported by page content/deprecated).

## Summary severity
Critical: none. High: none. Medium: ItemList count mismatch (#1), Organization logo size check (#2). Others low/info.
