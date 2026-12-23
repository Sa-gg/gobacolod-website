# GoBacolod — Design Direction

This document is the visual source of truth for the GoBacolod website. Read it before changing layout, color, type, or motion. If a change conflicts with this file, update the design decision here first.

## Visual thesis

**Civic Modernist Blueprint — local roots, digital reach.**

GoBacolod is presented as a software studio with the clarity of public-works wayfinding, the restraint of an independent print magazine, and the precision of a technical schematic. The site should feel designed by a studio in Bacolod that understands operations, not generated from a SaaS landing-page template.

The visual identity has three anchors:

1. **The GoBacolod pin mark + wordmark.** The owner-supplied brand artwork is a pin-shaped letterform that combines a brand-orange arc and arrow-like catch with a navy location-pin base; the wordmark sets "Go" in orange and "Bacolod" in navy. Both were cut out from the supplied image onto transparency, split into mark and wordmark assets, and given a light variant for the ink footer. They appear in the header, footer, mobile menu, favicon/app icons, hero tile (on a paper tile), and About poster.
2. **One survey of local work — DATUM: BACOLOD.** A recurring drafting language borrowed from survey sheets and flat files: thin rules, 12-column alignment, real coordinates, crop ticks, rulers, and a hero sheet that locates Bacolod on a real map of Negros Island, then zooms to it. Each section is one sheet in the same file: six service plates, a sector transect, a two-project flat file, a five-step traverse, an origin sheet, and a project brief docket.
3. **Warm print stock + navy ink.** A warm off-white paper field, deep navy ink, a single brand-orange accent used sparingly, sage as a full-bleed field for the industries section, and stone hairlines.

### Design brief (8 lines)

```
Purpose:    Introduce GoBacolod as a capable software solutions studio and start project conversations.
Audience:   Owners and decision-makers at businesses, schools, NGOs, and public institutions; desktop and mobile.
Tone:       Civic Modernist Blueprint — public-works wayfinding, independent editorial print, survey-sheet drafting.
Palette:    Warm paper, deep navy ink, brand-orange accent, sage secondary field, soft stone rules.
Type:       Space Grotesk display + Inter body + IBM Plex Mono for real data; logo uses the supplied wordmark artwork.
Memorable:  The hero Negros Island survey map — a factual navy island on paper contours, an orange Bacolod datum pin with real coordinates, then a pinned camera zoom to the city.
Restraint:  No SaaS card grids, gradient blobs, glassmorphism, fake dashboards/metrics/logos, or scroll-reveal noise; accent under 10% of surface.
```

### Plan critique (what was deliberately changed from the easy default)

- The palette follows the owner's brand logo (navy `#0E1D3E`, orange `#FF6600`) rather than defaulting to the earlier near-black + terracotta approximation. It stays sans/technical, uses a full-bleed sage industries band, and treats paper as print stock with hard-edged mounted plates rather than soft rounded cards.
- No all-caps eyebrow above every section. Mono labels are reserved for information that is genuinely technical or navigational: coordinates, map credits, service codes, project metadata, form helper notes. Drafting codes and plate labels are decorative and hidden from assistive technology; the visible copy deck is plain business-owner language (`docs/COPY_DECK.md`).
- Numbering is used only where the content is a real sequence (the five-step process) or a real catalogue index (six services, two selected builds).
- The hero is a real map of Negros Island pointing to Bacolod, not a mocked-up analytics dashboard or an abstract system diagram. With motion allowed on a desktop stage, the map camera zooms 1×→1.5× onto the Bacolod datum pin and the tagline "Local roots. Digital reach." arrives as the closing frame. It contains no invented charts, counters, or client names.
- Selected Work features only two owner-approved systems: the School ERP Suite (EnrollPro, AIMS, ATLAS, SMART) and Beehive. The pinned flat file shows the real screenshots with decorative annotations outside reading order; nothing claims a client, a metric, or a testimonial that is not supported by the owner or the product itself.

## Brand assets

Owner-supplied logo reference was processed into transparent PNG assets with brand colors preserved:

| Asset | Use |
|---|---|
| `src/assets/brand/gobacolod-mark.png` | Full-color mark on paper/light surfaces: header, mobile menu, hero tile, About poster |
| `src/assets/brand/gobacolod-mark-light.png` | Mark with navy areas recolored to paper for the navy footer |
| `src/assets/brand/gobacolod-wordmark.png` | Full-color "GoBacolod" wordmark for light surfaces |
| `src/assets/brand/gobacolod-wordmark-light.png` | "Go" stays orange; "Bacolod" becomes paper for the navy footer |
| `public/favicon.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` | Mark centered on a paper square |

- Brand colors extracted from the artwork: **navy `#0E1D3E`**, **orange `#FF6600`**.
- Do not recolor the mark, substitute the wordmark with live type, add a background box around the lockup, or recreate the mark from memory. Replace the PNGs only from an owner-supplied source file.
- Header/mobile-menu lockup: mark + wordmark side by side. Footer uses the light variants. The original reference was stacked; the horizontal lockup is a layout adaptation of the same artwork.

## Color tokens

| Token | Hex | Role |
|---|---|---|
| `--paper` | `#F5F3EE` | Primary warm paper background |
| `--paper-2` | `#ECE9E2` | Secondary surface: contact band, project mats, quiet panels |
| `--paper-3` | `#E2DED5` | Deeper paper tint for pressed / hover surfaces |
| `--ink` | `#0E1D3E` | Primary text, dark panels, footer (brand navy) |
| `--ink-2` | `#46526A` | Secondary body text on paper (7.08:1) |
| `--ink-3` | `#56627A` | Meta / captions on paper (5.53:1; 5.06:1 on paper-2) |
| `--ink-on-sage` | `#1F2D49` | Secondary text on sage (6.45:1) |
| `--ink-inverse` | `#F5F3EE` | Text on ink (14.98:1) |
| `--ink-inverse-2` | `#BEC5D3` | Secondary text on ink (9.59:1) |
| `--ink-inverse-3` | `#93A0B5` | Meta text on ink (6.28:1) |
| `--line` | `#DCDAD3` | Stone hairlines and decorative rules |
| `--line-control` | `#748096` | Form control boundary on paper (3.59:1; 3.29:1 on paper-2) |
| `--line-inverse` | `rgba(245, 243, 238, 0.18)` | Hairlines on ink |
| `--accent` | `#FF6600` | Single accent (brand orange): primary actions, active markers, origin tiles |
| `--accent-hover` | `#FF8533` | Primary button hover (navy text 6.85:1) |
| `--sage` | `#A8B6A1` | Full-bleed industries field, diagram accents |
| `--sage-tint` | `#E6EAE2` | About poster background |

### Color rules

- Brand orange is never used for body copy on paper. On paper it is a surface (with navy text) or a decorative block/line. On navy it may be used for active labels and small emphasis (5.66:1).
- Navy on brand orange is the primary button pairing (5.66:1). Paper/white on brand orange is forbidden (2.65:1).
- Sage is a field color, never a text color for small copy. Use navy or ink-on-sage on sage.
- Navy alpha values for rules/dividers use `rgba(14, 29, 62, …)`; paper alpha values use `rgba(245, 243, 238, …)`.
- Contrast is checked whenever a new pairing is introduced. Focus rings use navy on light surfaces and paper on dark surfaces; never remove outlines.

## Typography

Self-hosted: Latin WOFF2 subsets copied from Fontsource packages into `src/assets/fonts/` so the site does not depend on Google Fonts or a font CDN at runtime. License texts are stored beside the font files.

| Role | Family | Weights | Usage |
|---|---|---|---|
| Display | Space Grotesk Variable | 500, 600, 700 | Hero, section headings, project titles, UI wordmarks in prose |
| Body | Inter Variable | 400, 450, 500, 600 | Paragraphs, navigation, buttons, forms |
| Technical | IBM Plex Mono | 400, 500 | Coordinates, local time, catalogue codes, captions, technical metadata |
| Brand wordmark | Supplied logo artwork (`gobacolod-wordmark*.png`) | — | Header, footer, mobile menu only. Not set in Space Grotesk. |

### Type scale (1.333 perfect-fourth ratio, base 16px)

| Token | Value | Typical use |
|---|---|---|
| `--step--2` | `0.694rem` (11.1px) | Mono captions, service codes |
| `--step--1` | `0.833rem` (13.3px) | Form labels, small meta, compact links |
| `--step-0` | `1rem` (16px) | Body, nav, buttons, inputs |
| `--step-1` | `1.333rem` (21.3px) | Lead paragraphs, panel statements |
| `--step-2` | `1.777rem` (28.4px) | Card / column headings |
| `--step-3` | `2.369rem` (37.9px) | Mobile section headings, project titles |
| `--step-4` | `3.157rem` (50.5px) | Large statements, featured project titles |
| `--step-5` | `4.209rem` (67.3px) | Desktop section headings |
| `--step-6` | `5.611rem` (89.8px) | Hero display |
| `--step-7` | `7.478rem` (119.6px) | Reserved for oversized editorial moments only |

- Hero: `clamp(var(--step-3), 5.3vw + 1.4rem, var(--step-6))`, weight 600, line-height 0.93, tracking `-0.045em`.
- Section heading: `clamp(var(--step-3), 2.9vw + 1rem, var(--step-5))`, weight 600, line-height 0.98, tracking `-0.035em`.
- Panel / project heading: `clamp(var(--step-2), 2.1vw + 0.7rem, var(--step-4))`, weight 600, line-height 1.02, tracking `-0.03em`.
- Body: 16px, line-height 1.62. Lead: 21.3px, line-height 1.45. Measure capped near 62–68 characters.
- Mono labels: 11.1px, uppercase only for short technical codes; tracking `0.08em`.
- Paragraphs use `text-wrap: pretty`; large headings use `text-wrap: balance` where it does not fight intentional line breaks.

## Layout system

- Content width: `min(100% - 2 * gutter, 1320px)`.
- Gutter: `clamp(1.25rem, 4vw, 3.5rem)`.
- 12-column grid on desktop, 24px column gap at the widest; gaps compress with `clamp(1rem, 1.8vw, 1.5rem)`.
- Primary breakpoints:
  - `1180px` — the services tab catalogue stacks above its detail plate; the layout stays readable without stretched tab rows.
  - `1100px` — hero becomes a single-column stack.
  - `1040px` — featured work, footer, and wide editorial splits begin to stack.
  - `1024px` — work feature and reversed secondary row stack into a single column.
  - `960px` — section headings stack; the header nav collapses into the menu at `920px`.
  - `760px` — four-column industries / process grids become two or one columns.
  - `560px` — mobile refinements; buttons can become full-width where appropriate.
- Section vertical rhythm: `clamp(var(--space-2xl), 9vw, var(--space-3xl))`; hero and contact are tuned individually.
- Everything aligns to the container's left edge. Asymmetry comes from column spans and indents, not arbitrary offsets.
- **Print finish and drafting furniture** (premium graphics): the site is a drawing set on print stock. Shared tokens in `tokens.css` give every plate the same materials:
  - **Paper grain:** one baked, seamless noise tile (`--paper-grain` on paper; `--grain-on-ink` for navy surfaces). Static only — never animated, never a live `feTurbulence` filter over content, never over text or real screenshots.
  - **Blueprint grid:** minor `--grid-minor` (24px) and major `--grid-major` (96px) modules. Ink surfaces use `--grid-ink-minor/major`; paper plates use `--grid-paper-*`; sage uses `--grid-sage-*`. Keep grids behind panels/plates, not behind running body copy.
  - **Drafting furniture:** crop ticks (`--mark-size`), registration targets, ruler/tick strips, plate/folio labels, and annotation callouts. Use one corner-mark treatment per plate and at most one registration target per screenful; labels with meaning must use contrast-safe ink (`--ink-3` on paper, `--ink-inverse-3` on ink, `--ink-on-sage` on sage). All decorative marks are `aria-hidden`, `pointer-events: none`, and never look like controls.
  - **Ghost numerals:** only for real catalogue indices or sequences (`S.01–S.06`, `01–05`, `01–02`), capped at `--step-7`, drawn with `--ghost-paper` / `--ghost-ink` / `--ghost-sage`, `aria-hidden`, and always paired with the real readable text or marker. Never count up or animate.
  - **Schematics:** data-bearing line drawings (system map, service schematics, survey locator). They may replace decorative icons on the Services detail plate, but never become an icon row. Industries stays icon-free (station squares and labels only). No invented metrics, locations, or claims; locator maps are labelled as locators, not navigation.
  - **Real screenshots stay untouched:** true color, legible, no duotone, halftone, blend modes, tilt, or fake browser chrome. Plate headers/captions are static; corner ticks may sit on the moving mat.
  - **Riso/overprint accent:** at most one small isolated decorative accent (registration target or frame), never on the supplied logo mark, screenshots, body copy, or form controls.
  - **Orange on sage is forbidden** (`#FF6600` on `#A8B6A1` ≈ 1.4:1). Use ink squares/rules on sage.
- Registration ticks / crosshairs are allowed at section transitions or on plates; they are structural annotations, not confetti.
- One corner radius token (`--radius: 4px`) for buttons, inputs, panels, and images. No pill shapes except where an actual status marker is round. No 16–24px card corners.
- No drop shadows except the mobile menu overlay's single soft shadow. Depth comes from solid color blocking, 1px rules, and overlapping plates.

## Section plans (page order)

_As built for **DATUM: BACOLOD** (2026-12-23). Full motion/QA details live in `docs/MOTION_PLAN.md`; owner-facing copy is `docs/COPY_DECK.md`._

1. **Header** — sticky paper bar (80px, condensing to 64px as you scroll), hairline bottom. Supplied logo lockup (mark + wordmark); center links **Services · Industries · Our work · How we work · About**; navy **Discuss a project** button to contact. A passive, rAF-throttled scroll listener (no ScrollTriggers, works under reduced motion) keeps the current section marked (`aria-current="location"` underline / orange square on mobile) and swaps the header to its ink theme over the navy Approach band and footer. The bar hides on scroll down and reveals on scroll up or keyboard focus; Tabbing into a hidden header reveals it immediately without jumping the page. Mobile: menu button opens a full-screen paper sheet with large editorial links, contact CTA, focus trap, Esc, scroll lock and Lenis stop/start.
2. **Hero** — paper Survey Sheet `GB–M–01`. Asymmetric 12-column split: 7 columns of typography (Bacolod, Philippines meta, four-line headline with swing indents, supporting paragraph, **Discuss a project** + **Explore our services** CTAs, scroll hint) + 5-column factual **Negros Island survey map**. The map is built from real Natural Earth 10m land and NOAA ETOPO 2022 bathymetry/contours (public domain): navy ink Negros Island on paper, 11 sage context islands, elevation contour engraving, provincial boundary, graticule, Kanlaon, plain labels, one brand-orange **Bacolod datum pin** with paper callout (`10.6765° N, 122.9509° E`), the supplied logo tile, and plain bar captions (`NEGROS ISLAND · VISAYAS` / `PHILIPPINES`; `BACOLOD · NEGROS OCCIDENTAL` / `NATURAL EARTH · NOAA ETOPO 2022`). One orchestrated load: masked headline lines → copy settles → map layers → pin and callout (~1.5s). Pinned desktop scene (`PIN_STAGE`): the track starts at the top of the page under the sticky header (so the 100svh stage fills 720p screens from the first frame), holds ~100svh, then the camera zooms `1 → 1.5` around Bacolod while a single promo layer translates the pin to 30.35% / 36.85%, the copy lifts out, and the real text tagline **Local roots. Digital reach.** wipes in. No inner SVG layer drift: only the camera layer moves. Static stacked fallback below the gate, on touch, narrow, and under reduced motion.
3. **Services** — paper. Split heading ("What we can build for you."), intro, and "Not sure where to start? Describe the problem" link. Pinned scene (`--pin-services-travel: 300svh`): vertical tab catalogue left (S.01–S.06) driving a large clipped navy plate stack on the right. Six sheets (one per service); sheets 2–6 glide in from the right over the centred sheet on a 0.7-unit scrub ease with the remainder as dwell; the active sheet flips at each segment boundary. During pinning a single rAF-free scroll handler updates active classes, `aria-selected`, roving tabindex, `inert` and `aria-hidden` imperatively (no React re-render while scrubbing); an outgoing sheet that still contains focus stays visible and interactive until focus leaves. Each sheet carries a factual orthogonal **CSS-drawn schematic**: wires draw by stroke-dashoffset using lengths baked once into `--ss-len`, marks and node blocks settle with transform/opacity keyframes (no DrawSVG/getBBox during scroll); the orange origin node is the single accent. Top bar shows sheet position (`3 of 6`) without plate-code jargon in reading order. Proof links: S.02 → Beehive, S.04 → School ERP Suite. Tabs jump to each sheet's dwell centre. Below the gate: static tab catalogue + live panels; the "Tap a service to see details" hint appears only for coarse/no-hover pointers, never desktop mouse.
4. **Field-note ribbon** — decorative drafting index strip (`aria-hidden`): paper band with hairlines, mono uppercase approved phrases (`Local roots` · `Digital reach` · `Custom software` …), small orange square separators, enough groups for wide screens. Scrubbed `xPercent` drift, linear, no loop; static clipped strip below the gate or under reduced motion.
5. **Industries** — full-bleed sage band with faint two-level ink-alpha grid. Pinned **Sector Transect** (`--pin-industries-travel: 200svh`): heading, lead, and aside hold on the left; a clipped viewport on the right shows one station at a time with a peek of the next. Stations switch through the four sectors (Businesses, Schools, NGOs, Government) with a short glide; station hairline rows settle in; a rail with four station buttons, progress fill and cursor tracks position. Station buttons jump to dwell centres and carry `aria-current="true"`. Scroll never blurs focused content: a station that still contains focus stays interactive until focus leaves. No icons, no orange on sage, no scrolling text while reading. Fallback: vertical rule with all four stations stacked, static under reduced motion. Anchor `#industries` respects the 81px header offset.
6. **Our work** — paper. Heading "Our work." + intro. Pinned **Flat File** (`--pin-work-travel: 260svh`): copy column on the left (project switcher tabs, progress cue, positioned panels) + clipped mounted-print plate stack on the right, mapped over a 10-unit scrub timeline:
   - **School ERP Suite (0–4.6):** real EnrollPro login screenshot zooms conservatively `1.02 → 1.055`; four module rows (EnrollPro, AIMS, ATLAS, SMART) highlight in turn at t = 1 / 2 / 3. Decorative brackets + chips (`Enrollment & records`, `Learning & quizzes`, `Timetables & loading`, `Grades & attendance`) cross-fade exactly at those switches (incoming fully visible as its row activates, outgoing fading from the same moment). Rollout status block carries the exact sentence *Intended for rollout at Hinigaran National High School and Pulupandan National High School*.
   - **Beehive wipe (4.6–5.4, flips at 5.0):** Beehive copy + plate sheets slide in from the right with the 2px orange leading edge. Real Beehive POS screenshot; three annotations (`Point of sale`, `Orders`, `Inventory & reports` sidebar chip) cross-fade at their highlight switches; the sidebar chip sits in the empty black band below Settings (≈63.4% of the image, clear of real sidebar rows).
   - **Handoff (9.0–10.0):** a navy sheet edge rises from the stage bottom as the scene releases.
   - Focus safety: if the active project changes while focus is inside the outgoing copy or plate, focus moves to the incoming project tab before the outgoing panel becomes `inert` + `aria-hidden`; no offscreen focus is ever held. Switcher buttons jump to each phase start and focus themselves.
   - Fallback: static archive of two articles with real screenshots, module/highlight lists, the exact School ERP status block, and Beehive `Open live app` + `View source` links.
7. **Approach** — full-bleed navy pinned **Traverse** (`--pin-approach-travel: 240svh`) with two-level ink grid and outer corner crop marks. Heading and intro hold on the left; the five-marker rail spans the top with ghost `01–05` numerals, orange progress fill and plotter cursor scrubbed linearly over five units. Below, the active station sheet swaps with `power2.inOut` transitions of 0.30 units centred on each boundary (`t = i ± 0.15`) with the active step switching on arrival (`floor(t − 0.15)`): **70% dwell / 30% transition**. Markers are real buttons that jump to dwell centres `(i + 0.5) / 5` and mark `aria-current="step"`. Sheet content is real DOM (step marker, title, description, **You leave with** + outcome). Inline styles are stripped natively on entry/teardown (again after GSAP revert) so a live switch to reduced motion shows all five steps in clean static flow. Fallback: five static columns on ruled rail (wide), vertical rail below 860px, reduced motion complete.
8. **About** — paper. Left: **Local roots. / Digital reach.** display heading + sage-tint **Origin Sheet** poster (`520 / 360`): two-level grid, keyline, corner ticks, decorative plate label/riso target, the supplied full-color logo mark, and a factual **Negros Island** locator built from the same Natural Earth-derived geometry as the hero, with graticule, labels and a navy target on Bacolod. One-shot reveals on enter (masked title lines, statement/copy settle, rules draw, then poster coast/contours draw and pin land); the supplied mark drifts ±12px on scroll inside the poster while the map stays fixed. Right: statement "Technology should solve real problems.", two paragraphs, three principles separated by rules. No pin; below motion gate or reduced motion the complete static layout is shown.
9. **Contact** — `--paper-2` band, static apart from a one-shot entrance (masked title, brief-panel wipe/field settle). Left: final CTA "Let's talk about your project.", lead, enlarged email link `hello@gobacolod.com`, social links, first-message helper. Right: **project brief docket** — paper form framed with corner crop ticks, a `Project details / * Required` top strip, decorative field indices `01–05` drawn via CSS `::before`/`data-index` (outside label text so accessible names stay clean), desktop ruler strip, 1px navy border, native validation. Organization placeholder is `Company, school, or NGO` (fits at every width). Submit is **Open email app to send**; helper note and `aria-live` status explain the mailto hand-off. No scroll motion.
10. **Footer** — navy with static ink grain and top ruler ticks. Light logo lockup + wordmark, short statement, Explore / Services / Connect columns, coordinates line (the only other place coordinates appear), and a slim folio row (©, Bacolod, Back to top). Drafting codes and duplicate coordinates were removed from visible/AT content; decorative palette strip stays hidden. Footer is static.

## Component style

- **Buttons:** 52px min height (44px compact header/menu), 4px radius, 1px border, 16px Inter 600, no shadow. Primary = brand-orange fill + navy text + navy border; hover lightens to `--accent-hover`; active returns lower. Outline = transparent + navy border; hover fills navy with paper text. Ink = navy fill + paper text. Focus = 2px outline offset 3px. All hover translate/icon-nudge transforms sit inside `@media (hover: hover) and (pointer: fine)`; colour/border hover feedback stays available to every pointer. No disabled buttons in the marketing surface; form submit is always available.
- **Links:** underline with 1px rule at 4px offset; hover shifts color and (fine pointers only) nudges the external-link icon. External live links use the ArrowUpRight icon; secondary source links do not.
- **Service tabs:** full-width row, 68px minimum, catalogue code + name + small active square. Inactive: paper with navy; hover: `--paper-2`; active: navy fill, paper text, orange code; focus ring visible outside the active fill.
- **Service detail plate:** navy, 4px radius, two-level blueprint grid, container-query layout with copy left and a factual orthogonal **schematic figure** right, stacked when the panel is narrow. The schematic is one `role="img"` figure with a short descriptive label; inner SVG is hidden from AT. Top bar shows the sheet code (`S.0x`) and position (`n of 6`); draftsman codes/legends are omitted from reading order. Ghost catalogue code with crop ticks, corner ticks, and a desktop-only ruler strip; one brand-orange top hairline and a single orange origin node per schematic. In the pinned scene, schematics enter with CSS keyframes (wire stroke-dashoffset using baked `--ss-len`, marks/nodes via transform/opacity); static panels use the small 300ms enter.
- **Industry columns:** no boxes. Measured transect top rule with station squares/`ST. 0x` labels, mono sector code + short label, Space Grotesk title, body, mono "Typical systems" label, hairline list rows, tick-footed station separators, CTA footprint. In the pinned scene the stations glide horizontally inside a clipped viewport with a rail of station buttons; anchored/landed content clears the 81px header.
- **Project plates:** mounted prints with static plate header row above a `--paper-2` mat with 1px border, 4px radius, and corner crop marks; real screenshot inside a clipped thin navy-border viewport, mono caption row below. Not browser chrome mockups, not tilted cards. Inside the pinned flat file the mat/screenshot and its decorative annotation layer share one slow zoom (`1.02 → 1.055`) so brackets stay locked to UI rows; annotation chips and frames are `aria-hidden`. Fallback archive keeps both articles complete.
- **Project details:** description first; module rows with decorative mono indices + Space Grotesk name + Inter role for the School ERP Suite (rows highlight in sync with the brackets while pinned), or orange-square highlights for Beehive; mono tech line; labelled rollout status block (Status + exact sentence with orange square); live/source text links only when public URLs exist.
- **Form fields:** 48px height, 1px `--line-control` border, 4px radius, paper fill, 16px text, 13.3px medium labels. Focus highlights the border in navy plus a 2px navy outline. Error text is navy with an icon-free border change; native validation stays available.
- **Motion system ("DATUM: BACOLOD"):** stack is **GSAP 3.15.1** (`ScrollTrigger`, `DrawSVGPlugin`, `@gsap/react` 2.1.2) + **Lenis 1.3.32** (desktop fine-pointer, no-preference only), per `docs/MOTION_PLAN.md` and `docs/COPY_DECK.md`. **No SplitText** is shipped: line masks are hand-authored spans. All motion is gated in `gsap.matchMedia`; below the gate (touch, coarse pointer, reduced motion, short/narrow stages) the complete static layout is shown with no Lenis and no ScrollTriggers. Content is visible by default; never pre-hide text in CSS. CSS `position: sticky` stages inside tall tracks (no JS pin spacers), one ScrollTrigger per scene, `scrub: true`, no loops, no scroll-snap, no custom cursor, no WebGL. Inline GSAP styles are cleared natively on branch teardown (including once more after GSAP's revert) so live reduced-motion toggles never leave hidden or translated panels behind.
  - **Timing ladder:** UI feedback 140–240ms (`--dur-fast`, `--dur`, `--ease`); panel/sheet glides 520–700ms (`--ease-out`/`expo.out`); masked line reveals 800–1000ms (`expo.out`, 70–90ms line stagger, total spread ≤0.6s); hero intro ≤1.4s; scrubbed scenes use `ease: "none"`/linear with dwell plateaus — Services 0.7-unit sheet swaps, Work cross-fades timed to row switches, Approach 0.30-unit swaps on arrival (70% dwell / 30% transition).
  - **Type of motion:** camera zoom on the Negros survey map, clip-path/translate sheet wipes, CSS-drawn schematics, slow screenshot counter-zoom, row/bracket cross-fades, one navy handoff sheet. Body copy and CTAs stay readable; never scrub text below readable contrast. Contact and Footer stay calm (one-shot gentle entrance only).
  - **Focus & motion:** scroll never drops focus. An outgoing panel/station/sheet that still contains focus stays non-inert, un-hidden and interactive until focus leaves; the Work scene moves focus to the incoming project tab before an outgoing panel is hidden. Hero copy exit is held visible while a CTA inside it has focus. Anchor clicks move focus to the destination section (`tabindex="-1"`, `preventScroll`) so proof links and mobile-menu links never fall back to `<body>`.
  - **Reduced motion / touch / narrow:** no Lenis, no pins, no scrubs, no parallax, no scroll-linked drawing; all content and controls visible and usable. `html { scroll-behavior: auto }` always (Lenis owns desktop smoothness).
- **Hero (implemented direction):** warm-paper Survey Sheet `GB–M–01` built from real Natural Earth 10m land + NOAA ETOPO 2022 contours (public domain) — navy ink Negros Island with paper contour engraving, sage context islands, bathymetry linework, plain map labels, one brand-orange **Bacolod datum pin** + coordinates callout (`10.6765° N, 122.9509° E`), supplied logo tile top-right. Desktop sticky stage holds ~100–110svh while the camera zooms 1×→1.5× to Bacolod (root camera layer only — no inner SVG layer drifts); copy stays readable, then the real text tagline "Local roots. Digital reach." wipes in over the close-up as the scene releases into Services. On 720p desktops the track is pulled up under the sticky header so the full stage is visible at scroll 0. Never use cartography jargon or plate codes in visible/assistive copy (`docs/COPY_DECK.md`).

## Spacing tokens

| Token | Value |
|---|---|
| `--space-3xs` | `0.25rem` (4px) |
| `--space-2xs` | `0.5rem` (8px) |
| `--space-xs` | `0.75rem` (12px) |
| `--space-s` | `1rem` (16px) |
| `--space-m` | `1.5rem` (24px) |
| `--space-l` | `2rem` (32px) |
| `--space-xl` | `3rem` (48px) |
| `--space-2xl` | `4.5rem` (72px) |
| `--space-3xl` | `7rem` (112px) |
| `--space-4xl` | `9.5rem` (152px) |

All padding, margin, gap, and size values in component CSS must come from these tokens, the type scale, or documented structural dimensions (e.g. header height 80px, control height 48px, logo asset heights, blueprint coordinate geometry).

## CSS token block

```css
:root {
  /* TYPE */
  --font-display: "Space Grotesk Variable", "Space Grotesk", sans-serif;
  --font-body: "Inter Variable", "Inter", sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, monospace;
  --step--2: 0.694rem;
  --step--1: 0.833rem;
  --step-0: 1rem;
  --step-1: 1.333rem;
  --step-2: 1.777rem;
  --step-3: 2.369rem;
  --step-4: 3.157rem;
  --step-5: 4.209rem;
  --step-6: 5.611rem;
  --step-7: 7.478rem;

  /* SPACE */
  --space-3xs: 0.25rem;
  --space-2xs: 0.5rem;
  --space-xs: 0.75rem;
  --space-s: 1rem;
  --space-m: 1.5rem;
  --space-l: 2rem;
  --space-xl: 3rem;
  --space-2xl: 4.5rem;
  --space-3xl: 7rem;
  --space-4xl: 9.5rem;

  /* COLOR */
  --paper: #f5f3ee;
  --paper-2: #ece9e2;
  --paper-3: #e2ded5;
  --ink: #0e1d3e;
  --ink-2: #46526a;
  --ink-3: #56627a;
  --ink-on-sage: #1f2d49;
  --ink-inverse: #f5f3ee;
  --ink-inverse-2: #bec5d3;
  --ink-inverse-3: #93a0b5;
  --line: #dcdad3;
  --line-control: #748096;
  --line-inverse: rgba(245, 243, 238, 0.18);
  --accent: #ff6600;
  --accent-hover: #ff8533;
  --sage: #a8b6a1;
  --sage-tint: #e6eae2;
  --focus-light: #0e1d3e;
  --focus-dark: #f5f3ee;

  /* FORM */
  --radius: 4px;
  --gutter: clamp(1.25rem, 4vw, 3.5rem);
  --container: 1320px;
  --header-height: 80px;
  --border: 1px solid var(--line);
  --shadow-overlay: 0 24px 64px rgba(14, 29, 62, 0.18), 0 2px 8px rgba(14, 29, 62, 0.08);

  /* MOTION */
  --dur-fast: 140ms;
  --dur: 240ms;
  --dur-slow: 520ms;
  --dur-reveal: 900ms;
  --dur-intro: 1200ms;
  --ease: cubic-bezier(0.2, 0, 0, 1);
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-move: cubic-bezier(0.76, 0, 0.24, 1);
  --ease-exit: cubic-bezier(0.32, 0, 0.67, 0);

  /* MOTION — pinned scene layout (docs/MOTION_PLAN.md) */
  --pin-hero-hold: 100svh;
  --pin-services-travel: 300svh;
  --pin-industries-travel: 200svh;
  --pin-work-travel: 260svh;
  --pin-approach-travel: 240svh;

  /* PRINT & DRAFTING */
  --grid-minor: 1.5rem;
  --grid-major: 6rem;
  --grid-ink-minor: rgba(245, 243, 238, 0.05);
  --grid-ink-major: rgba(245, 243, 238, 0.085);
  --grid-paper-minor: rgba(14, 29, 62, 0.045);
  --grid-paper-major: rgba(14, 29, 62, 0.075);
  --grid-sage-minor: rgba(14, 29, 62, 0.045);
  --grid-sage-major: rgba(14, 29, 62, 0.08);
  --tick-paper: rgba(14, 29, 62, 0.34);
  --tick-ink: rgba(245, 243, 238, 0.34);
  --tick-sage: rgba(14, 29, 62, 0.38);
  --ghost-paper: rgba(14, 29, 62, 0.05);
  --ghost-ink: rgba(245, 243, 238, 0.055);
  --ghost-sage: rgba(14, 29, 62, 0.06);
  --mark-size: 0.625rem;
  --paper-grain: url('../assets/textures/paper-grain.svg');
  --grain-on-ink: url('../assets/textures/ink-grain.svg');
}
```

## Content and credibility rules

- Never invent clients, testimonials, awards, years in business, project counts, response-time promises, or performance metrics.
- Selected work must describe only what is verifiable in the approved product. Screenshots must come from the real software. For the School ERP Suite, say it is **intended for rollout** at Hinigaran National High School and Pulupandan National High School — never claim it is live, deployed, or in production at those schools.
- Only owner-approved projects may appear in Selected Work. Never add a project just because it is public or private on GitHub. Do not publish private repository links, internal Tailscale hosts, API keys, or school data.
- Keep the project order intentional: School ERP Suite is the featured build; Beehive is the secondary build. Do not re-add removed projects without owner approval.
- The contact email `hello@gobacolod.com` is a configurable placeholder until a real inbox is confirmed. The form currently composes an email on the visitor's device; it does not store or transmit data.
- Keep copy plain, specific, and confident. Prefer "we design and build systems around how your organization works" over "we empower digital transformation."

## Review checklist

- [ ] Logo uses the supplied artwork assets correctly (light variants on navy, full color on paper) with no stretched aspect ratio or background box.
- [ ] Hero reads as a software studio, not a generic SaaS template.
- [ ] Brand orange occupies less than ~10% of the visible page and is never used for text on paper.
- [ ] Each section has a distinct composition, not a repeated three-card row.
- [ ] No horizontal overflow at 1440px, 1100px, 1024px, 768px, 390px, or 360px.
- [ ] All interactive elements have hover, active, focus-visible, and (where relevant) expanded/selected states.
- [ ] Keyboard: skip link, mobile menu focus trap + Escape, service tabs arrow keys/Home/End, form validation and status announcement.
- [ ] Reduced-motion mode removes non-essential animation; touch devices do not get scroll-linked motion. Live toggling leaves clean static layouts with no stale inline GSAP styles.
- [ ] Print shows every section completely (all six services, both projects, all five steps) with no blank pages, no skip link, and no menu button.
- [ ] Selected Work lists only owner-approved projects with accurate copy and no private URLs.
- [ ] Build passes TypeScript, lint, and production bundle checks.
- [ ] Every external link points to a real, live destination.
