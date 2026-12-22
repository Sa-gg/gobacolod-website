# GoBacolod — Design Direction

This document is the visual source of truth for the GoBacolod website. Read it before changing layout, color, type, or motion. If a change conflicts with this file, update the design decision here first.

## Visual thesis

**Civic Modernist Blueprint — local roots, digital reach.**

GoBacolod is presented as a software studio with the clarity of public-works wayfinding, the restraint of an independent print magazine, and the precision of a technical schematic. The site should feel designed by a studio in Bacolod that understands operations, not generated from a SaaS landing-page template.

The visual identity has three anchors:

1. **The GoBacolod pin mark + wordmark.** The owner-supplied brand artwork is a pin-shaped letterform that combines a brand-orange arc and arrow-like catch with a navy location-pin base; the wordmark sets "Go" in orange and "Bacolod" in navy. Both were cut out from the supplied image onto transparency, split into mark and wordmark assets, and given a light variant for the ink footer. They appear in the header, footer, mobile menu, favicon/app icons, hero tile (on a paper tile), and About poster.
2. **The system blueprint.** A recurring drafting language: thin rules, 12-column alignment, coordinates, registration ticks, and one hero illustration that maps how people, records, workflows, interfaces, and insight connect.
3. **Warm print stock + navy ink.** A warm off-white paper field, deep navy ink, a single brand-orange accent used sparingly, sage as a full-bleed field for the industries section, and stone hairlines.

### Design brief (8 lines)

```
Purpose:    Introduce GoBacolod as a capable software solutions studio and start project conversations.
Audience:   Owners and decision-makers at businesses, schools, NGOs, and public institutions; desktop and mobile.
Tone:       Civic Modernist Blueprint — public-works wayfinding, independent editorial print, technical drafting.
Reference:  Swiss municipal signage and annual reports, engineering system diagrams, regional independent magazines.
Palette:    Warm paper, deep navy ink, brand-orange accent, sage secondary field, soft stone rules.
Type:       Space Grotesk display + Inter body + IBM Plex Mono for real data; logo uses the supplied wordmark artwork.
Memorable:  The hero system blueprint — a mounted navy schematic with connected operations blocks, a paper logo tile, and a sage Bacolod coordinates plate.
Restraint:  No SaaS card grids, gradient blobs, glassmorphism, fake dashboards/metrics/logos, or scroll-reveal noise; accent under 10% of surface.
```

### Plan critique (what was deliberately changed from the easy default)

- The palette follows the owner's brand logo (navy `#0E1D3E`, orange `#FF6600`) rather than defaulting to the earlier near-black + terracotta approximation. It stays sans/technical, uses a full-bleed sage industries band, and treats paper as print stock with hard-edged mounted plates rather than soft rounded cards.
- No all-caps eyebrow above every section. Mono labels are reserved for information that is genuinely technical or navigational: coordinates, live local time, service codes, project metadata, form helper notes.
- Numbering is used only where the content is a real sequence (the five-step process) or a real catalogue index (six services, two selected builds).
- The hero is a diagram of how GoBacolod thinks about a system, not a mocked-up analytics dashboard. It contains no invented charts, counters, or client names.
- Selected Work features only two owner-approved systems: the School ERP Suite (EnrollPro, AIMS, ATLAS, SMART) and Beehive. Nothing in the work section claims a client, a metric, or a testimonial that is not supported by the owner or the product itself.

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

1. **Header** — paper, 80px, hairline bottom. Supplied logo lockup (mark + wordmark); center links (Services, Industries, Work, Approach, About); navy "Start a project" button to contact. Mobile: menu button opens a full-screen paper sheet with large editorial links, contact CTA, and a focus trap.
2. **Hero** — asymmetric 12-column split: 7 columns of typography (meta row with live Bacolod time, four-line headline with small swing indents, supporting paragraph, two CTAs) + 5-column **System Atlas** blueprint. The atlas is an engraved inline-SVG sheet: ink panel with two-level grid, construction arcs, zone marks (A–D / 1–4), orthogonal wired nodes (People, Records, Interfaces, Insight) with directional ticks and junction dots, the brand-orange Workflows core, a dashed `REVIEW` feedback loop, registration target, and `DIAGRAMMATIC — NOT TO SCALE` note. The supplied paper logo tile overlaps the panel's top-right corner; the sage coordinates plate (with locator crosshair and ruler ticks) overlaps the bottom-right. Single orchestrated load sequence: headline lines rise, copy settles, node/core/wire blocks fade in; scroll-linked exit parallax (`docs/PARALLAX_PLAN.md`).
3. **Services** — paper. Split heading. Interactive vertical tab catalogue on the left (S.01–S.06) driving a large navy detail plate on the right. Each panel carries a different factual, orthogonal **schematic figure** (`FIG. S.01`–`S.06`) summarizing that service's delivery flow, a `DWG S.0x / 06` top bar, a ghost catalogue code with crop ticks, corner ticks, and a ruler strip at desktop, alongside title, description, deliverables, ideal-fit note, and foot link. Tabs use full keyboard support; the schematic stacks under the description on narrow panels.
4. **Industries** — full-bleed sage band with a faint two-level ink-alpha grid. Large navy heading + short lead, then a four-column **Sector Transect**: measured ink-alpha top rule with one station square and `ST. 01–04` label per sector column, column hairlines ending in tick feet, sector code/short label, title, description, and common-systems hairline list, plus a bottom coordinate ruler using `site.coordinates`. No cards, no icons, no orange on sage.
5. **Selected work** — paper. One featured build (**School ERP Suite**: EnrollPro, AIMS, ATLAS, SMART; intended for rollout at Hinigaran National High School and Pulupandan National High School) in a 7/5 visual-text split, followed by an approved secondary build (**Beehive**) in a reversed 5/7 row. Each visual is a mounted print: static plate header (`PLATE 01 / FEATURED BUILD`, `GB–W–01`, etc.) aligned with the text kicker, `--paper-2` mat with corner crop marks, real screenshot in a clipped navy-hairline viewport, and mono caption row below. The featured entry uses a four-row module list with decorative `01–04` indices plus a labelled rollout status block; entries with public URLs use live/source links. Scroll-linked plate drift and screenshot counter-drift apply on desktop (`docs/PARALLAX_PLAN.md`). Never show private repository URLs or internal hosts.
6. **Approach** — full-bleed navy with two-level ink grid and outer corner crop marks. Paper text on navy. Five-step process rail (Understand, Plan, Design & Build, Deploy, Support) with ghost `01–05` numerals behind each step, a drafted ruler tick strip above the rail, faint continuous hairline connected to numbered square nodes; stacks into a vertical rail on mobile (ghost numerals shrink). Step 03 is the orange accent node; the orange scroll-linked progress stroke draws along the rail on desktop (`docs/PARALLAX_PLAN.md`).
7. **About** — paper. Left: "Local roots. / Digital reach." in large display type + the sage-tint **Survey Sheet** poster (`GB–A / 01`): two-level grid, inset keyline, corner crop ticks, coordinates row, plate label with a small riso registration target, the supplied full-color logo mark, and a factual locator map of **Negros Island** (outline derived from public-domain Natural Earth data) with graticule, neatline ticks, a crosshair at Bacolod's coordinates, island/Bacolod/Philippines labels, `LOCATOR — NOT FOR NAVIGATION`, and caption. The supplied mark drifts ±10px on scroll on desktop; left unchanged as an asset. Right: "Technology should solve real problems." + philosophy paragraphs + three principles separated by rules.
8. **Contact** — `--paper-2` band. Left: final CTA, supporting copy, enlarged email, social links, a useful-first-message note. Right: the **project brief docket** — paper form framed with corner crop ticks, a `PROJECT BRIEF / GB‑C‑01 / * REQUIRED` top strip, a vertical ruler tick strip at desktop, decorative field indices `01–05`, 1px navy border, native validation, clear focus, mailto delivery, and an aria-live status note. Contact stays static (no scroll motion). Integration requirements are documented in `docs/CONTACT_FORM.md`.
9. **Footer** — navy with static ink grain and a top ruler tick strip. Light logo lockup (light variants), short statement, Explore / Services / Connect columns, coordinates from `site.coordinates`, then a ruled **engineering title block** (Studio / Location / Coordinates / Sheet `GB–01 / Rev. 2026`) with a small palette calibration strip, and a final slim folio row with copyright, place, and back-to-top. Footer stays static.

## Component style

- **Buttons:** 52px min height (44px compact header/menu), 4px radius, 1px border, 16px Inter 600, no shadow. Primary = brand-orange fill + navy text + navy border; hover lightens to `--accent-hover`, lifts 1px; active returns 1px lower. Outline = transparent + navy border; hover fills navy with paper text. Ink = navy fill + paper text. Focus = 2px outline offset 3px. No disabled buttons in the marketing surface; form submit is always available.
- **Links:** underline with 1px rule at 4px offset; hover thickens and shifts color. External live links use the ArrowUpRight icon; secondary source links do not.
- **Service tabs:** full-width row, 68px minimum, catalogue code + name + small active square. Inactive: paper with navy; hover: `--paper-2`; active: navy fill, paper text, orange code; focus ring visible outside the active fill.
- **Service detail plate:** navy, 4px radius, two-level blueprint grid, container-query layout with copy left and a factual orthogonal **schematic figure** right (`FIG. S.0x` + flow name + Origin/Junction legend; SVG `role="img"` with a descriptive label), stacked when the panel is narrow. Top bar with `SERVICE / S.0x` and `DWG S.0x / 06`, ghost catalogue code with crop ticks, corner ticks, and a desktop-only ruler strip; one brand-orange top hairline. No decorative icons or icon rows. Panel enter: 8px rise + fade, 300ms.
- **Industry columns:** no boxes. Measured transect top rule with station squares/`ST. 0x` labels, mono sector code + short label, Space Grotesk title, body, mono "Common systems" label, hairline list rows, tick-footed column separators, bottom coordinate ruler.
- **Project plates:** static plate header row above a `--paper-2` mat with 1px border, 4px radius, and corner crop marks; screenshot inside a clipped thin navy-border viewport, mono caption row below. Not browser chrome mockups, not tilted cards. Scroll-linked drift is applied to the mat/viewport screenshot only (plus static header/caption).
- **Project details:** description first; module rows with decorative mono indices + Space Grotesk name + Inter role for the school ERP suite, or orange-square bullet highlights for other builds; mono tech line; labelled rollout status block (Status + exact sentence with orange square); live/source text links only when public URLs exist.
- **Form fields:** 48px height, 1px `--line-control` border, 4px radius, paper fill, 16px text, 13.3px medium labels. Focus highlights the border in navy plus a 2px navy outline. Error text is navy with an icon-free border change; native validation stays available.
- **Motion:** three durations (`140ms`, `240ms`, `520ms`) and two easings (`--ease`, `--ease-out`). One orchestrated load moment (hero). Hover/active/focus responses and the service panel transition are welcome. No scroll-triggered fade-ups on every section, no hover-lift on non-interactive surfaces, no looping decorative animations. `prefers-reduced-motion: reduce` removes transforms/animations and smooth scrolling.
- **Scroll-linked motion (implemented, Tier 2 — `src/styles/parallax.css`):** CSS-only native-scroll parallax governed by `docs/PARALLAX_PLAN.md` and `.opencode/skills/parallax-scroll/`. Five effects: hero blueprint plate separation on exit, the field-note ribbon between Services and Industries, Selected Work plate mats with counter-drifting screenshots, the Approach progress rail, and the About poster logo mark. All rules are gated by `@supports ((animation-timeline: view()) and (animation-range: entry))` and `(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine) and (min-width: 901px)`; `transform`/`opacity` only (plus a constant `scale` on clipped plate screenshots); no `will-change`, no JS scroll listeners, no scrolljacking, no sticky scenes. Static fallback = the complete design. Print disables the scroll animations. Contact and Footer remain static. Hero copy never moves.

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
  --ease: cubic-bezier(0.2, 0, 0, 1);
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);

  /* MOTION — scroll-linked (docs/PARALLAX_PLAN.md) */
  --parallax-hero-far: 22px;
  --parallax-hero-mid: 6px;
  --parallax-hero-near: -18px;
  --parallax-plate: 12px;
  --parallax-plate-image: 8px;
  --parallax-plate-zoom: 1.06;
  --parallax-poster: 10px;
  --parallax-ribbon-shift: -4%;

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
- [ ] Reduced-motion mode removes non-essential animation; touch devices do not get scroll-linked parallax.
- [ ] Selected Work lists only owner-approved projects with accurate copy and no private URLs.
- [ ] Build passes TypeScript, lint, and production bundle checks.
- [ ] Every external link points to a real, live destination.
