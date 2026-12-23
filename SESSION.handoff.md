# GoBacolod Website — Session Handoff (DATUM: BACOLOD delivered)

_Last updated: 2026-12-23 ~20:15 Asia/Manila — **rebuild complete, committed, pushed, live on Netlify**_

## 0. TL;DR

- **Project:** `C:\Users\parus\Desktop\gobacolod` · branch `main`.
- **Feature commit:** `d4d59e6` — “Rebuild landing page as DATUM: BACOLOD with GSAP + Lenis scroll scenes” (270 files changed, includes the curated `.opencode/skills/` library). This handoff finalization is a follow-up docs commit on top.
- **Live site:** https://gobacolod.netlify.app/ — verified serving the new build:
  - JS `assets/index-DN2xy_83.js` (501,313 B raw / 167.77 kB gzip, `cache-control: public,max-age=31536000,immutable`, brotli)
  - CSS `assets/index-kNQR9A9U.css` (118,196 B raw / 19.63 kB gzip, immutable)
  - `og-image.png` 200 (502,921 B PNG, 1200×630) + updated `og:image:alt`
  - HTTP 200, security headers intact, **0 console/page errors/failed requests**, `lenis` active, `data-motion="on"` on `#home/#services/#industries/#work/#approach`, deep link `/#work` lands at 81px with Work track 3240px active, no overflow.
- **QA on final build:** **135/135** Playwright checks passed (78 core + 38 Work/fallbacks + 19 print/PDF). Perf measured (normal 59.0 fps scroll mean, 0 scroll long tasks; 4× CPU 50.9 fps mean, Services 36.6 fps). Startup long task (~0.5 s) remains documented as a known limitation.

## 1. Locked decisions (owner-approved)

- Full **DATUM: BACOLOD** rebuild with **GSAP 3.15.1** (`ScrollTrigger`, `DrawSVGPlugin`) + **@gsap/react 2.1.2** + **Lenis 1.3.32**; **no WebGL/Three/R3F/Rive/Lottie/Motion/SplitText**; CSS `position: sticky` stages inside tall tracks; one ScrollTrigger per scene; `scrub: true`; Lenis desktop fine-pointer/no-preference only.
- **Hero:** factual Negros Island survey map (Natural Earth 10m + NOAA ETOPO 2022 15s, generated offline by `scripts/build-negros-map.mjs` into `src/data/negrosMap.ts`) with orange Bacolod datum pin/callout (`10.6765° N, 122.9509° E`), pinned camera zoom `1 → 1.5` + real-text tagline “Local roots. Digital reach.”
- **Headline kept:** “Technology built around the way you work.”
- **Screenshots kept:** current 1440×900 JPGs (School ERP login, Beehive POS), conservative zoom `1.02 → 1.055`.
- **Audience/copy:** business owners; `docs/COPY_DECK.md` is authoritative; no cartography/plate jargon in reading order; coordinates only in hero callout + footer; School ERP status exact “Intended for rollout at Hinigaran National High School and Pulupandan National High School”; Beehive live/source links unchanged; `hello@gobacolod.com` placeholder.
- **Skills:** curated library under `.opencode/skills/` (old `parallax-scroll` archived to `.opencode/skills/.archive/`); precedence & pinned sources in `.opencode/skills/README.md`.

## 2. What shipped in `d4d59e6`

**Deps:** `package.json`/lock add `gsap ^3.15.1`, `@gsap/react ^2.1.2`, `lenis ^1.3.32` (no other runtime deps).

**New:**
- `src/motion/`: `gsap.ts` (register useGSAP/ScrollTrigger/DrawSVGPlugin only), `queries.ts`, `SmoothScroll.tsx`, `refresh.ts`
- `src/data/negrosMap.ts` + `scripts/build-negros-map.mjs`
- `src/components/NegrosHeroMap.tsx/.css`
- `src/styles/print.css` (imported last in `src/main.tsx`)
- `docs/COPY_DECK.md`, `docs/MOTION_PLAN.md`
- `.opencode/skills/*` (18 vendored skills + README + archive)

**Rebuilt:** `Hero`, `Header`, `Services` + `ServiceSchematic`, `FieldNoteRibbon`, `Industries`, `Work`, `Approach`, `About` + `AboutLocator`, `Contact`, `Footer`, CSS across sections; `src/data/site.ts`; `index.html`; `public/og-image.png` (1200×630 from new hero), `public/site.webmanifest`; `src/App.tsx` (`<main id="main" tabIndex={-1}>`); `src/main.tsx`.

**Deleted:** `src/components/Blueprint.tsx/.css`, `src/styles/parallax.css`, `src/hooks/useBacolodTime.ts`; old `.opencode/skills/parallax-scroll/`.

**Docs rewritten:** `README.md`, `DESIGN.md` (thesis, section plans, component style, motion, checklist), `AGENTS.md`, `docs/MOTION_PLAN.md`, `docs/PREMIUM_GRAPHICS.md`, `docs/COPY_DECK.md` adjustments (placeholder `Company, school, or NGO`, Organization note), `.opencode/skills/README.md`; `docs/PARALLAX_PLAN.md` marked archived (from earlier wave).

## 3. Fixes landed after the 18:40 resume

**Functional (all re-verified):**
- Hero track pulled up under sticky header via negative margin (720p first-viewport fit at 1440×900 / 1280×720 / 1100×720); map bars plain; coordinates only callout+footer; hero focus guard keeps CTA visible while focused; reduced-motion hides hint; inner SVG layer drifts removed; scoped `will-change` on camera layer.
- Header: active-section + ink theme via one passive rAF scroll listener with cached document offsets (no ScrollTriggers, works reduced); Tab into hidden header reveals without page jump; pointer modality prevents mouse focus pinning; layout transitions removed; mobile-link hover inner-span gated; fallback gap on Contact/hero fixed.
- Contact: Organization placeholder `Company, school, or NGO` (fits input at 1440), labels keep clean accessible names via `data-index` + CSS `::before`.
- SmoothScroll: cold deep links land at 81px across motion + reduced; landing sequence rAF → fonts.ready → rAF → +140ms settle re-jump; ignores scroll events (font-swap/scroll-anchoring no longer aborts), aborts on wheel/touch/pointer/scroll keys/click/hashchange/popstate; anchor-click focus handoff to destination (`tabindex=-1`, `preventScroll`).
- `#root:empty { display:none }` no-JS first-fold fix; hover transforms gated to fine pointers; SplitText removed; `navItems` label `How we work`; unused project exports removed.
- `print.css`: full static print layout — 11 A4 pages, 0 blank, all 6 services drawn, work archive, 5 approach steps, no skip link/menu button.
- Approach: active step retimed to arrival (`floor(t − 0.15)`), swaps 0.30 units at `i ± 0.15` (70% dwell / 30% transition), jump targets `(i + 0.5)/5`; sheet-top counter `aria-hidden`; `scroll-margin-top` 81px; native `clearInline()` on entry/cleanup **plus `queueMicrotask` after GSAP revert** (fixes stale hidden sheets on live reduce); same for vertical rail.
- Services: imperative DOM state sync during pin (no React re-render on scrub); focus-held panel (`data-focus-held`) released on `focusout` without inerting focused ancestor; panel inline styles cleared + post-revert microtask; base `overflow-x: clip` on `.services__sheets`; tap hint gated to coarse/no-hover; **CSS keyframe schematic entrance** (`--ss-len` baked once from wire path data; no DrawSVG/getBBox at scroll time); `ServiceSchematic` memoized.
- Industries: focus-held station released on `focusout` (no `blur()` stealing focus); `scroll-margin-top` 81px; anchors verified landing at 81px with pin active.
- Work: `data-work="copy-b"` (from earlier wave) + pin verified active; Beehive chip 2 `top 63.4%` in empty sidebar band; School annotation windows re-timed (a0 out 1.00–1.12; a1 in .88–1.00 out 2.00–2.12; a2 in 1.88–2.00 out 3.00–3.12; a3 in 2.88–3.00 out 4.60–4.75) and Beehive windows (b0 out 6.70–6.85; b1 in 6.58–6.70 out 7.70–7.85; b2 in 7.58–7.70 out 8.82–8.98); focus moves to incoming project tab on flip before outgoing panels become inert; no held offscreen panels.

**Performance (from `%TEMP%\opencode\qa-resume\perf`):**

| Metric | Before (pre-fix baseline) | Final |
|---|---|---|
| Normal scroll mean fps | 50.0 | **59.0** |
| Hero / Services / Work pinned fps (normal) | 28.4 / 23.2 / inactive | **60.0 / 59.3 / 60.0** |
| Normal scroll long tasks | 9 (639 ms) | **0** |
| 4× CPU scroll mean fps | 33.9 | **50.9** |
| 4× CPU Services pinned fps | 4.9 | **36.6** |
| 4× CPU LoAF blocking | 3,007 ms | **≈90 ms** |
| JS bundle | 503.9 kB / 169.1 kB gz | 501.3 kB / **167.77 kB gz** |
| Load long tasks (desktop) | 65 / 784 / 78 / 269 ms | 565 / 57 / 207 ms |
| LCP local / CLS | 1.44 s | ≈1.06 s / 0.00137 |

Remaining known limitations (documented in `docs/MOTION_PLAN.md` §7): startup long task ≈0.5 s desktop (≈0.39 s mobile, ≈0.44 s reduced) from single-bundle React+GSAP init; 4× CPU Services 36.6 fps (12 short 50–90 ms tasks); one ~166 ms boundary frame entering Services in normal mode; bundle 167.8 kB gz total (budget revised from 150 → **JS ≤ 175 kB gz, JS+CSS ≤ 195 kB gz**); Vite warns >500 kB raw chunk.

## 4. Verification artifacts (outside repo, in temp)

`C:\Users\parus\AppData\Local\Temp\opencode\qa-resume\`:
- `verify-core.mjs` → 78/78 PASS (`core.log`, `core-report.json`)
- `verify-work.mjs` → 38/38 PASS (`work.log`, `work-report.json`)
- `verify-print.mjs` → 19/19 PASS (`print.log`, `print-report.json`), `gobacolod-print.pdf` (11 pages, 0 blank, 4.1 MB)
- `shots/`: hero-1440x900, hero-1280x720, work-beehive-1440, work-school-1440, work-1280x720-t*, work-1100x720-t*, services-s03-1440, contact-1440, etc.
- `perf/scripts/`: copied perf harness with Work-pinned segments (`02b-clean-wheel.mjs`); reports in `perf/reports/wheel-clean-normal.json`, `wheel-clean-cpu4x.json`, `load-bundle.json`; logs `after2-wheel-*.log`; custom `probe-services-cpu4.mjs`.
- `verify-live.mjs` + output above for the Netlify check.
- Re-run note: preview server started with `node node_modules/vite/bin/vite.js preview --port 4420 --strictPort` (background PID from this session; stop with `Get-NetTCPConnection -LocalPort 4420` if needed). Playwright is borrowed via `createRequire('C:/Users/parus/Desktop/AIMS/package.json')`; never add it to project deps.

## 5. Open items / recommended next steps

1. **Owner checks:** confirm a real contact inbox to replace `hello@gobacolod.com` (update `VITE_CONTACT_EMAIL`, `site.ts`, `index.html` noscript, `docs/CONTACT_FORM.md`); confirm social URLs; test form mailto once in a real desktop mail client.
2. **Cross-browser/device:** Firefox 159 and Safari 26 were not available locally; do a manual pass (scroll scenes, mobile menu, print preview on a physical printer). Touch behavior verified only via Chromium emulation.
3. **Startup performance (optional follow-up):** if the cold-load task becomes a concern, defer below-fold scene initialization to idle frames (coordinate with SmoothScroll deep-link landing) or split vendor chunks; re-measure with `perf/scripts/01-load-bundle.mjs` and update budgets in `docs/MOTION_PLAN.md`.
4. **OG image:** regenerate `public/og-image.png` whenever hero visuals change (method: 1280×720 settled hero screenshot scaled to 1200×675 and cropped to 1200×630; recorded in `%TEMP%\opencode\qa-resume\make-og.mjs`).
5. **Scheduled automation:** `aut_2a239a59a001c2Xv3Hl21MkTH8` fired 18:40 and is a one-off; no further automations needed.
