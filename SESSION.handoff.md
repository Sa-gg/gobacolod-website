# GoBacolod Website — Session Handoff

_Last updated: 2026-12-23 (Asia/Manila)_

## Start here

1. Read `AGENTS.md`, `DESIGN.md`, `docs/PARALLAX_PLAN.md` (as built), and `docs/PREMIUM_GRAPHICS.md`.
2. Check `git status -sb` and `git log -3 --oneline` — expect `main` at `683b351` or later and a clean tree.
3. **Current status:** the approved **Tier 2 CSS-only parallax** and the **Full Drawing Set premium graphics** are implemented, verified, pushed, and live on Netlify. No blocking work is pending. Optional follow-ups are listed below (Tier 3 pointer depth, 2× screenshot recapture, Firefox/Safari manual pass).

## Project at a glance

- **Company:** GoBacolod — software solutions studio based in Bacolod, Philippines.
- **Local folder:** `C:\Users\parus\Desktop\gobacolod`
- **GitHub:** https://github.com/Sa-gg/gobacolod-website (`main`, public)
- **Live site:** https://gobacolod.netlify.app/
- **Netlify admin:** https://app.netlify.com/projects/gobacolod (team: `Sa-gg’s team`; site name `gobacolod`; site ID `4b5ba9fa-ac26-4095-85af-9b6b37220b14`)
- **Stack:** Vite 8 + React 19 + TypeScript, hand-authored CSS with tokens, self-hosted Latin WOFF2 fonts (Space Grotesk Variable, Inter Variable, IBM Plex Mono). No UI kit, no Tailwind, no animation or graphics runtime.
- **Hosting:** Netlify linked to GitHub `main` via Netlify’s GitHub App; pushes auto-build with `npm run check` on Node 22 → publish `dist`. `netlify.toml`: SPA fallback, security headers, long-lived hashed-asset cache.
- **Old hosting removed:** GitHub Pages workflow deleted and Pages unpublished. Old commute app on Vercel (`gobacolod.vercel.app`) untouched.

## Current state (completed)

### 1) Tier 2 parallax — CSS-only, 0 KB motion JS (commit `683b351`)

Implemented in `src/styles/parallax.css`, imported after `App` in `src/main.tsx`, documented in `docs/PARALLAX_PLAN.md` and `.opencode/skills/parallax-scroll/PROJECT-NOTES.md`.

- **Five effects:** hero plate separation on exit (`+22 / +6 / −18px`); field-note ribbon between Services and Industries (`−4%` track, 4 repeated groups, `cover 0–100%`); Selected Work mats `+12 → −12px` with screenshots counter-drifting `−8 → +8px` at constant `scale: 1.06` (`cover 10–90%`); Approach progress stroke `scaleX(0 → 1)` (`cover 15–75%`); About poster mark `+10 → −10px` (`cover 0–100%`).
- **Gate:** `@supports ((animation-timeline: view()) and (animation-range: entry))` + `@media (prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine) and (min-width: 901px)`. All animation declarations are inside the gate; static fallback is the complete design.
- **Cross-browser syntax:** `animation: <name> 1ms linear both;` then `animation-timeline` + `animation-range` after it (Firefox needs non-zero duration). Named view timelines only, referenced from their own subject/subtree.
- **Key code fixes baked in:**
  - `.approach { overflow: clip }` (was `hidden`, which would freeze the rail timeline); rail markup is `<div class="process-rail">` → `.process-rail__progress` span → `<ol class="process-rail__list">`; progress span hidden in base CSS.
  - `.blueprint__tile` / `.blueprint__coords` keep their `blueprint-block-in` entrance fades via paired animation lists (`animation-timeline: auto, --hero-exit; animation-range: normal, exit 0% exit 100%`). If their entrance timings change in `Blueprint.css`, update `parallax.css` too.
  - Work plates use `.project-visual__viewport` inside the mat for clipping/border/radius/aspect-ratio; caption top margin `var(--space-s)`; unique timelines `--plate-school-erp`, `--plate-beehive`.
  - Ribbon timeline is on the clipping `.field-note-ribbon` wrapper; `FieldNoteRibbon.tsx` has `aria-hidden="true"` and four groups; copy lives in `fieldNotes` in `src/data/site.ts`.
  - `@media print` disables scroll animations and hides the rail progress.
- **Parallax tokens** in `src/styles/tokens.css` + `DESIGN.md`: `--parallax-hero-far: 22px`, `--parallax-hero-mid: 6px`, `--parallax-hero-near: -18px`, `--parallax-plate: 12px`, `--parallax-plate-image: 8px`, `--parallax-plate-zoom: 1.06`, `--parallax-poster: 10px`, `--parallax-ribbon-shift: -4%`.
- **Owner decisions (2026-12-23):** Tier 2 approved; ribbon copy and Services→Industries placement approved; Full Drawing Set approved; keep two installed skills and only borrow GoogleChrome guidance.
- **No libraries added** (GSAP/Lenis/Motion/Rellax/Locomotive/AOS/ScrollReveal/Rive/Lottie/Spline/three.js rejected). 0 KB JS for parallax. **Tier 3 pointer depth deferred** (design sketch in `PARALLAX_PLAN.md` §6 if ever wanted).

### 2) Premium graphics — “The Drawing Set” (commit `683b351`)

Documented in `docs/PREMIUM_GRAPHICS.md`; rules in `DESIGN.md` (“Print finish & drafting furniture”). Shared tokens in `tokens.css`: grid (24/96px), ink/paper/sage grid alphas, ticks, ghost alphas, `--mark-size`, `--paper-grain`, `--grain-on-ink`.

- **Materials:** static seamless grain tiles `src/assets/textures/paper-grain.svg` (body paper) and `ink-grain.svg` (footer + hero sheet). Softened once after visual QA (`1.8 0 0 0 -1.22` paper, `1.3 0 0 0 -0.95` ink alpha rows). Never animated, never over screenshots/copy.
- **Hero “System Atlas”** (`Blueprint.tsx/.css`): inline SVG 420×300 engraving — two-level grid, construction arcs/axis, zone marks A–D / 1–4, registration target, engraved nodes (`People`, `Records`, `Interfaces`, `Insight`), orthogonal wires with arrow ticks + sage ports, dashed `REVIEW` loop, orange `WORKFLOWS / How work moves` core, `DIAGRAMMATIC — NOT TO SCALE`. Tile (paper, crop ticks, supplied logo) and sage coordinates plate (inset keyline, locator crosshair, ruler strip) remain direct HTML layers using `site.coordinates`. Direct-child hooks & entrance keys/timings preserved. Note: tile logo sizing uses `11.7cqw`; if tile width changes, update it.
- **Services “Plate S.01–S.06”** (`Services.tsx/.css`, new `ServiceSchematic.tsx/.css`): six factual orthogonal flow diagrams (S.01 Build, S.02 Operations, S.03 Platform, S.04 Academic cycle, S.05 Records, S.06 Roadmap), one orange origin node each, uniform 340×270 schematic viewBoxes, `<figure role="img" aria-label=…>`. Panel has `SERVICE / S.0x` + `DWG S.0x / 06`, container-query body (copy + schematic side-by-side in wide panels, stacked in narrow), container-clipped decor layer with corner ticks, desktop ruler, ghost `S.0x`. All tab a11y/keyboard behavior and `service-panel-in` animation unchanged.
- **Industries “Sector Transect”** (`Industries.tsx/.css`): faint two-level sage grid, measured baseline with ink station squares + `ST. 01`–`ST. 04` labels, tick-footed column separators, bottom coordinate ruler from `site.coordinates`. No icons/cards, no orange on sage.
- **Selected Work mounted prints** (`Work.tsx/.css`): static plate headers outside the moving mat (`PLATE 01 / FEATURED BUILD` + `GB–W–01`; `PLATE 02 / SELECTED BUILD` + `GB–W–02`) aligned with kickers; corner crop marks on mats via pseudo-elements; module indices `01–04` (`aria-hidden`); labelled Status block (`Status` + exact rollout sentence, orange square); real screenshots/copy/links untouched.
- **Approach Process Sheet** (`Approach.tsx/.css`): ghost `01`–`05` numerals behind steps (shrink on vertical rail ≤860px), sheet corner crop marks in outer margins, ruler tick strip above rail; shared ink grid tokens; all parallax hooks/base rail geometry unchanged.
- **About Survey Sheet** (`About.tsx/.css`, new `AboutLocator.tsx`): poster aspect `520/360`, `overflow: clip`, `container-type: inline-size`, grid, keyline, 8 corner crop ticks, `SURVEY SHEET / GB–A / 01`, small riso registration target on sage-tint (decorative ring only; not on the logo), coordinates from `site.coordinates`. **Negros Island outline** derived from Natural Earth `ne_10m_land.geojson` (public domain; simplified 200→123 vertices, ε=0.003°), equirectangular projection `x = 150 + (lon−123)·cos(10°)·121`, `y = 148 − (lat−10)·121`; Bacolod projects to `(144.1, 66.1)` inside the NW coast; graticule 123°E, 10.5°N, 9.5°N; quarter-degree neatline ticks; labels `NEGROS ISLAND`, `BACOLOD`, `PHILIPPINES`, `LOCATOR — NOT FOR NAVIGATION`. Supplied mark untouched, ±10px parallax drift with 6px clearance at +10px, verified across 280–520px sheet widths with container-query compaction. Poster keeps one `role="img"` label.
- **Contact Project brief docket** (`Contact.tsx/.css`): crop ticks at panel corners (6px outside border, inside gutter), full-bleed inner top strip (`PROJECT BRIEF`, `GB–C–01` aria-hidden, `* REQUIRED`), decorative field indices `01–05` inside labels (AX names verified clean), desktop-only vertical ruler ≥760px, larger email `clamp(--step-2, 2vw + .8rem, --step-3)` with safe wrap. Form behavior, ids/names, validation, mailto helper, live status, copy/links unchanged.
- **Footer engineering title block** (`Footer.tsx/.css`): coordinates interpolated from `site.coordinates`; static ink grain + top ruler strip; title-block cells `STUDIO`, `LOCATION`, `COORDINATES`, `SHEET` (`GB–01 / Rev. 2026`) + 5-swatch palette calibration strip (`aria-hidden`); slim folio row with © year, place, Back to top. Light logo lockup/nav/social links unchanged; static.

### 3) Installed skills (unchanged)

- `.opencode/skills/frontend-design/SKILL.md` — Anthropic Frontend Design.
- `.opencode/skills/parallax-scroll/SKILL.md` — from `Intense-Visions/harness-engineering` commit `daf9bd8aa68a2bf9b2182d726d80dfcaf4468825`, MIT. `PROJECT-NOTES.md` updated 2026-12-23 with implemented status, gate/syntax/overflow/WCAG/print/current Baseline + engine threading facts; `SOURCE.md` + `LICENSE.txt` present.
- `.opencode/skills/README.md` notes GoogleChrome `modern-web-guidance` was borrowed as reference only (not installed). Do not add a third overlapping motion skill.
- Available skills/research artifacts from this session live **outside** the repo: `%TEMP%\opencode\parallax-qa-v2.mjs` (QA harness), `premium-visual-qa.mjs`, `detail-shots.mjs`, `a11y-check.mjs`, screenshots under `%TEMP%\opencode\premium-qa-final\`, `qa-out-final2\`, `detail-qa\`, `a11y-qa\`, `bp-atlas-qa\`. They borrow Playwright from `C:\Users\parus\Desktop\AIMS` — **not a project dependency**.

### 4) Prior completed work (still current)

- **Branding:** supplied logo processed into transparent PNGs in `src/assets/brand/` (full color + light variants); palette tokens: navy `#0E1D3E` ink, orange `#FF6600` accent, paper `#F5F3EE`, sage `#A8B6A1`, stone; favicon/app icons and `public/og-image.png` generated earlier. Do not recolor/redraw the mark or substitute live text.
- **Selected Work:** only two owner-approved projects — School ERP Suite (featured; EnrollPro, AIMS, ATLAS, SMART; **intended for rollout** at Hinigaran National High School and Pulupandan National High School — never claim live/deployed there) and Beehive (secondary; live https://beehive-pwa.netlify.app, source https://github.com/Sa-gg/beehive-pwa). Removed projects (Parfly, old commute app) must not be re-added without approval.
- **Social links (shared `socialLinks`):** LinkedIn https://www.linkedin.com/company/gobacolod/ · Facebook https://www.facebook.com/profile.php?id=61597746277705 · GitHub https://github.com/Sa-gg. Live 200 verified earlier.
- **Contact form:** frontend-only `mailto` flow via `src/lib/mailto.ts`; native validation; `aria-live` status; no server/storage. **`hello@gobacolod.com` is still a configurable placeholder** (`VITE_CONTACT_EMAIL` / fallback in `site.ts`, `index.html`, docs). Integration requirements in `docs/CONTACT_FORM.md`.
- **Metadata/hosting:** canonical/OG/JSON-LD/robots/sitemap all use `https://gobacolod.netlify.app/`; update together if a custom domain is attached.

## Verification completed (2026-12-23)

- **`npm run check`:** passes — TypeScript, oxlint, production build (output `dist/`; final bundle ~277.6 kB JS raw / 83.9 kB gzip, ~76.2 kB CSS raw / 13.3 kB gzip, mostly fonts/images + inline SVG/inlined grain data URIs; no runtime deps added).
- **Parallax QA harness** (`%TEMP%\opencode\parallax-qa-v2.mjs http://localhost:4420/`): **PASS 151 | FAIL 0 | WARN 50** (warnings are expected `animation-duration: 0.001s` from the Firefox-safe `1ms` duration). Modes: fine-pointer motion at 1440/1100/1024/901 + 200% zoom (960 CSS); reduced motion at 1440/1100/1024/901; touch/coarse at 1440/1024; 900/768/390/360; 400% zoom (360 CSS). Checks: subject/timeline binding, linear progress→transform values, plate image effective scale 1.06, rail stroke states, `scrollWidth === clientWidth` throughout, `scrollHeight` across modes, focusable-set equality.
- **Visual QA** (`premium-visual-qa.mjs`, Chromium via AIMS Playwright): 1440, 1100, 1024, 768, 390, 360 — **0 console errors**, `scrollWidth === clientWidth` at sampled scroll positions, no non-fixed offenders, focusables constant at 50; full-page + section screenshots reviewed. All six service panels clicked and screenshotted (749×782–847 at 1440; schematic 243×259; panel `aria-labelledby` updates; ArrowDown/End roving focus verified). Contact AX names verified through CDP (`Full name *`, `Organization (optional)`, `Email *`, `What do you need help with? *`, `What are you trying to solve? *`). Figures expose three `role="img"` labels (hero atlas, active service schematic, About poster).
- **Motion/a11y behaviors:** live reduced-motion toggle sets all parallax `animation-name: none`, timeline `auto`, hides progress, `scroll-behavior: auto`, then re-enables; touch/mobile carries no parallax animations; print emulation shows animations `none`, progress hidden, no overflow (PDF generated at `%TEMP%\opencode\a11y-qa\print.pdf` — inspect visually once if print matters). Mobile menu opens dialog, focuses Close, Escape closes and returns focus to toggle, body overflow restored. `#contact` anchor lands at `top ≈ 81px` below the 80px sticky header.
- **Live Netlify deploy verified after push (`683b351`):** https://gobacolod.netlify.app/ returns 200 with new hashed CSS/JS, `parallax-hero-far` active at 1440, ribbon groups = 4, System Atlas + locator present, zero console errors, images lazy-load successfully after scroll, `scrollWidth === clientWidth`. (Netlify deploy finished within seconds.)
- **Not verified locally:** Firefox 159 and Safari 26 (browsers not installed); real-device performance trace / Layers peak; manual print preview; real email-client handoff from the contact form.

## Optional follow-ups / open items

- **2× screenshot recapture (optional):** current `src/assets/work/school-erp-login.jpg` and `beehive-pos.jpg` remain original 1440×900 JPGs; recapture from the real products at 2× and consider lossless/near-lossless WebP (UI text) or AVIF (photographic), updating `<picture>` in `Work.tsx` if added. Never fake/upscale UI or invent data.
- **Tier 3 pointer depth (deferred):** only if real-device review says Tier 2 feels too still. Use the separate `translate` property on `.blueprint__panel/coords/tile` with a small `usePointerParallax` hook (one passive `pointermove` on `.hero`, rAF-batched CSS vars, same media gate, reset on leave/blur/unmount). Scroll animations currently animate `transform`, so `translate` composes. Do not add a library.
- **Cross-engine manual pass:** Firefox 159+, Safari 26+ (and iOS Safari) — check hero sheet legibility, Services schematics, About survey sheet, parallax motion, and print. Safari 26.0–26.3 / Firefox `view()` run on main thread; no compositor-everywhere claims.
- **Owner confirmations before launch:** contact inbox; final copy unchanged for School ERP rollout wording; social links live; manual `mailto` check; if custom domain attached, update canonical/OG/JSON-LD/robots/sitemap/site.ts together.
- **QA harness is temp-only:** if class hooks change (e.g., `.field-note-ribbon`, `.project-visual__viewport img`, `.process-rail__progress`), update its `EFFECTS` config. Do not add Playwright to the repo dependencies.

## Useful commands

```powershell
cd C:\Users\parus\Desktop\gobacolod
npm install
npm run dev          # local dev
npm run check        # typecheck + oxlint + production build
npm run preview -- --port 4420 --strictPort   # preview dist (4173 often occupied)
git status -sb
git log -5 --oneline
# Parallax QA (borrowed Playwright from sibling AIMS; run preview on 4420 first)
node "$env:TEMP\opencode\parallax-qa-v2.mjs" http://localhost:4420/ "$env:TEMP\opencode\qa-out"
$env:PW_CHANNEL = "chrome"   # optional: use system Chrome 159
node "$env:TEMP\opencode\premium-visual-qa.mjs" http://localhost:4420/ "$env:TEMP\opencode\premium-qa-final"
node "$env:TEMP\opencode\detail-shots.mjs"
node "$env:TEMP\opencode\a11y-check.mjs"
```

## Recent commits

- `683b351` Add Tier 2 CSS parallax and Drawing Set premium graphics (live-verified on Netlify)
- `79750d7` Add session handoff notes
- `26ca0d7` Update social links to GoBacolod company pages
- `3a7464d` Document Netlify deployment verification
- `53c5652` Switch hosting from GitHub Pages to Netlify
- `b84858f` Add school ERP project, brand logo, and parallax plan

## Operational notes / guardrails

- **Do not** claim School ERP Suite is live/deployed at the two schools; only “intended for rollout”.
- **Do not** publish private repo URLs, Tailscale hosts, API keys, test accounts, or learner data. Only two approved projects appear in Selected Work.
- **Do not** add libraries/runtimes or ad-hoc scroll effects outside `docs/PARALLAX_PLAN.md`. Keep scroll motion gated, transform-only, non-moving copy, static Contact/Footer, no loops.
- **Do not** set `overflow: hidden` on ancestors of timeline subjects (use `clip`); never add `overflow-x: hidden` to `html/body/#root/main`.
- **Do not** add raw hex colors/ad-hoc type/spacing outside tokens (local alpha vars for ink/paper alpha follow existing convention). Orange never as text on paper or anywhere meaningful on sage.
- **Do not** place grain/ticks over real screenshots, body copy, or the supplied logo mark; all decorative graphics `aria-hidden`/pseudo-elements and `pointer-events: none`.
- Auth already exists: GitHub credential helper; Netlify CLI (`netlify-cli/27.31.0`) logged in via `%APPDATA%\netlify\Config\config.json`. Never print/copy tokens into the repo or chat.
- Temp/test artifacts live outside the repo under `%TEMP%\gobacolod-reference\` and `%TEMP%\opencode\` (not committed).
