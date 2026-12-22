# GoBacolod — Design Direction

This document is the visual source of truth for the GoBacolod website. Read it before changing layout, color, type, or motion. If a change conflicts with this file, update the design decision here first.

## Visual thesis

**Civic Modernist Blueprint — local roots, digital reach.**

GoBacolod is presented as a software studio with the clarity of public-works wayfinding, the restraint of an independent print magazine, and the precision of a technical schematic. The site should feel designed by a studio in Bacolod that understands operations, not generated from a SaaS landing-page template.

The visual identity has three anchors:

1. **The origin / reach mark.** A terracotta square (the root, the starting point) with two ink quarter-arcs radiating outward (the reach). It appears in the header, footer, favicon, hero tile, and About poster.
2. **The system blueprint.** A recurring drafting language: thin rules, 12-column alignment, coordinates, registration ticks, and one hero illustration that maps how people, records, workflows, interfaces, and insight connect.
3. **Warm print stock + ink.** A warm off-white paper field, near-black ink, a single terracotta accent used sparingly, sage as a full-bleed field for the industries section, and stone hairlines.

### Design brief (8 lines)

```
Purpose:    Introduce GoBacolod as a capable software solutions studio and start project conversations.
Audience:   Owners and decision-makers at businesses, schools, NGOs, and public institutions; desktop and mobile.
Tone:       Civic Modernist Blueprint — public-works wayfinding, independent editorial print, technical drafting.
Reference:  Swiss municipal signage and annual reports, engineering system diagrams, regional independent magazines.
Palette:    Warm paper, deep ink, terracotta accent, sage secondary field, soft stone rules.
Type:       Space Grotesk display + Inter body + IBM Plex Mono for real data and technical annotations.
Memorable:  The hero system blueprint — a mounted ink schematic with connected operations blocks, an origin tile, and a sage Bacolod coordinates plate.
Restraint:  No SaaS card grids, gradient blobs, glassmorphism, fake dashboards/metrics/logos, or scroll-reveal noise; accent under 10% of surface.
```

### Plan critique (what was deliberately changed from the easy default)

- The brief's palette and type pairing are retained, but the execution avoids the 2025–26 cream + serif + terracotta cliché by staying sans/technical, using a full-bleed sage industries band, and treating the paper as print stock with hard-edged mounted plates rather than soft rounded cards.
- No all-caps eyebrow above every section. Mono labels are reserved for information that is genuinely technical or navigational: coordinates, live local time, service codes, project metadata, form helper notes.
- Numbering is used only where the content is a real sequence (the five-step process) or a real catalogue index (six services, three selected builds).
- The hero is a diagram of how GoBacolod thinks about a system, not a mocked-up analytics dashboard. It contains no invented charts, counters, or client names.
- The site uses real projects from the founder's public repositories. Nothing in the work section claims a client, a metric, or a testimonial that is not publicly verifiable.

## Color tokens

| Token | Hex | Role |
|---|---|---|
| `--paper` | `#F5F3EE` | Primary warm paper background |
| `--paper-2` | `#ECE9E2` | Secondary surface: contact band, project mats, quiet panels |
| `--paper-3` | `#E2DED5` | Deeper paper tint for pressed / hover surfaces |
| `--ink` | `#171A1C` | Primary text, dark panels, footer |
| `--ink-2` | `#4B5052` | Secondary body text on paper (7.37:1) |
| `--ink-3` | `#62686A` | Meta / captions on paper (5.11:1) |
| `--ink-on-sage` | `#2B3133` | Secondary text on sage (6.21:1) |
| `--ink-inverse` | `#F5F3EE` | Text on ink |
| `--ink-inverse-2` | `#B8B9B4` | Secondary text on ink (8.86:1) |
| `--ink-inverse-3` | `#A3A6A1` | Meta text on ink (7.10:1) |
| `--line` | `#DCDAD3` | Stone hairlines and decorative rules |
| `--line-control` | `#858A8A` | Form control boundary on paper (3.16:1) |
| `--line-inverse` | `rgba(245, 243, 238, 0.18)` | Hairlines on ink |
| `--terracotta` | `#E76B3C` | Single accent: primary actions, origin tile, active markers |
| `--terracotta-hover` | `#ED7A4E` | Primary button hover (ink text 6.24:1) |
| `--sage` | `#A8B6A1` | Full-bleed industries field, route illustration, coordinates plate |
| `--sage-tint` | `#E6EAE2` | About poster, quiet project mats |
| `--sage-deep` | `#3F5243` | Decorative line work on sage only |

### Color rules

- Terracotta is never used for body copy on paper. On paper it is a surface (with ink text) or a decorative block/line. On ink it may be used for active labels and small emphasis (5.47:1).
- Ink on terracotta is the primary button pairing (5.47:1). White on terracotta is forbidden (3.20:1).
- Sage is a field color, never a text color for small copy. Use ink or `--ink-on-sage` on sage.
- Contrast is checked whenever a new pairing is introduced. Focus rings use ink on light surfaces and paper on dark surfaces; never remove outlines.

## Typography

Self-hosted: Latin WOFF2 subsets copied from Fontsource packages into `src/assets/fonts/` so the site does not depend on Google Fonts or a font CDN at runtime. License texts are stored beside the font files.

| Role | Family | Weights | Usage |
|---|---|---|---|
| Display | Space Grotesk Variable | 500, 600, 700 | Hero, section headings, project titles, brand wordmark |
| Body | Inter Variable | 400, 450, 500, 600 | Paragraphs, navigation, buttons, forms |
| Technical | IBM Plex Mono | 400, 500 | Coordinates, local time, catalogue codes, captions, technical metadata |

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
  - `960px` — section headings stack; the header nav collapses into the menu at `920px`.
  - `760px` — four-column industries / process grids become two or one columns.
  - `560px` — mobile refinements; buttons can become full-width where appropriate.
- Section vertical rhythm: `clamp(var(--space-2xl), 9vw, var(--space-3xl))`; hero and contact are tuned individually.
- Everything aligns to the container's left edge. Asymmetry comes from column spans and indents, not arbitrary offsets.
- Registration ticks / crosshairs are allowed at section transitions or on plates; they are structural annotations, not confetti.
- One corner radius token (`--radius: 4px`) for buttons, inputs, panels, and images. No pill shapes except where an actual status marker is round. No 16–24px card corners.
- No drop shadows except the mobile menu overlay's single soft shadow. Depth comes from solid color blocking, 1px rules, and overlapping plates.

## Section plans (page order)

1. **Header** — paper, 80px, hairline bottom. Origin/reach mark + Space Grotesk wordmark; center links (Services, Industries, Work, Approach, About); ink "Start a project" button to contact. Mobile: menu button opens a full-screen paper sheet with large editorial links, contact CTA, and a focus trap.
2. **Hero** — asymmetric 12-column split: 7 columns of typography (meta row with live Bacolod time, four-line headline with small swing indents, supporting paragraph, two CTAs) + 5-column system blueprint plate. Single orchestrated load sequence: headline lines rise, copy settles, blueprint connectors draw.
3. **Services** — paper. Split heading. Interactive vertical tab catalogue on the left (S.01–S.06) driving a large ink detail plate on the right, with blueprint grid, title, description, deliverables list, and ideal-fit note. Tabs use full keyboard support.
4. **Industries** — full-bleed sage band. Large ink heading + short lead, then four hairline-separated columns (BIZ / EDU / NGO / GOV), each with description and common systems. No cards, no icons.
5. **Selected work** — paper. One featured build (Beehive) in a 7/5 visual-text split, followed by a two-column pair (Parfly, GoBacolod). Real screenshots/illustrations are mounted on tinted paper mats with mono captions. Every project has a factual description, highlights, tech line, and links to the live build/source.
6. **Approach** — full-bleed ink. Paper text on ink. Five-step process rail (Understand, Plan, Design & Build, Deploy, Support) connected by a continuous hairline with numbered square nodes; stacks into a vertical rail on mobile.
7. **About** — paper. Left: "Local roots. / Digital reach." in large display type + a sage-tint poster with coordinates and the origin/reach arcs. Right: "Technology should solve real problems." + philosophy paragraphs + three principles separated by rules.
8. **Contact** — `--paper-2` band. Left: final CTA, supporting copy, email, social links, a useful-first-message note. Right: paper project-brief form with 1px ink border, native validation, clear focus, mailto delivery, and an aria-live status note. Integration requirements are documented in `docs/CONTACT_FORM.md`.
9. **Footer** — ink. Inverse mark + wordmark, short statement, Explore / Services / Connect columns, coordinates, copyright, back-to-top.

## Component style

- **Buttons:** 52px min height (44px compact header/menu), 4px radius, 1px border, 16px Inter 600, no shadow. Primary = terracotta fill + ink text + ink border; hover lightens to `--terracotta-hover`, lifts 1px; active returns 1px lower. Outline = transparent + ink border; hover fills ink with paper text. Ink = ink fill + paper text. Focus = 2px outline offset 3px. No disabled buttons in the marketing surface; form submit is always available.
- **Links:** underline with 1px rule at 4px offset; hover thickens and shifts color. External live links use the ArrowUpRight icon; secondary source links do not.
- **Service tabs:** full-width row, 64px minimum, catalogue code + name + small active square. Inactive: paper with ink; hover: `--paper-2`; active: ink fill, paper text, terracotta code; focus ring visible outside the active fill.
- **Service detail plate:** ink, 4px radius, blueprint grid, generous padding. One terracotta hairline detail at the top; no decorative icons. Panel enter: 8px rise + fade, 260ms.
- **Industry columns:** no boxes. Top rule, mono sector code, Space Grotesk title, body, mono "Common systems" label, hairline list rows.
- **Project plates:** paper mats with 1px border and 4px radius, image with thin ink border, mono caption row below. Not browser chrome mockups, not tilted cards.
- **Form fields:** 48px height, 1px `--line-control` border, 4px radius, paper fill, 16px text, 13.3px medium labels. Focus highlights the border in ink plus a 2px ink outline. Error text is ink with an icon-free border change; native validation stays available.
- **Motion:** three durations (`140ms`, `240ms`, `520ms`) and two easings (`--ease`, `--ease-out`). Only one orchestrated load moment (hero). No scroll-triggered reveals, no hover-lift on non-interactive surfaces, no looping decorative animations. `prefers-reduced-motion: reduce` removes transforms/animations and smooth scrolling.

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

All padding, margin, gap, and size values in component CSS must come from these tokens, the type scale, or documented structural dimensions (e.g. header height 80px, control height 48px, blueprint coordinate geometry).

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
  --ink: #171a1c;
  --ink-2: #4b5052;
  --ink-3: #62686a;
  --ink-on-sage: #2b3133;
  --ink-inverse: #f5f3ee;
  --ink-inverse-2: #b8b9b4;
  --ink-inverse-3: #a3a6a1;
  --line: #dcdad3;
  --line-control: #858a8a;
  --line-inverse: rgba(245, 243, 238, 0.18);
  --terracotta: #e76b3c;
  --terracotta-hover: #ed7a4e;
  --sage: #a8b6a1;
  --sage-tint: #e6eae2;
  --sage-deep: #3f5243;
  --focus-light: #171a1c;
  --focus-dark: #f5f3ee;

  /* FORM */
  --radius: 4px;
  --gutter: clamp(1.25rem, 4vw, 3.5rem);
  --container: 1320px;
  --header-height: 80px;
  --border: 1px solid var(--line);
  --shadow-overlay: 0 24px 64px rgba(23, 26, 28, 0.16), 0 2px 8px rgba(23, 26, 28, 0.08);

  /* MOTION */
  --dur-fast: 140ms;
  --dur: 240ms;
  --dur-slow: 520ms;
  --ease: cubic-bezier(0.2, 0, 0, 1);
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
}
```

## Content and credibility rules

- Never invent clients, testimonials, awards, years in business, project counts, response-time promises, or performance metrics.
- Selected work must describe only what is verifiable in the linked project. Screenshots must come from the real live product or be clearly presented as a schematic illustration.
- The contact email `hello@gobacolod.com` is a configurable placeholder until a real inbox is confirmed. The form currently composes an email on the visitor's device; it does not store or transmit data.
- Keep copy plain, specific, and confident. Prefer "we design and build systems around how your organization works" over "we empower digital transformation."

## Review checklist

- [ ] Hero reads as a software studio, not a travel app or a generic SaaS template.
- [ ] Accent color occupies less than ~10% of the visible page.
- [ ] Each section has a distinct composition, not a repeated three-card row.
- [ ] No horizontal overflow at 1440px, 1024px, 768px, or 390px.
- [ ] All interactive elements have hover, active, focus-visible, and (where relevant) expanded/selected states.
- [ ] Keyboard: skip link, mobile menu focus trap + Escape, service tabs arrow keys/Home/End, form validation and status announcement.
- [ ] Reduced-motion mode removes non-essential animation.
- [ ] Build passes TypeScript and production bundle checks.
- [ ] Every external link points to a real, live destination.
