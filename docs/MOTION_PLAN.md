# GoBacolod — Motion Plan: DATUM: BACOLOD (as built)

**Status:** Implemented and verified 2026-12-23. Supersedes `docs/PARALLAX_PLAN.md` (archived CSS-only Tier 2 baseline).
**Skills:** `.opencode/skills/README.md` — precedence: project rules + DESIGN + COPY_DECK → `anti-slop-design` → `awwwards-web-design` / `scroll-and-webgl` → `frontend-atlas` + official GSAP/Lenis → `animate`/`choreograph` → `review-animations` / `jury`.

## 1. Concept

**DATUM: BACOLOD — a living survey of real work.** The visitor locates Bacolod on a real map of Negros Island, then scrolls through what GoBacolod builds, who it builds for, proof, how it works, and its local roots. Survey/blueprint language is **visual only**; user copy is plain business-owner language (`docs/COPY_DECK.md`).

## 2. Stack

- **GSAP 3.15.1** (`ScrollTrigger`, `DrawSVGPlugin`) + **@gsap/react 2.1.2** (`useGSAP`, scope, automatic revert) + **Lenis 1.3.32** (MIT). Imported through `src/motion/gsap.ts` and `src/motion/SmoothScroll.tsx`.
- **No SplitText:** headline lines are hand-masked spans; the plugin is not imported or bundled.
- **DrawSVG** is used only for load/enter sequences (hero map coast + callout leader, About poster coast/pin). Services schematics are CSS keyframes (see 4.2).
- **Lenis:** desktop fine pointer + no-preference only; `autoRaf: false`, advanced from `gsap.ticker`, `gsap.ticker.lagSmoothing(0)`, `lerp: 0.1`, `wheelMultiplier: 1`, `smoothKeyboard: false`, `syncTouch: false`, `anchors: true`, `respectReducedMotion: true`. Stopped with `stop()` / `start()` around the mobile menu.
- **Pins:** CSS `position: sticky` stage inside a taller track. Scenes add `data-motion="on"` in their `gsap.matchMedia` branch **before** measuring. No GSAP `pin: true` spacers; no `overflow: hidden` on ancestors (use `overflow: clip`).
- **Gates (`src/motion/queries.ts`):** `MOTION_OK = (prefers-reduced-motion: no-preference)`; `DESKTOP_SCROLL = (min-width: 1025px) and (hover: hover) and (pointer: fine)`; `PIN_STAGE = (min-width: 1100px) and (min-height: 720px) and (hover: hover) and (pointer: fine)`.
- **No WebGL / Three / R3F / Rive / Lottie / Motion / split-text plugin.** No runtime beyond GSAP + Lenis. No custom cursor. No infinite loops. No scroll snap.
- **Visible by default:** CSS contains no hidden start state for copy/controls. GSAP start states are created inside the motion branch before paint. Reduced motion, touch, narrow, print and no-JS render the complete static page.
- **Print:** `src/styles/print.css` (imported last in `src/main.tsx`) collapses every sticky track and lays out all content statically: hero, all six service sheets (fully drawn schematics), industries stations, static work archive, all five approach steps, about, contact, footer. 11 A4 pages, no blanks, no skip link or menu button.

## 3. Tokens & motion grammar

| Role | Value | GSAP / CSS |
|---|---|---|
| UI feedback | 140–240ms | `--ease` / `power2.out` |
| Panel / sheet glide | 520–700ms | `expo.out` / `power3.out` |
| Masked line reveal | 800–1000ms, 70–90ms stagger, spread ≤0.6s | `expo.out` |
| Hero intro + map load | finishes ≈1.48s | `expo.out` / `power2.out` / `power2.inOut` |
| On-screen travel (camera, wipes) | scrubbed to scroll | `power2.inOut` via timeline labels; scrub linear |
| Exits | ~0.6× enter | `power2.in` |
| Scrubbed values | `scrub: true` with Lenis; `ease: "none"` | linear |

CSS tokens (`src/styles/tokens.css`): `--dur-fast 140ms`, `--dur 240ms`, `--dur-slow 520ms`, `--dur-reveal 900ms`, `--dur-intro 1200ms`, `--ease`, `--ease-out`, `--ease-move`, `--ease-exit`; pin layout: `--pin-hero-hold 100svh`, `--pin-services-travel 300svh`, `--pin-industries-travel 200svh`, `--pin-work-travel 260svh`, `--pin-approach-travel 240svh`.

Hover translate/icon nudges (buttons, text links, header/mobile links) are gated under `@media (hover: hover) and (pointer: fine)`; colour/border feedback stays for all pointers. No layout-property transitions.

## 4. Scenes (as built)

### 4.1 Hero — Negros Survey Sheet (`Hero.tsx`, `NegrosHeroMap.tsx`, `src/data/negrosMap.ts`)
- Warm-paper sheet from real Natural Earth 10m land + NOAA ETOPO 2022 15s contours/bathymetry. Light DOM/SVG only.
- Motion stage track: `margin-top: calc(-1 * (var(--header-height) + 1px))` under the sticky header; height `calc(100svh - var(--header-height) + 100svh + 24svh)` → start 0, travel ~1036px at 720p, so the 100svh stage (actions, sheet, scroll hint) fits from scroll 0 on 1440×900, 1280×720, 1100×720. Static/reduced/narrow untouched.
- Load (`MOTION_OK`, skipped when `scrollY > 4`): masked H1 lines → meta/lede/actions/hint settle → sheet/grid/graticule/bathy/context fade → land fill, coast DrawSVG, contours, admin, labels, tile, leader, pin rings/core, callout.
- Pinned (`MOTION_OK` + `PIN_STAGE`): 0–0.3 hold; camera timeline `0.3 → 1.55` animates **only the root `.negromap__map` layer** (`scale 1 → 1.5`, `xPercent 0 → -18.6`, `yPercent 0 → 11.83`, origin 48.95% 25.02%, promo `will-change: transform` scoped to `[data-motion="on"]`). Inner bathymetry/graticule drifts were removed for paint cost. Copy items exit `1.34 → 1.64` (y −28, autoAlpha 0); tagline fades at 1.5 with masked line rise `1.52 → 1.86`; 0.1 rest plateau.
- Focus guard: while focus is inside any `.hero__copy-item` (the CTAs), `onUpdate`/`onRefresh` + focusin/focusout (microtask-debounced) hold copy at `y: 0, autoAlpha: 1` and hold the tagline back; on focus leave the timeline re-renders at its current time. No React state.
- Reduced motion hides `.hero__hint`.
- Map bars are plain: `NEGROS ISLAND · VISAYAS` / `PHILIPPINES`; `BACOLOD · NEGROS OCCIDENTAL` / `NATURAL EARTH · NOAA ETOPO 2022`. Coordinates appear only in the callout and footer.

### 4.2 Services — Six Sheets (`Services.tsx`, `ServiceSchematic.tsx/.css`, `Services.css`)
- Scrub timeline 6 units long; sheets 2–6 `xPercent 100 → 0` over 0.7 units centred on boundaries (`boundary − 0.35`), 0.3-unit dwell each side; active sheet = `floor(progress * 6 + ε)`, switching at each boundary.
- **No React re-render during scrubbing.** `syncActive` updates DOM imperatively: `.is-active`, `aria-selected`, roving `tabindex`, `inert`, `aria-hidden`, `data-focus-held`. React `activeIndex` is only updated in static mode (tab clicks/jumps) and re-synced once when the pinned branch tears down.
- Focus guard: an inactive panel that still contains `document.activeElement` gets `data-focus-held="true"` and stays non-inert, un-hidden and interactive until its `focusout`; a `focusout` listener per panel then releases it and re-applies idle state.
- **CSS schematic entrance** (no DrawSVG/getBBox at scroll time): `Services` bakes each orthogonal wire's length from its `d` attribute into `--ss-len` once at mount (pure path math, no layout reads). Under `.services[data-motion="on"]`, inactive panels hide wires by `stroke-dashoffset: var(--ss-len)` and fade marks; the active panel plays `ss-wire-draw` (700ms), `ss-fade-in` for arrows/rules, `ss-mark-in` for junctions/ticks and `ss-node-in`/`ss-origin-in` for nodes, staggered by `nth-of-type`. Held panels show the landed state. Static, reduced motion and print (no `data-motion`) show the full drawn schematic.
- Layering: `.services__sheets { overflow-x: clip; overflow-y: visible }`; `will-change: transform` on `.service-panel` only under `[data-motion="on"]`; panel focus ring uses `outline-offset: -4px`.
- Teardown: native `clearInline()` strips panel inline styles on entry and cleanup, plus once more in a microtask after GSAP's revert so a live switch to reduced motion cannot flash translated sheets. `setActiveIndex(activeRef.current)` re-syncs the static view.
- Tabs jump to dwell centres `(i + 0.5) / 6` via `lenis.scrollTo(target, { duration: 0.9 })` (native fallback). `services__hint--tap` shows only on coarse/no-hover; desktop static shows neither hint.
- Proof links: S.02 → `#work` (Beehive), S.04 → `#work` (School ERP Suite).

### 4.3 Field-note ribbon (`FieldNoteRibbon.tsx`)
- Decorative `aria-hidden` strip, approved 9 phrases repeated enough for wide screens; scrubbed `xPercent` slide linear with scroll, no loop; static clipped strip below gate/reduced/print.

### 4.4 Industries — Sector Transect (`Industries.tsx/.css`)
- Sticky stage (`+200svh`); scrub 4 units. Station index `clamp(floor(progress * 4 + 0.5), 0, 3)`; active switches at glide midpoints; rail buttons jump to dwell centres (progress `i / 4`, station 4 sharing 75–100%). `scroll-margin-top: calc(var(--header-height) + 1px)` under `[data-motion="on"]` so anchors land below the header.
- Focus: scroll never blurs. A station that still contains focus gets `data-focus-held="true"` (non-inert, no `aria-hidden`, visible); its `focusout` releases and re-applies idle state.
- No orange on sage; rows settle with transform only; reduced/static: four stations stacked with left ink rail (motion below pin gate draws the vertical rail stroke).

### 4.5 Our work — Flat File (`Work.tsx/.css`)
- Sticky stage (`+260svh`); timeline 10 units, linear (`scrub: true`, `invalidateOnRefresh`):
  - **School (0–4.6):** `[imgA, annosA]` scale `1.02 → 1.055`. Module rows highlight at t = 1 / 2 / 3 (`SCHOOL_MODULE_BOUNDS`). Bracket/chip windows: `a0` out 1.00→1.12; `a1` in 0.88→1.00, out 2.00→2.12; `a2` in 1.88→2.00, out 3.00→3.12; `a3` in 2.88→3.00, out 4.60→4.75. Incoming annotation reaches 1.00 exactly as its row highlights.
  - **Wipe (4.6–5.4, active project flips at 5.0):** `plateB`/`copyB` (copy panel carries `data-work="copy-b"`) slide `xPercent 105 → 0`; orange sheet edges fade in 4.56 and out by 5.34.
  - **Beehive (5.4–10):** annotation windows `b0` out 6.70→6.85; `b1` in 6.58→6.70, out 7.70→7.85; `b2` in 7.58→7.70, out 8.82→8.98. Bracket 2 chip `top: 63.4%` sits in the empty sidebar band below Settings/Accounts. Zoom shares the image transform layer.
  - **Handoff (9.0–10.0):** navy sheet edge rises from the stage bottom (`yPercent 101 → 0`).
- Focus safety: removed focus-hold on offscreen panels. `applyState` flips `activeProject` only when the timeline crosses 5.0; if `document.activeElement` is inside the outgoing copy/plate, focus moves synchronously to the incoming project tab (`tabRefs.current[next].focus({ preventScroll: true })`) before React applies `inert` + `aria-hidden` to the outgoing panels. Switcher clicks focus their own tab; jumps land at `segmentStart [0, 5.6]` with 1–2px bias.
- Static archive (`.work__static`) below gate/reduced/print: two articles with real screenshots, exact status sentence, `Open live app` + `View source`.

### 4.6 Approach — Traverse (`Approach.tsx/.css`)
- Sticky navy stage (`+240svh`); scrub 5 units.
  - Linear progress fill/cursor over 5 units.
  - Sheet swaps: duration **0.30** units (`SWAP_DURATION`), half **0.15**, starting at `i − 0.15` (`i = 1..4`), `power2.inOut`; active step = `clamp(floor(t − 0.15 + ε), 0, 4)` — switches on arrival, giving **70% dwell / 30% transition** with a dummy tail holding to t = 5.
  - Marker jump targets: `start + ((i + 0.5) / 5) * (end − start)` → progress .1/.3/.5/.7/.9, mid-dwell.
  - `.approach__sheet-top` is decorative (`aria-hidden`).
  - `scroll-margin-top: calc(var(--header-height) + 1px)` under `[data-motion="on"]`.
- Cleanup: native `clearInline()` removes every inline style from all 5 sheets, ghosts, rail fill and cursor on branch entry and teardown, and again in `queueMicrotask` after GSAP's revert (which would otherwise restore scrubbed start states). Verified: motion → reduce at p≈.48 → motion ×2 leaves all five sheets visible/clean statically and a single clean sheet in the clip after re-entry. The vertical-rail branch (`data-rail="on"`, motion allowed below pin gate and ≤860px) also removes inline styles post-revert.
- Reduced/print: five static columns on a ruled rail (wide), vertical rail below 860px, all content visible.

### 4.7 About — Origin Sheet (`About.tsx`, `AboutLocator.tsx`)
- No pin. Inside `MOTION_OK`: three one-shot `ScrollTrigger.create` (`once: true`): title masked lines; statement + copy settle + principle rules + CTA-row rise; poster coast/contours DrawSVG + islands/labels/pin land. Poster mark drifts ±12px on a scrubbed trigger over its viewport travel. Start states are created only in the frame the trigger fires, so skipped sections remain fully static. Poster also holds the shared Natural Earth/ETOPO geometry.

### 4.8 Contact / Footer
- Contact stays static apart from one-shot entrance inside `MOTION_OK` (`ScrollTrigger.create` once): masked title, brief-panel wipe, intro settle ≤0.8s. Form labels keep clean accessible names; decorative indices come from CSS `::before` with `data-index`. Placeholder `Company, school, or NGO` fits at every width. Footer has no motion.

### 4.9 Header (`Header.tsx/.css`)
- One rAF-throttled passive scroll listener (outside GSAP, works under reduced motion) updates:
  - **Active section indicator** (`aria-current="location"` on the matching nav link; underline on desktop, orange square on mobile; Contact CTA gets the ring state on `#contact`). Last section whose top passed 35% of the viewport wins; footer keeps Contact current.
  - **Ink theme** (`site-header--ink`) while the 40px line sits inside `#approach` or `.site-footer`.
  - Section/band document offsets are cached and re-measured on resize/load/font swap and `ResizeObserver` of `<main>` — no per-frame `getBoundingClientRect`.
- Scroll-motion branch (`MOTION_OK`): condense + hide on scroll down / reveal on scroll up; `Tab` keydown capture reveals a hidden header synchronously before default focus movement (no native scroll-into-view jump); input modality tracked via capture `pointerdown` vs `keydown` so `:focus-within` pinning applies only to keyboard focus. No `margin-bottom`/`min-height` transitions; mobile-link hover nudges an inner span (fine pointers only).

## 5. Global scroll, deep links, focus handoff (`src/motion/SmoothScroll.tsx`)

- One Lenis instance on desktop fine-pointer + no-preference, driven by `gsap.ticker`; `lenis.on('scroll', ScrollTrigger.update)`; cleanup destroys Lenis, removes ticker callback and restores `lagSmoothing(500, 33)`.
- Refresh lifecycle: `document.fonts.ready`, `window.load`, and a `ResizeObserver` on `<main>` (coalesced to one rAF `ScrollTrigger.refresh()`).
- **Cold-load deep links** (`/#work`, `/#contact`, `/#services`, `/#industries`, `/#approach`, `/#about`): after mount the effect lands on the hash target at `top − 81px` (Lenis `scrollTo(top, { immediate: true })` when active, native `window.scrollTo` otherwise). Sequence: first rAF → `document.fonts.ready` → rAF → another jump 140ms later to absorb the web-font reflow → stop. Any `wheel`, `touchstart`, `pointerdown`, scroll `keydown`, anchor click, `hashchange` or `popstate` aborts early. Scroll events are deliberately ignored because font-swap/scroll-anchoring adjustments arrive before the post-font landing. Works in motion and reduced modes; numeric target avoids double-counting `scroll-margin-top`.
- **Anchor focus handoff:** delegated document click listener for same-page `a[href^="#"]` (ignores modified clicks, `defaultPrevented`, `download`, non-`_self` targets, missing targets). Scrolling stays with Lenis/native; the destination receives `tabindex="-1"` if needed and `focus({ preventScroll: true })` synchronously, so proof links, mobile-menu links, footer links and CTAs never drop focus to `<body>` when panels unmount or go inert. Skip link and keyboard activation keep `:focus-visible` outlines; pointer focus on `[tabindex="-1"]` shows no ring.

## 6. Accessibility

- WCAG 2.2 SC 2.3.3 satisfied by `prefers-reduced-motion` gating (no Lenis, ScrollTriggers, pins/scrubs/draw loops under reduce); no autoplay loops (SC 2.2.2 not triggered).
- All controls remain real buttons/links. Inactive panels/stations use `inert` + `aria-hidden`; focus-containing outgoing panels are held interactive until focus leaves; scroll never steals focus.
- One `h1`; descriptive `role="img"` labels on hero map, About poster and each schematic; decorative layers `aria-hidden` + `pointer-events: none`.
- Focus-visible outlines (2px) preserved; `:focus-visible` rings not clipped inside sheets.
- Plain copy in reading order (`docs/COPY_DECK.md`); decorative codes/indices are hidden from AT or drawn via pseudo-elements.
- `#root:empty { display: none }` lets the no-JS `<noscript>` message and email appear in the first viewport.

## 7. Performance & QA (measured 2026-12-23, local Vite preview, headed Chrome 159)

**Bundle (final build)**

| Asset | Raw | gzip |
|---|---|---|
| `dist/assets/index-*.js` | 501.31 kB | **167.77 kB** (single chunk; Vite warns >500 kB raw) |
| `dist/assets/index-*.css` | 118.19 kB | 19.63 kB |
| fonts | 97.9 kB | 4 × woff2, self-hosted; `font-display: swap` |
| work screenshots | 145.1 kB + 157.1 kB | lazy-loaded JPEG, 1440×900 |

Budget revision: the earlier draft target "total initial ≤ ~150 KB gzip" was not met. Shipped budget is **JS ≤ 175 kB gzip (single chunk)** and **JS+CSS ≤ 195 kB gzip**, with no new runtime beyond React 19 + GSAP + @gsap/react + Lenis. Removing SplitText saved ~1.7 kB gzip in the final build; no code-splitting was introduced.

**Scroll pacing** — clean wheel passes, 1440×900, headed Chrome 159, local preview, Work pinned active:

| Segment | Normal (fps / p95 / >50ms frames) | 4× CPU throttle (fps / p95 / >50ms) |
|---|---|---|
| Whole pass | **59.0** / 16.8 ms / 2 | **50.9** / 33.4 ms / 11 |
| Hero pinned | 60.0 / 16.8 / 0 | 57.7 / 16.8 / 0 |
| Gap hero → Services | 42.6 / 33.4 / 1 (one 166.6 ms frame) | 29.3 / 83.4 / 2 |
| Services pinned | 59.3 / 16.7 / 0 | 36.6 / 50.0 / 3 (p99 83.4, max 100.1) |
| Industries pinned | 59.0 / 16.7 / 0 | 36.2 / 66.7 / 4 |
| Work pinned | 60.0 / 16.8 / 0 | 49.6 / 33.3 / 1 |
| Approach pinned | 60.0 / 16.8 / 0 | 50.0 / 33.4 / 0 |
| After Approach (About/Contact/Footer) | 60.0 / 16.7 / 0 | 54.9 / 33.3 / 0 |

- Normal pass: **0 long tasks during scroll**, LoAF blocking 0 ms, CLS during scroll ≤0.0004, ~17 dropped frames estimated (≈1.7%). The single 166ms frame is the Services stage hand-off boundary (first paint of the incoming pinned stage).
- 4× CPU pass: 12 long tasks 50–90 ms (mostly during Services sheet changes, down and reverse), LoAF blocking ≈90 ms total (was 3,007 ms in the pre-fix measurement). Industries at 4× is ~36 fps.
- Previous build baseline for comparison (same harness, pre-fix): normal 50.0 fps mean, Hero 28.4, Services 23.2, Work inactive; 4× mean 33.9, Services 4.9. Current: normal 59.0, Hero 60.0, Services 59.3, Work 60.0; 4× mean 50.9, Services 36.6. Main gains: imperative Services DOM sync (no React re-render per sheet), CSS schematic keyframes replacing DrawSVG/getBBox at scroll time, removal of inner hero SVG layer drifts, scoped layer promotion, header/theme listener without ScrollTriggers.
- **Startup (known limitation):** desktop 1440×900 load long tasks ≈ **565 ms, 57 ms, 207 ms** (LoAF blocking ≈739 ms, max ≈641 ms) against FCP ≈380 ms, LCP ≈1.06 s local, CLS 0.00137; mobile 390×844 emulation ≈390 ms + 107 ms; reduced-motion desktop ≈435 ms + 134 ms. Attribution: initial React 19 render of the one-bundle app plus GSAP scene initialization/ScrollTrigger measurement on the cold main thread. Not scroll-attributable; LCP/CLS pass locally. Remaining headroom would require deferring/defer-splitting below-fold scene setup or route-splitting React/GSAP; not done in this pass and tracked here as a known limitation.
- Verified fallbacks: reduced-motion (fresh + 2× live round-trips in Services, Approach, Work), touch 390×844 (`hasTouch`, no Lenis/data-motion/pins, static archive, stacked approach), 1024×768 desktop static, 1280×720/1100×720 pinned fit for Hero and Work, no horizontal overflow at any sampled width (1440, 1280, 1100, 1024, 768, 390, 360), zero console/page errors.

**Functional QA (Playwright, borrowed from sibling AIMS install; not a project dependency): 135/135 checks passed**

- `qa-resume/verify-core.mjs` — 78/78: hero first-viewport fit at 1440×900/1280×720/1100×720; hero copy/coordinate count; header Tab reveal without scroll jump, hide-on-wheel after mouse nav click, active indicator on `#work`/`#contact`, TOC anchors at 81px; Contact placeholder fit + `getByLabel(exact)` labels; hero focus guard + restore after blur; cold deep links for `#services/#industries/#work/#approach/#about/#contact` under motion and reduced (81px); proof link → focus `#work` + 81px + no overflow; mobile menu links → focus target + menu closed; Services focus hold/release, live reduced toggle with zero overflow frames and cleared inline styles, re-enable clean; 1024 static tap-hint hidden; 390 touch tap-hint visible; Approach pinned, live reduce → all 5 static sheets clean, re-enable clean after two cycles, timing samples at 10 progress points, marker jump mid-dwell, footer anchor offsets for `#industries`/`#approach`; fresh reduced; Industries focus hold/release.
- `qa-resume/verify-work.mjs` — 38/38: Work pin active (`data-motion=on`, 3240px track, archive hidden); module/annotation windows (a0–a3, b0–b2) sampled across 0.5→9.05; Beehive chip at 63.4% inside clip; focus flip Beehive→School moves focus to School tab and makes Beehive inert; switcher focus stays put; switcher jumps; archive status sentence; live reduced round-trip in Work; 1280×720 & 1100×720 pin fit + chip inside clip; 1024 static; 390 touch static; fresh reduced 5 columns; no-JS first fold.
- `qa-resume/verify-print.mjs` — 19/19: print DOM (header static with nav, hero unpinned, 6 service panels visible & drawn, 4 industries stations, work archive + images, 5 approach sheets, ribbon/about/contact/footer, no overflow). Real PDF (`gobacolod-print.pdf`): **11 A4 pages, 0 blank**, all six services, all five steps, both projects + exact School ERP status sentence, hero/about/contact/footer copy, no skip link, single `Open live app`.
- Visual spot checks: hero 1440×900 & 1280×720, Contact 1440, Work School/Beehive 1440, 1280×720, 1100×720, Services S.03 schematic.

## 8. Owner decisions (2026-12-23)

- **Build:** approved full DATUM: BACOLOD rebuild (GSAP + Lenis + sticky scenes + Negros hero map, no WebGL).
- **Hero headline:** keep **"Technology built around the way you work."**
- **Screenshots:** keep current 1440×900 images; conservative zoom/callout metrics.
- **Audience/copy:** business owners; plain language; see `docs/COPY_DECK.md`.
- **Skills:** keep curated skill library under `.opencode/skills/` (old parallax-scroll archived); licenses/sources documented per skill.
- **Open follow-ups:** contact email is a placeholder (`hello@gobacolod.com`, configurable via `VITE_CONTACT_EMAIL`); Firefox/Safari and real devices not tested locally; startup long task as noted above.
