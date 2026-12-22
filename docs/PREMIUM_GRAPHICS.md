# GoBacolod — Premium Graphics: “The Drawing Set”

**Status:** Implemented, 2026-12-23  
**Design authority:** `DESIGN.md` (visual thesis, Print & drafting furniture, section plans)  
**Related:** `docs/PARALLAX_PLAN.md` (the five scroll-linked effects and QA harness)

## 1. Direction

The site is presented as one coordinated drawing set on warm print stock, not a generic SaaS landing page. Every section uses the same drafting language — blueprint grids, crop/registration marks, rulers, plate/folio labels, factual schematics, ghost catalogue indices — with the supplied logo artwork and real product screenshots as the only brand/credibility anchors.

Research sources for the direction included civic wayfinding manuals (SBB, WalkNYC, PANYNJ), editorial/technical studio sites (Standards Manual, Order, the print-furniture work of *Charlie*), and technical drawing conventions (ISO 128 / ASME Y14.2 distinction between solid primary flows and dashed secondary/feedback links). No live animation libraries, graphics runtimes, or stock graphics were added.

## 2. Shared materials (foundation)

Defined in `src/styles/tokens.css`, documented in `DESIGN.md`, applied through component CSS:

| Token group | What it does |
|---|---|
| `--grid-minor` (24px), `--grid-major` (96px) | Two-level blueprint module used across ink, sage-paper, and paper plates |
| `--grid-ink-minor/major`, `--grid-paper-minor/major`, `--grid-sage-minor/major` | Alpha-correct grid rules per surface |
| `--tick-paper`, `--tick-ink`, `--tick-sage` | Crop marks, ruler ticks, registration furniture |
| `--ghost-paper`, `--ghost-ink`, `--ghost-sage` | Oversized watermark numerals / catalogue codes (≤ `--step-7`, decorative only) |
| `--mark-size` (10px) | Crop-mark leg length |
| `--paper-grain`, `--grain-on-ink` | Static seamless grain tiles (`src/assets/textures/paper-grain.svg`, `ink-grain.svg`) |

**Paper grain:** two tiny baked SVG tiles using `feTurbulence` + `feColorMatrix`, applied as static repeating `background-image`s (`--paper-grain` on `body` paper; `--grain-on-ink` on the footer and the hero sheet). They are rasterised once per tile, never animated, never live filters over content, and never placed over real screenshots. Both were softened after first visual QA (paper alpha row `1.8 0 0 0 -1.22`; ink `1.3 0 0 0 -0.95`).

**Furniture discipline:** one corner-tick treatment per plate; one registration target per screenful; ruler strips only where they measure something (hero sheet, coordinates plate, Services panel at ≥ 1181px, Approach rail, Contact panel at ≥ 760px, Footer top edge, Industries footer). All decorative marks are `aria-hidden` / pseudo-elements, `pointer-events: none`, and never look like controls. Orange on sage is never used; the About riso target sits on sage-tint and keeps the pin itself navy.

## 3. What was built

### 3.1 Hero — “System Atlas” (`Blueprint.tsx`, `Blueprint.css`)
- Ink sheet replacing the former CSS-box diagram; inline SVG 420×300 drawing scaled uniformly inside the existing footprint (`max-width: 32.5rem`, aspect `520/600`, `container-type: inline-size`).
- Two-level grid, inset keyline, crop ticks, zone marks A–D / 1–4, registration target with orange centre dot, bottom note `DIAGRAMMATIC — NOT TO SCALE`.
- Faint compass-sweep construction arcs and radius-tick axis centred on the core (behind everything).
- Four engraved node blocks (`People`, `Records`, `Interfaces`, `Insight`) with codes `01–04`, titles, and meta; orthogonal 1px wires with rounded elbows, mid-run arrow ticks, sage port/junction dots; dashed `REVIEW` feedback loop from Insight back to the core.
- Brand-orange `WORKFLOWS / How work moves` core (navy text, same modest footprint), plus footer/header bars and coordinates from `site.coordinates`.
- Paper logo tile and sage coordinates plate (with inset keyline, crosshair locator, ruler-tick strip) stay as direct HTML layers; supplied mark untouched.
- One `role="img"` label on the figure; inner SVGs/layers `aria-hidden`, `focusable="false"`, `pointer-events: none`.
- Preserved entrance keys/timings (`blueprint-in`, `blueprint-block-in`, `blueprint-wire-in`) and direct-child hooks for `parallax.css`; no looping animation.

### 3.2 Services — “Plate S.01–S.06” (`Services.tsx`, `Services.css`, `ServiceSchematic.tsx/.css`)
- Each service panel carries its own factual orthogonal flow schematic, built from that service's copy/deliverables:
  - **S.01 Build flow:** Discovery & architecture → Data model → Interface → Integrations, with Ongoing development alongside (origin 01).
  - **S.02 Operations flow:** Sales / Inventory / Purchasing → One connected system (role-based access & approvals) → POS & branch operations → Operations & management reporting (origin 02).
  - **S.03 Platform flow:** Customers / Partners / Staff → Portal or platform → Booking, ordering & payment → Admin controls (origin 02).
  - **S.04 Academic cycle:** Admissions → Enrollment → Learning (LMS) → Records, grades & attendance → Portals (origin 02).
  - **S.05 Records flow:** Paper forms + Shared drives → Structured records (clear ownership) → Approvals & audit → Reports (origin 03).
  - **S.06 Roadmap flow:** Existing tools + manual steps → Integration & migration → Automated workflow & notifications → Roadmap (origin 03).
- Shared schematic system: 340×270 viewBoxes, 1px non-scaling strokes, ink node fills, paper text, sage junction dots, one orange origin node per diagram (< 10% area), mono codes/tags; figure header `FIG. S.0x` + flow name + `Origin / Junction` legend; `<figure role="img" aria-label>` describing the full flow, inner SVG hidden from AT.
- Panel upgrades: top bar `SERVICE / S.0x` and `DWG S.0x / 06`; container-query two-column body (`copy` + schematic) that stays side-by-side in wide panels and stacks the schematic below the description at narrow panel widths (≤ ~530px content); details/foot unchanged; container-clipped decor layer holds corner ticks, desktop ruler strip, and a low-alpha ghost code with crop ticks.
- All tab semantics, IDs, `aria-selected`, roving focus, Arrow/Home/End keys, panel remount and `service-panel-in` animation preserved.

### 3.3 Industries — “Sector Transect” (`Industries.tsx`, `Industries.css`)
- Sage band gets a faint two-level ink-alpha grid.
- Measured 1px ink-alpha transect baseline with a 7px ink station square and mono `ST. 01`–`ST. 04` labels at each column start.
- Existing BIZ / EDU / NGO / GOV code + short label row retained with full-contrast labels; column separators drop from the baseline and end with 5px tick feet.
- Bottom coordinate ruler strip (container-width, `24px` minor / `96px` major ticks) with `site.coordinates` and “Bacolod, Philippines”; wraps cleanly at mobile. No icons, no cards, no orange on sage.

### 3.4 Selected Work — mounted prints (`Work.tsx`, `Work.css`)
- Static plate header above each mat (`PLATE 01 / FEATURED BUILD` + `GB–W–01`; `PLATE 02 / SELECTED BUILD` + `GB–W–02`) aligned on the baseline row with the text kicker; hairline rule; wraps at small widths.
- Mat gets corner crop marks via `::before`/`::after` (10px L-brackets, `--tick-paper`) inset from the viewport by `--visual-pad` minus 12px; marks drift with the mat, while headers/captions/copy stay fixed.
- Screenshot remains untouched, full color; viewport owns the thin navy border, radius, aspect-ratio, and `overflow: clip`.
- Featured modules get decorative `01–04` indices (`aria-hidden`); rows use a 3-column grid that restacks at ≤ 560px.
- Rollout status becomes a labelled block: orange square + mono `Status` label on a hairline, then the exact sentence unchanged.
- Parallax hooks unchanged: `.project-visual--school-erp` / `.project-visual--beehive` → `.project-visual__mat` → `.project-visual__viewport img`.

### 3.5 Approach — “Process Sheet” (`Approach.tsx`, `Approach.css`)
- Ghost `01`–`05` numerals (`aria-hidden`, `--ghost-ink`, Space Grotesk 600, `clamp(--step-5, 8vw, --step-7)`, line-height 0.78) behind each step; step content stacks above them (`z-index: 1`); numerals shrink to `clamp(--step-3, 5.6vw, --step-4)` on the ≤ 860px vertical rail.
- Two-level ink grid upgraded to shared tokens; outer sheet corner crop marks in the page gutters; drafted ruler strip above the rail (24px minor / 96px major ticks + hairline).
- Rail base geometry, progress span (first child, hidden base, orange `scaleX`), `overflow: clip`, 5-col / vertical layout, and step 03 accent unchanged.

### 3.6 About — “Survey Sheet” (`About.tsx`, `About.css`, `AboutLocator.tsx`)
- Poster aspect ratio adjusted to `520 / 360`; `overflow: clip`, `container-type: inline-size`; sage-tint field with two-level grid, inset keyline, eight corner crop ticks, plate block `SURVEY SHEET / GB–A / 01` and a small riso registration target (≈ 1.2px orange ghost ring behind a navy crosshair — decorative geometry only, on sage-tint, not on sage fill, not on the logo).
- Real **Negros Island** locator outline derived from Natural Earth `ne_10m_land.geojson` (public domain), simplified from 200 to 123 vertices (Douglas–Peucker ε = 0.003°), embedded as a static SVG path (`viewBox 0 0 300 300`).
  - Projection: equirectangular at 10°N, 123°E, 121 units per degree latitude: `x = 150 + (lon − 123)·cos(10°)·121`, `y = 148 − (lat − 10)·121`.
  - Bacolod (`122.9509°E, 10.6765°N`) projects to `(144.1, 66.1)` inside the island outline on the northwest coast; a navy target with tint halo marks it.
  - Graticule at 123°E and 10.5°N / 9.5°N, quarter-degree neatline ticks, labels `NEGROS ISLAND`, `BACOLOD`, `PHILIPPINES`, `LOCATOR — NOT FOR NAVIGATION`.
- Supplied logo mark stays untouched (`gobacolod-mark.png`, 186×240, `alt=""`, `aria-hidden`), bottom-left, with ≥ 6px clearance at the +10px parallax extreme (verified across 22 sheet widths 280–520px; container queries compact coordinates/plate/map labels below 446px). Poster keeps a single `role="img"` label describing the survey sheet, island, and coordinates.

### 3.7 Contact — “Project brief docket” (`Contact.tsx`, `Contact.css`)
- `.brief-panel` framed with 10px crop ticks (6px outside the border, inside gutter, decorative); full-bleed inner top strip with `PROJECT BRIEF`, plate id `GB–C–01` (aria-hidden, tabular numerals), and `* REQUIRED`; hairline below.
- Decorative field indices `01`–`05` inside labels (`aria-hidden`; computed accessible names remain “Full name *”, “Organization (optional)”, “Email *”, “What do you need help with? *”, “What are you trying to solve? *”).
- Desktop-only vertical ruler strip in the panel's left padding (hidden below 760px). Enlarged email (`clamp(--step-2, 2vw + .8rem, --step-3)`), wrapping safely at 360px.
- All form behavior, names, ids, validation, mailto helper, status live region, copy and social links unchanged. No motion.

### 3.8 Footer — “Engineering title block” (`Footer.tsx`, `Footer.css`)
- Coordinates line and title-block values interpolate `site.coordinates`.
- Static ink grain + 3px/6px ruler tick strip layered on the ink background.
- Ruled title-block grid: `STUDIO` — GoBacolod / Software solutions studio; `LOCATION` — Bacolod, Philippines; `COORDINATES` — 10.6765° N, 122.9509° E; `SHEET` — GB–01 / Rev. 2026; plus a small 5-swatch palette calibration strip (ink, paper, sage, orange, stone; `aria-hidden`) on the final grid track.
- Slim folio row keeps © year, “Bacolod, Philippines”, and the “Back to top” link. Light logo lockup and all nav/social links unchanged; no motion.

### 3.9 Field-note ribbon (from parallax work)
- The Services → Industries ribbon is styled as a drafting index strip: paper band with hairlines, mono uppercase phrases, small orange square separators, four repeated groups, `aria-hidden="true"`. Its approved copy lives in `fieldNotes` in `src/data/site.ts`.

## 4. Assets, licenses, provenance

| Asset | Source / license |
|---|---|
| GoBacolod mark/wordmark PNGs | Owner-supplied artwork, processed earlier; untouched |
| Project screenshots | Real EnrollPro login and Beehive POS captures; untouched true color |
| Paper & ink grain SVGs | Authored for this project; procedural noise rendered statically in SVG (`feTurbulence` + `feColorMatrix`); no third-party asset |
| Negros Island outline | [Natural Earth](https://www.naturalearthdata.com/) `ne_10m_land` (public domain, no attribution required; “Made with Natural Earth” credit kept in the source comment). Simplified offline; only the path is committed. No OSM data used. |
| Reference guidance | GoogleChrome [`modern-web-guidance`](https://github.com/GoogleChrome/modern-web-guidance) scroll guides were read as reference for the `@supports` gate / Baseline and `overflow: clip` guidance only; no skill installed and no code copied verbatim |
| Icons | Existing in-repo `Icons.tsx` only (ArrowUpRight, ArrowUp, Menu, Close) |

No AI-generated or stock imagery is shipped. No new runtime dependency was added.

## 5. Verification performed (2026-12-23)

- `npm run check`: TypeScript, oxlint, production build clean.
- Parallax harness (`%TEMP%\opencode\parallax-qa-v2.mjs`, borrowed Playwright): **151 pass / 0 fail** across fine-pointer motion (1440, 1100, 1024, 901, 960 zoom proxy), reduced motion, touch/coarse, ≤ 900, 390/360, 200%/400% zoom proxies. The 50 warnings are expected: `animation-duration` computes to `0.001s` because of the Firefox-safe `1ms` duration.
- Multi-width visual QA (`premium-visual-qa.mjs`): 1440, 1100, 1024, 768, 390, 360 — no console errors, `scrollWidth === clientWidth` at sampled scroll positions, no offending elements outside viewport, focusable count constant (50) across widths. Screenshots reviewed for every section at 1440 and 390 and full pages at 1100/1024/768/360.
- Services: all six tabs clicked; panels 749×782–847 at 1440; each schematic 243×259; keyboard ArrowDown/End + roving focus verified; panel `aria-labelledby` updates.
- Accessibility: CDP AX tree gives clean form names (decorative image handles hidden); single `h1`; ribbon `aria-hidden`; figure labels descriptive; mobile menu dialog opens, focuses Close, Escape closes and returns focus to the toggle, restores body overflow.
- Reduced motion: live emulation switches all parallax animations to `none`, timelines to `auto`, hides the rail progress, restores `scroll-behavior: auto`; toggling back re-enables.
- Print emulation: animations `none`, rail progress hidden, no overflow; PDF generated (`%TEMP%\opencode\a11y-qa\print.pdf`) — visually inspect once before launch if print matters.
- Not verified locally: Firefox 159 and Safari 26 rendering (not installed); real-device performance trace and print preview should be done before/after deploy if available.

## 6. Known decisions / deferred items

- Parallax **Tier 3 pointer depth** deferred (plan in `docs/PARALLAX_PLAN.md` §6 if ever wanted).
- 2× real screenshot recapture (AVIF/WebP) deferred — existing 1440×900 JPGs remain crisp at their rendered sizes; recapture requires access to the real products.
- Bacolod/Negros plotter artwork, extra schematic mark family and any scroll-driven signal choreography were intentionally not added.
- Contact email remains configurable placeholder `hello@gobacolod.com` until the owner confirms a real inbox.
