# Agent readiness: www.yoldefterim.com.tr (checked 2026-11-25)

Scope: analysis only, no site code changed. Static Next.js export on Cloudflare Pages.
Most items below are optional for a travel guide; nothing here is a defect that blocks agents.

## Lighthouse Agentic Browsing
- Result: NOT AVAILABLE. PageSpeed Insights returned HTTP 429 (daily quota, no API key
  configured) for mobile and desktop on /tr and /tr/mesafe/ankara-istanbul.
- No local Lighthouse install was found (no `lighthouse` binary, none in node_modules), and
  lighthouse_agentic.py only reads PSI or a saved JSON (`--from-json`). No X/N fraction is
  reported rather than guessing one.
- To close the gap: add a Google API key (`/seo google setup`) and re-run, or save a local
  Lighthouse JSON and pass it with `--from-json`.

## Agent-UX heuristic (separate from Lighthouse; status: complete)
| Page | Score | Landmarks | Buttons | Links | Unnamed interactive |
|---|---|---|---|---|---|
| /tr | 96/100 | 12 | 9 | 164 | 0 |
| /tr/mesafe/ankara-istanbul | 96/100 | 13 | 24 | 87 | 0 |
- Both pages: a11y tree present, 0 div-onclick widgets, 0 unnamed interactive nodes.
- Both pages: 1 input without an accessible label (-4 each). The scripts do not say which one;
  likely the search box or a calculator field. Needs a manual look.

## Critical
None.

## High
None.

## Medium
1. One unlabeled input on each audited page (home and route page).
   Evidence: agent_ux_check `inputs_without_label: 1` on both; `inputs_without_aria: 2` on /tr and
   5 on the route page. Fix: add a `<label>` or `aria-label` to the search box and each fuel
   calculator field (price, consumption, etc.), so agents and screen readers can name them.
   This is also a plain accessibility win. Works on a static site (build-time markup).
   I did not verify which element is unlabeled, nor the region/city navigation semantics beyond
   the counts above (164 real links on /tr, all named).

## Low (optional)
2. No Content-Signal line in robots.txt. Draft/preference only (Cloudflare Content Signals
   Policy, checked 2026-09-23); Google does not act on it. Optional: add
   `Content-Signal: search=yes, ai-input=yes, ai-train=no` per your policy. Static file edit.
3. No named AI-agent groups in robots.txt. All agents fall into `User-agent: *` (Allow: /).
   Fine if you want everyone allowed. Add named groups only if you want to treat training
   crawlers differently from search/user agents.
4. No /llms.txt (404, also /llms-full.txt). Lighthouse drops the audit from the fraction when
   absent; publishing a valid one would add a counted pass. Community proposal, no confirmed
   ranking or citation effect. A static `public/llms.txt` (H1, `>` summary, Markdown links to
   /tr, /tr/bolgeler, /tr/mesafe) is enough.
5. No Markdown delivery (no `.md` siblings, no `rel=alternate type=text/markdown`, no
   `Vary: Accept`). Opportunity only. Content negotiation needs a server runtime, so on a static
   host the only feasible form is build-time `.md` files plus an alternate link; skip unless
   cheap.
6. WebMCP (W3C Community Group draft, not a standard; WebKit opposes; checked 2026-09-23): 0
   registerTool call sites, 1 form, 0 annotated. Optional experiment: expose the fuel calculator
   as a tool via client-side script. Static-compatible but low value now.
7. No /.well-known documents: api-catalog, oauth-*, agent-card.json, ucp, ai-catalog.json (draft
   proposal), mcp, security.txt all 404. Correct for a site with no API or agent endpoints.
   Only security.txt is a general good practice (static file, Low).

## Passing / informational
- Server rendering: pass, 827 words visible without JavaScript on the home page.
- robots.txt: reachable (200, 2 groups). Mediapartners-Google allowed; `*` allows all except
  /admin, /api/, /*/kayitlerim, search-query URLs. Sitemap declared.
- Unknown URLs return a real 404 (no soft-404).
- Cloudflare is not blocking AI agents: GET /tr with UAs containing GPTBot, ClaudeBot,
  PerplexityBot, Google-Extended, ChatGPT-User and Claude-User each returned HTTP 200 (plain
  curl, UA string only; this does not prove behaviour for real vendor IP ranges or a
  dashboard-level "Block AI bots" setting, which should be confirmed in the Cloudflare dashboard).
  The user did not authorize the full `--ua-matrix` test; only this single-request spot check ran.
- Response headers: no Content-Signal header, no Link alternate headers.

## Access policy (as published today)
- Training crawlers: allowed (no named group, falls to `*` Allow /; no ai-train signal).
- Search crawlers: allowed.
- User-triggered agents: allowed. Documented vendor behaviour: Claude-User honours robots.txt;
  ChatGPT-User may not apply it; Perplexity-User and Google-Agent generally ignore it.
  robots.txt therefore is not a control for user-triggered agents.

## Standards status notes (vendor-matrix checked 2026-09-23)
WebMCP: W3C CG draft. Content-Signal: Cloudflare policy + IETF draft, preference only.
ai-catalog.json: draft proposal. llms.txt: community proposal. Web Bot Auth: draft, not tested.

## Sandbox
No browser-sandbox warning observed in the Agent-UX run.

## Priority summary
Medium: label the unlabeled inputs. Low: Content-Signal, llms.txt, security.txt, optional
WebMCP/Markdown. Re-run Lighthouse once a PSI key is available.
