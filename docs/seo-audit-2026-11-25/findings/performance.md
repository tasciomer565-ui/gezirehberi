# Performance / Core Web Vitals - yoldefterim.com.tr (2026-11-25)

Method: Lighthouse 12 (local Chrome headless, mobile emulation, simulated Slow 4G + 4x CPU), one run per URL, no cookie consent (no AdSense). Lab data only; no CrUX/PSI key configured. Single runs vary +/-5 points. Analysis only, no code changed.

## Results

| URL | Score | LCP | LCP element | TTFB / delay / load / render | CLS | TBT |
|---|---|---|---|---|---|---|
| /tr | 80 | 5.1s | hero `<p>` text | 0.73 / 0 / 0 / 4.35s | 0 | 20ms |
| /tr/bolgeler/marmara/istanbul | 73 | 6.6s | Wikimedia img (Bosphorus Bridge, 960px, 162KB) | 0.73 / 1.66 / 2.50 / 1.72s | 0 | 100ms |
| .../istanbul/besiktas | 79 | 5.2s | Wikimedia img (Ortakoy Mosque, 145KB) | 0.73 / 1.16 / 2.19 / 1.15s | 0 | 90ms |
| /tr/mesafe/ankara-istanbul | 87 | 3.9s | intro `<p>` text | 0.73 / 0 / 0 / 3.15s | 0 | 20ms |
| /tr/gunubirlik/izmir | 88 | 3.7s | intro `<p>` text | 0.73 / 0 / 0 / 3.00s | 0 | 10ms |
| /tr/havalimani/antalya-havalimani | 88 | 3.7s | intro `<p>` text | 0.72 / 0 / 0 / 3.00s | 0 | 20ms |

FCP is 1.8s on every page (2.3s on Istanbul). No page passes the 2.5s LCP lab threshold. CLS is 0 everywhere, TBT is low.
Trend vs 2026-11-18: Istanbul 75 -> 73, LCP 6.2s -> 6.6s (no improvement, within noise). Load delay is still 1.7s.

## Critical

1. City/district hero images are the LCP and are slow (Istanbul 6.6s, Besiktas 5.2s).
   - Image comes from upload.wikimedia.org: a third-party origin (extra DNS/TLS/connection) with no preload.
   - Load delay 1.2-1.7s: the browser finds the image late, after CSS and HTML parsing. Load time is 2.2-2.5s for 145-162KB.
   - Lighthouse's `prioritize-lcp-image` and `lcp-lazy-loaded` audits pass, so the image is not lazy and is flagged eager. Loading starts late because of the cross-origin connection and the render-blocking CSS.
   - Fix: self-host (copy into /public at build time) a 640-768px AVIF/WebP of each hero, served from the same origin on Cloudflare Pages with long cache. Add `<link rel="preload" as="image" imagesrcset imagesizes fetchpriority="high">` in the page head. If self-hosting is not possible, at least add `<link rel="preconnect" href="https://upload.wikimedia.org" crossorigin>`.
   - Choose `sizes` for a ~390 CSS px viewport. On DPR 1.75 the browser picks 960px; a 640px candidate is enough for a mobile hero.

## High

2. Text LCP pages have 3.0-4.4s render delay (home 5.1s, others 3.7-3.9s) with TTFB only 0.73s and no resource load.
   - The `render-blocking-insight` audit flags two CSS chunks in `<head>` (`/_next/static/chunks/*.css`).
   - Fix: reduce and inline critical CSS (Next `experimental.inlineCss` or similar, check the docs in node_modules/next/dist/docs for this version), split non-critical CSS, and drop unused Tailwind output.
   - Check web fonts too: a `font-display: swap` fallback and a preloaded woff2 shorten the text render delay.
3. Home page weight is 2.58MB, mostly images. `uses-responsive-images` reports 1.4MB savings and `modern-image-formats` 814KB.
   - Several Wikimedia JPEGs of 140-311KB, plus one 1280px image of 755KB (Mount Nemrut), load on the home page.
   - Fix: self-host and resize them to the displayed size (about 400px wide for cards), convert to WebP/AVIF, and lazy-load every card below the first screen.

## Medium

4. Unused JavaScript is 80-94KB on every page (about 0.43-0.45s estimated savings). Review third-party and client-component bundles; move non-interactive parts to server components so they are not hydrated.
5. TBT 90-100ms on the Istanbul/Besiktas pages is higher than the other pages. It is still good, but suggests heavier client-side hydration (maps, lists). Defer non-critical widgets until idle or visible.
6. Server response is 0.72-0.73s on every page (Lighthouse flagged 359ms savings on the airport page). It is near the 0.8s limit. Confirm Cloudflare Pages cache hits (check `cf-cache-status`), and Brotli compression for HTML.

## Low

7. `modern-image-formats` savings of 60-144KB on the district and city pages come from the same Wikimedia JPEG heroes (covered by item 1).
8. Cross-check with CrUX/PSI field data once enough traffic exists. Lab results here are simulated throttling and tend to be stricter than real devices.

## Risk: AdSense auto ads (enabled 2026-11-25)

- Ads load only after cookie consent, so these lab runs show no ad effect. Consenting users can behave differently.
- CLS risk: auto ads inject in-page ads, anchor and vignette formats, and can push content down. Today's CLS of 0 is not evidence about consenting visits.
- LCP/INP risk: the AdSense script adds main-thread work and network contention after consent. TBT and INP may rise on heavy pages. It should not hurt LCP when injected after consent, but can delay late interactions.
- Mitigations without a server runtime: set a `min-height` on any containers where ads will appear, limit the auto-ad formats (disable anchor/vignette if CLS shows up), and exclude the top of the page (above the hero) from ad placement.
- Next step: measure with consent granted (Lighthouse with a pre-set consent cookie or localStorage value) and track the CrUX CLS for 28 days after launch.
