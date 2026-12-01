# Technical SEO findings: yoldefterim.com.tr (audited 2026-11-25, finalized 2026-12-01)

Method: sitemap_discovery.py, curl on redirects/headers, ~95 live URLs sampled across all sitemap types (1 req/s), repo read-only (public/_headers, _redirects). Browser sandbox: no Playwright render was used; all findings are from raw static HTML (site is SSG, no JS rendering dependency seen).

Technical score: 78/100. Crawlability 85, Indexability 70, Security 72, URLs/redirects 90, Mobile 90 (viewport on all samples), Structured data 85, Rendering 95 (full HTML in source).

## Critical
None found. No sampled indexable page had a wrong canonical, an accidental noindex, or a non-200 status.

## High
H1. Premise correction: /en,/de,/ru city pages are NOT all noindex. 54 URLs each (en/de/ru) under /{locale}/bolgeler/{region}/{city} return `index, follow` with translated titles (e.g. /en/bolgeler/marmara/istanbul "Istanbul Travel Guide", /de/.../kocaeli "Reisefuehrer fuer Kocaeli", /ru/.../hatay) and ARE in the sitemap (162 URLs). Noindex applies to /en|de|ru /mesafe, /gunubirlik, /havalimani, home (/en, /de) and all of /ar. Confirm this is intended. Hreflang reciprocity is present for these (en/tr/de/ru/x-default on /en/bolgeler/ege/izmir). If the translations are machine-thin, consider noindex; if intended, fine.
H2. Index coverage gap: sitemap lists 1905 URLs (1743 tr) against ~8.8k exported files; ~483 "discovered, not indexed" is consistent with 1462 /tr/mesafe URLs (1377 pair pages + 85 /sehir) that are near-templated (title/h1/FAQ pattern, ~115-157 KB each, e.g. /tr/mesafe/alacati-istanbul, /tr/mesafe/adana-amasra). Crawl budget/quality, not a technical error. Recommend: keep sitemap limited to pairs with real search demand; strengthen unique content (route stops, fuel cost, seasonal notes) on pairs. Title/description changes on /tr/mesafe: after 2026-12-08.
H3. No /tr/gunubirlik index page: /tr/gunubirlik returns 404 while 78 child pages exist (/tr/mesafe and /tr/havalimani hubs exist, both 200 index). Breadcrumb/hub linking for gunubirlik pages is weaker; add a static hub page (no runtime needed). Title tests on the pages themselves: after 2026-12-08.

## Medium
M1. Security headers incomplete (public/_headers): HSTS, nosniff, X-Frame-Options, Referrer-Policy present on /tr; Content-Security-Policy and Permissions-Policy absent (curl -I /tr, 0 matches). A CSP is hard with AdSense; use Report-Only first. Add Permissions-Policy (camera=(), microphone=(), geolocation=() as appropriate). HSTS preload flag set: ensure all subdomains are HTTPS.
M2. robots.txt is functional but has oddities: `Allow: /*/bolgeler` and `/*/bolgeler/*` are redundant under `Allow: /`; `Disallow: /admin` has no trailing-slash and would also match /administrasyon-style paths (none exist). `Disallow: /*/kayitlerim` is fine. No AI-crawler directives (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, CCBot all default-allowed); decide policy. Remove dead rules for clarity. /llms.txt returns 404 (optional, low value).
M3. Sitemap quality: valid urlset (348 KB, 1905 URLs, 200, well under 50k/50MB limit), all `<loc>` canonical-matching, no duplicates, no trailing slashes/params, all sampled 200. But `<lastmod>` appears to be build-time for many pages (e.g. /tr 2026-11-18 equals /tr/hakkimizda 2026-11-18T10:10:30) and `changefreq`/`priority` are ignored by Google. Use true content-change dates or Google will discount lastmod. Also district pages in sitemap: only 1 sampled path pattern verified (besiktas in sitemap). Verify all district URLs are present.
M4. Duplicate-URL variants resolve cleanly but via 308 not 301: /tr/ -> 308 /tr; /tr/bolgeler/marmara/istanbul/ -> 308 (no trailing slash canonical); /tr/mesafe/ankara-istanbul.html -> 308 to clean URL. Google treats 308 like 301; fine. Case variants: /TR/plaka-kodlari returns 404 (fine, no duplicate).
M5. /tr/yoresel-lezzetler is a very heavy page: 838 KB HTML (ItemList with ~800 items). Under Googlebot limits, but mobile parse cost is high. Paginate or lazy-render below-the-fold sections. City pages 440-550 KB, also large; /tr/bolgeler/marmara/istanbul 737 KB.

## Low
L1. 404 handling is correct: /tr/yok-sayfa, /TR/plaka-kodlari, /sitemap_index.xml, /llms.txt return real HTTP 404 with `noindex` and title "Sayfa Bulunamadi | Yol Defteri". Not soft-404. 
L2. Redirects verified: http://yoldefterim.com.tr/ -> 301 https://yoldefterim.com.tr/ -> 301 https://www (2 hops for apex http; CF single-hop "always use https" + www redirect rule would cut to 1 hop). http://www -> 301 https. / -> 302 /tr (as intended; a 302 on root is acceptable for language routing, consider 301 only if no future locale detection). Redirect rules in _redirects for legacy city-district typos present.
L3. Hreflang on /tr pages is only `tr` + `x-default` self-references (/tr/mesafe/ankara-istanbul, /tr/plaka-kodlari, /tr). Harmless. For /tr/bolgeler/marmara/istanbul/besiktas the tr page does not list the en alternate while /en/.../besiktas (noindex) lists en+tr: non-reciprocal but irrelevant since the en page is noindex.
L4. H1 on /tr/havalimani/antalya-havalimani contains an inline SVG inside the h1 (aria-hidden, accessible text OK). Minor markup noise.
L5. Structured data present and typed correctly: Organization+WebSite (home), BreadcrumbList+TouristDestination+FAQPage (city/district), FAQPage (mesafe, gunubirlik, plaka-kodlari), Airport+FAQPage (havalimani), ItemList (yoresel-lezzetler). /tr/rehberler and /tr/bolgeler hubs have no JSON-LD (add CollectionPage/ItemList or BreadcrumbList). FAQPage rich results are no longer shown for most sites since 2023: low value, but harmless.
L6. Canonicals: 95/95 sampled pages self-canonical with absolute https://www URLs identical to the sitemap loc. og tags present (7-10). No images missing alt in samples. All pages have lang, viewport, single h1.
L7. /ads.txt and favicon return 200. Cache: HTML `max-age=0, must-revalidate`; sitemap `max-age=0`; robots 4h. Fine for static; consider `s-maxage` on HTML via _headers for CF edge cache to improve TTFB.

## Constraints note
All fixes above are static-export or Cloudflare config (_headers, _redirects, build-time sitemap, new static pages); none need a server runtime. Items touching /tr/mesafe/* titles/descriptions or /tr/gunubirlik/* titles: after 2026-12-08.
