# GoBacolod — Premium Graphics: “DATUM: BACOLOD”

**Status:** Implemented and verified 2026-12-23 (supersedes the earlier “Drawing Set / System Atlas” notes)
**Design authority:** `DESIGN.md` (visual thesis, print & drafting furniture, section plans)
**Related:** `docs/MOTION_PLAN.md` (GSAP/Lenis scenes, tokens, performance & QA), `docs/COPY_DECK.md` (reading-order copy rules)

## 1. Direction

The site is one coordinated survey sheet of local work: a warm-paper print system with navy ink, one orange accent, sage as a single full-bleed band, real coordinates, crop ticks, rulers and plate furniture. The signature graphic is no longer an abstract “System Atlas”; it is a **factual map of Negros Island** with a single orange **Bacolod datum pin**. Each following section behaves like another sheet in the same file — six service plates, a sector transect, a two-project flat file, a five-step traverse, an origin sheet and a project brief docket.

Drafting language is **visual only**. Visible and assistive reading order follows plain business-owner copy (`docs/COPY_DECK.md`); plate codes, lattice labels, ghost numerals, rulers and callout chips are decorative (`aria-hidden` or pseudo-elements) and never required to understand the page.

## 2. Shared materials (`src/styles/tokens.css`)

| Token group | What it does |
|---|---|
| `--grid-minor` (24px), `--grid-major` (96px) | Two-level blueprint module on ink, sage and paper plates |
| `--grid-ink-minor/major`, `--grid-paper-minor/major`, `--grid-sage-minor/major` | Alpha-correct grid rules per surface |
| `--tick-paper`, `--tick-ink`, `--tick-sage` | Crop marks, ruler ticks, registration furniture |
| `--ghost-paper`, `--ghost-ink`, `--ghost-sage` | Oversized watermark numerals / catalogue codes (decorative only) |
| `--mark-size` (10px) | Crop-mark leg length |
| `--paper-grain`, `--grain-on-ink` | Static seamless grain tiles (`src/assets/textures/paper-grain.svg`, `ink-grain.svg`) |

Paper grain is two baked SVG noise tiles applied as repeating backgrounds; they are never animated, never live filters over content, and never placed over real screenshots. Decorative layers are `aria-hidden`, `pointer-events: none`, and contrast-safe. Orange on sage is forbidden; the orange origin node is the only orange in a Services schematic.

## 3. What was built

### 3.1 Hero — Negros Survey Sheet (`Hero.tsx/.css`, `NegrosHeroMap.tsx/.css`, `src/data/negrosMap.ts`)
- Warm-paper sheet (`520×600` outer; `520×524` map viewBox) with real **Natural Earth 10m** land lines and **NOAA ETOPO 2022 15s** land contours (−500/1000/1500/2000 m) and bathymetry (−100…−3000 m).
- Navy ink Negros Island with paper contour engraving, 11 sage context islands, Kanlaon mark, Negros Occidental/Negros Oriental boundary line, two-level graticule with degree/minute ticks, verified labels (`NEGROS ISLAND`, `VISAYAS SEA`, `PANAY`, `GUIMARAS`, `CEBU`, `BOHOL`, `SIQUIJOR`, `SULU SEA`, `PANAY GULF`, `TAÑON STRAIT`, `BOHOL SEA`).
- Brand-orange Bacolod datum pin with datum rings/core and a paper callout (`BACOLOD`, `10.6765° N · 122.9509° E`). Supplied full-color logo mark sits on a paper tile at the sheet's top-right.
- Plain bar captions: `NEGROS ISLAND · VISAYAS` / `PHILIPPINES`; `BACOLOD · NEGROS OCCIDENTAL` / `NATURAL EARTH · NOAA ETOPO 2022`. Coordinates appear only in the callout and footer.
- One `role="img"` label: “Map of Negros Island in the Philippines, with a pin on Bacolod, where GoBacolod is based.” Inner SVG layers, ticks, bars and callout decoration are `aria-hidden`/`focusable="false"`.
- Motion: load sequence (coast DrawSVG, leader draw, pin rings stamp) and a pinned **camera-only** zoom `1 → 1.5` on the root layer (no inner SVG layer drifts); tagline arrives as real DOM text in the closing frame. Fallback is the complete static split/stack.
- Geometry is generated offline by `scripts/build-negros-map.mjs`; **do not hand-edit** `src/data/negrosMap.ts`.

### 3.2 Services — six factual CSS-drawn schematics (`ServiceSchematic.tsx/.css`, `Services.tsx/.css`)
Each service panel carries one 340×270 orthogonal flow schematic built around that service's own copy, inside a single `role="img"` figure with a concise descriptive label; the inner SVG is hidden from AT. One orange origin node per plate (<10% area); sage junction dots; mono codes.

| Sheet | Flow (labels from the copy deck) |
|---|---|
| S.01 Custom software | Planning & system design → Data model → Interface → Integrations; Ongoing improvements rail |
| S.02 Business systems & ERP | Sales / Inventory / Purchasing → One connected system (roles & approvals) → POS & branch operations → Operations & management reports |
| S.03 Web apps & portals | Customers / Partners / Staff → Portal or platform → Booking, ordering & payments → Admin controls |
| S.04 School systems | Admissions → Enrollment → Learning (LMS) → Records, grades & attendance → Portals |
| S.05 Records & document systems | Paper forms + Shared drives → Structured records (clear ownership) → Approvals & audit → Reports |
| S.06 Automation & integrations | Existing tools + Manual steps → Integration & migration → Automated workflow & notifications → Roadmap |

- **Motion:** in the pinned scene the active sheet's schematic enters with CSS keyframes (wires draw by `stroke-dashoffset` using lengths baked once into `--ss-len` from the orthogonal path data; arrows/rules fade; junctions/ticks/right nodes settle with transform/opacity). No DrawSVG, `getBBox` or JS tween creation happens while sheets glide under scrub. The static, reduced-motion and print views show every schematic complete.
- **Panel furniture:** navy plate with blueprint grid, corner crop ticks, ruler strip, ghost sheet code and a single orange top hairline. The top bar reads `S.0x` + `n of 6`; engineering codes (`DWG …`, `FIG. …`, `Origin / Junction`) are omitted from reading order.
- **Tabs:** vertical catalogue with code + name + active square; keyboard Arrow/Home/End; pinned scroll updates ARIA/inert imperatively without React re-renders.

### 3.3 Industries — Sector Transect (`Industries.tsx/.css`)
- Full-bleed sage band with faint two-level ink grid.
- Pinned scene shows one station at a time inside a clipped viewport (plus peek of the next) with a four-station rail (dots + labels + progress/cursor) and mono progress cue. Stations: Businesses, Schools, NGOs, Government — each with sector code, title, description, **Typical systems** hairline rows, and an optional factual proof link (Businesses → Beehive; Schools → School ERP Suite).
- Decorative `ST. 01–04` stamps, ghost indices and rulers stay `aria-hidden`. No icons, no cards, no orange on sage. Fallback: four stations stacked with a left ink rail.

### 3.4 Our work — Flat File (`Work.tsx/.css`)
- Pinned scene: copy column (project switcher tabs + progress cue, School ERP Suite panel, then Beehive panel) beside a clipped plate stack. Both panels are real DOM; inactive one is `inert` + `aria-hidden`; focus never remains on an offscreen panel.
- **School ERP Suite (featured):** real EnrollPro login screenshot on a mounted-print mat (crop-mark corners, mat border, caption `EnrollPro login screen`, static plate header). Four module rows (EnrollPro, AIMS, ATLAS, SMART) highlight in order; decorative bracket frames + paper chips annotate the corresponding screenshot windows: `Enrollment & records`, `Learning & quizzes`, `Timetables & loading`, `Grades & attendance`. Rollout block: `Status` — *Intended for rollout at Hinigaran National High School and Pulupandan National High School* (verbatim, with orange square). `Built with`: React, TypeScript, Express, Prisma, PostgreSQL. No public links (private/internal projects).
- **Beehive (selected):** real Beehive POS screenshot; highlights `Works offline — data stays on the device`, `Point of sale, orders, and kitchen flow`, `Inventory, staff roles, and sales reports`; `Built with`: React, TypeScript, IndexedDB, PostgreSQL; links `Open live app` (new tab) + `View source`. Decorative annotations: `Point of sale`, `Orders`, `Inventory & reports`. The sidebar chip sits in the empty dark band below Settings/Accounts (top 63.4%), clear of real POS labels.
- Annotation windows are cross-faded in lockstep with the copy row highlights: the incoming bracket reaches full opacity at the exact switch, the outgoing bracket fades from the same moment. Zoom is conservative (`1.02 → 1.055`) on the image + annotation layer together, keeping brackets locked to UI rows.
- Navy handoff sheet rises from the stage bottom over the final 10% of the timeline.
- **Static archive / print:** two full articles (figure + copy) with lazy JPEGs (1440×900), same factual copy, status sentence and links.

### 3.5 Approach — Traverse (`Approach.tsx/.css`)
- Full-bleed navy with two-level ink grid, outer crop marks, ghost `01–05` numerals, a ruler strip and a five-marker rail (marker circles + step titles). Orange fill + plotter cursor track progress linearly; active station sheet (marker, title, description, `You leave with` + outcome, ghost numeral) swaps via clipped masks with **70% dwell / 30% transition** timing. Markers are buttons (`aria-current="step"`) that jump to dwell centres.
- Decorative `.approach__sheet-top` step counter is `aria-hidden`. Step 03 keeps the single orange accent.
- Fallback: five static columns on the ruled rail (wide), vertical rail with ink line below 860px; reduced motion shows complete static content; inline styles are stripped on teardown so live toggles leave no stale transforms.

### 3.6 About — Origin Sheet (`About.tsx/.css`, `AboutLocator.tsx`, shared `src/data/negrosMap.ts`)
- Left: `Local roots. / Digital reach.` display heading + sage-tint poster (`520 / 360`, container-query): two-level grid, inset keyline, corner crop ticks, riso registration target, decorative plate label, supplied mark (untouched artwork) and a factual **Negros Island locator** drawn from the same Natural Earth/ETOPO geometry as the hero: coast + land contour engraving, bathymetry, islands, graticule, labels (`Negros Island`, `Bacolod`, `Philippines`), and a navy crosshair/target at Bacolod.
- One `role="img"` label: “GoBacolod logo beside a map of Negros Island in the Philippines, with Bacolod marked.”
- Motion: one-shot masked title, statement/copy/rules reveal, poster coast/contours DrawSVG + label/pin land on enter; supplied mark drifts ±12px on scroll inside the poster (transform only). No pin; the Contact band below stays calm.

### 3.7 Contact — project brief docket (`Contact.tsx/.css`)
- Paper-2 band with final CTA, lead, email link, social links and first-message helper on the left; brief panel on the right framed with corner crop ticks, `Project details / * Required` strip, desktop vertical ruler and 1px navy border.
- Decorative field indices `01–05` are drawn with CSS `::before` from `data-index` on each label, keeping accessible names clean (`Full name *`, `Organization (optional)`, `Email *`, `What do you need help with? *`, `What are you trying to solve? *`). Organization placeholder `Company, school, or NGO` fits at every width.
- Submit button `Open email app to send`; helper note and `aria-live` status explain the mailto hand-off. No plate codes in visible copy. No scroll motion.

### 3.8 Footer — simplified title block (`Footer.tsx/.css`)
- Navy with static ink grain and a top ruler tick strip. Light logo lockup, tagline, short blurb, Explore / Services / Connect columns, coordinates line (`Bacolod, Philippines · 10.6765° N, 122.9509° E`), decorative palette strip (`aria-hidden`) and slim folio row with copyright, place and `Back to top`. Drafting codes, duplicate coordinates and the old Sheet/Rev. block were removed from visible and assistive content.

### 3.9 Field-note ribbon (`FieldNoteRibbon.tsx/.css`)
- Drafting index strip between Services and Industries: paper band with hairlines, mono uppercase approved phrases (`Local roots`, `Digital reach`, `Custom software`, `Business systems`, `Web apps`, `School systems`, `Records`, `Automation`, `Bacolod, Philippines`), orange square separators, `aria-hidden`. Scrubbed linear drift, no loop; static clipped strip below gate/reduced; compact static strip in print.

### 3.10 Header (`Header.tsx/.css`)
- Sticky paper bar with logo lockup, links, `Discuss a project`; active-section marker and ink-theme swap over the navy Approach band/footer are driven by one passive rAF scroll listener (no ScrollTriggers). Condenses 80→64px, hides on scroll down, reveals on scroll up or keyboard focus; Tabbing to a hidden header reveals it without page jump. Mobile menu is a full-screen paper sheet with large links, CTA, focus trap, Esc, scroll lock.

## 4. Assets, licenses, provenance

| Asset | Source / license |
|---|---|
| GoBacolod mark/wordmark PNGs | Owner-supplied artwork, processed into transparent assets; untouched in UI |
| Project screenshots | Real EnrollPro login and Beehive POS captures (1440×900 JPG); true color, no effects |
| Paper & ink grain SVGs | Authored for this project; static baked SVG noise |
| Negros Island map geometry (`src/data/negrosMap.ts`) | Generated offline from **Natural Earth 10m** `ne_10m_land` + `ne_10m_admin_1_states_provinces_lines` (public domain, v5.1.2, “Made with Natural Earth”) and **NOAA ETOPO 2022 15 arc-second Global Relief Model** (public domain / CC0, NOAA NCEI 2022, doi:10.25921/fd45-gt74). Regenerate with `scripts/build-negros-map.mjs`; geometry only, no runtime map library |
| Fonts | Space Grotesk, Inter, IBM Plex Mono — SIL OFL 1.1; self-hosted Latin WOFF2 + license texts in `src/assets/fonts/licenses/` |
| Icons | Existing in-repo `Icons.tsx` only (ArrowUpRight, ArrowUp, Menu, Close) |
| Motion runtime | `gsap` 3.15.1 (ScrollTrigger + DrawSVGPlugin), `@gsap/react` 2.1.2, `lenis` 1.3.32 — all MIT; no WebGL/Three/R3F/Rive/Lottie |
| Skills (dev-only, not shipped) | Curated under `.opencode/skills/` with pinned commits, `SOURCE.md` and licenses; old `parallax-scroll` archived |

No AI-generated or stock imagery is shipped.

## 5. Verification performed (2026-12-23)

- `npm run check` passes: TypeScript, oxlint (one pre-existing `only-export-components` warning for `useLenisInstance` in `SmoothScroll.tsx`), production build.
- Functional Playwright QA on the final build (borrowed from sibling AIMS install, not a dependency): **135/135** checks — 78 core (hero fit 1440×900/1280×720/1100×720, header Tab-reveal / mouse-focus / indicator / anchors, contact labels & placeholder, deep links in motion + reduced, proof-link & mobile-menu focus handoff, Services focus hold + overflow-free live reduce toggle + hints, Approach live toggle ×2 + timing samples + jumps + anchors, fresh reduced, Industries focus hold), 38 Work/fallback (pin active, annotation windows, Beehive chip position, focus transfer on flip, switcher, 1280×720/1100×720 fit, live reduce, 1024 static, 390 touch, fresh reduced, no-JS first fold), 19 print/PDF.
- Print: real Chrome PDF generated from the final build — **11 A4 pages, 0 blank**, all six services (schematics drawn), all five Approach steps, both work projects + exact School ERP status, no skip link/menu button, no horizontal overflow.
- Performance (headed Chrome 159, local preview): normal clean wheel pass **59.0 fps** mean (Hero 60.0, Services 59.3, Industries 59.0, Work 60.0, Approach 60.0, after 60.0), **0 long tasks during scroll**, CLS ≤0.0004; 4× CPU pass **50.9 fps** mean (Hero 57.7, Services 36.6, Work 49.6, Approach 50.0). Full table, bundle sizes and startup limitation are in `docs/MOTION_PLAN.md` §7.
- Visual spot checks of generated screenshots: hero 1280×720 and 1440×900, Work Beehive 1440, Services S.03 schematic, OG card 1200×630; automated geometry checks cover the remaining 1280×720 / 1100×720 frames, Contact, and print.

## 6. Known decisions / deferred items

- **Startup long task:** cold load still has a ~0.5s main-thread task from React 19 + GSAP/ScrollTrigger initialization in one bundle (scroll-phase long tasks are 0). Further work would require deferring below-fold scene setup or splitting chunks.
- **Bundle:** single JS chunk 501 kB raw / 167.8 kB gzip (Vite warns >500 kB raw); budget revised to ≤175 kB gzip and documented in `docs/MOTION_PLAN.md`.
- **Screenshots:** current 1440×900 JPGs retained; a 2× AVIF/WebP recapture is deferred until real product access allows.
- **Cross-browser:** Firefox and Safari were not available locally; a manual pass is recommended. Real-device touch testing beyond emulation and a visual check of the print dialog on a physical printer are recommended before relying on print.
- **Contact email** remains the configurable placeholder `hello@gobacolod.com` until the owner confirms a real inbox; form delivery remains a `mailto:` hand-off (see `docs/CONTACT_FORM.md`).
