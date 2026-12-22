# GoBacolod — Company Website

The landing page for **GoBacolod**, a software solutions studio based in Bacolod, Philippines. It presents custom software, business systems, web applications, education technology, information systems, and automation for businesses, schools, NGOs, and public institutions.

**Live site (Netlify):** https://gobacolod.netlify.app/

## Stack

- [Vite 8](https://vite.dev/) + [React 19](https://react.dev/) + TypeScript
- Hand-authored CSS with design tokens (no Tailwind, no UI kit, no animation library)
- Self-hosted fonts: Space Grotesk Variable, Inter Variable, IBM Plex Mono (Latin WOFF2 subsets, ~100 KB total)
- GitHub → Netlify continuous deployment (`netlify.toml`)

## Quick start

Requires Node.js 22+ and npm.

```bash
npm install
npm run dev       # local dev server
npm run check     # typecheck + oxlint + production build
npm run preview   # preview the production build
```

Other scripts: `npm run build`, `npm run typecheck`, `npm run lint`.

## Design and AI instructions

| File | Purpose |
|---|---|
| [`DESIGN.md`](DESIGN.md) | Visual source of truth: “Civic Modernist Blueprint” direction, brand assets, color, type, spacing, layout, section plans, motion, review checklist |
| [`AGENTS.md`](AGENTS.md) | Project rules for AI coding agents |
| [`.opencode/skills/README.md`](.opencode/skills/README.md) | Installed OpenCode skills and when to combine them |
| [`.opencode/skills/frontend-design/SKILL.md`](.opencode/skills/frontend-design/SKILL.md) | Anthropic Frontend Design skill (`@frontend-design`); license in the same folder |
| [`.opencode/skills/parallax-scroll/SKILL.md`](.opencode/skills/parallax-scroll/SKILL.md) | Parallax & scroll effects skill from `Intense-Visions/harness-engineering`; local project notes in `PROJECT-NOTES.md`, source/license in `SOURCE.md` + `LICENSE.txt` |
| [`docs/PARALLAX_PLAN.md`](docs/PARALLAX_PLAN.md) | As-built plan + verification notes for the five CSS-only scroll-linked parallax effects (Tier 2, implemented) |
| [`docs/PREMIUM_GRAPHICS.md`](docs/PREMIUM_GRAPHICS.md) | “The Drawing Set” premium graphics direction: System Atlas, service schematics, survey sheet locator, drafting furniture, asset provenance |
| [`docs/CONTACT_FORM.md`](docs/CONTACT_FORM.md) | Current contact-form behavior and backend integration requirements |

Design direction in one line: **Civic Modernist Blueprint as a drawing set on warm paper — deep navy ink, brand orange used sparingly, sage and stone, Space Grotesk / Inter / IBM Plex Mono, the supplied GoBacolod pin mark and wordmark, an engraved System Atlas hero, factual schematic plates, a Negros Island survey locator, real product screenshots on mounted mats, and restrained CSS-only scroll parallax; no SaaS card grids, fake dashboards, or generic gradients.**

## Project structure

```text
gobacolod/
├── netlify.toml                     # Netlify build, SPA fallback, headers, caching
├── .opencode/skills/
│   ├── frontend-design/             # Anthropic frontend-design skill + license
│   ├── parallax-scroll/             # Installed parallax skill + source/license/project notes
│   └── README.md                    # When to load which skill
├── AGENTS.md
├── DESIGN.md
├── docs/
│   ├── CONTACT_FORM.md              # Form behavior + backend integration requirements
│   ├── PARALLAX_PLAN.md             # As-built parallax & scroll motion plan + QA notes
│   └── PREMIUM_GRAPHICS.md          # Drawing Set graphics direction, sources, verification
├── public/                          # favicon.png, app icons, manifest, OG image, robots, sitemap
├── src/
│   ├── assets/
│   │   ├── brand/                   # supplied logo artwork → transparent mark/wordmark PNGs
│   │   ├── fonts/                   # self-hosted Latin WOFF2 files + OFL licenses
│   │   ├── textures/                # static paper-grain.svg + ink-grain.svg tiles
│   │   └── work/                    # real project screenshots (School ERP login, Beehive POS)
│   ├── components/                  # Header, Hero, Blueprint, Services, ServiceSchematic,
│   │                                # FieldNoteRibbon, Industries, Work, Approach, About,
│   │                                # AboutLocator, Contact, Footer, Logo, Icons
│   ├── data/site.ts                 # all copy/content, links, services, projects, process, fieldNotes
│   ├── hooks/useBacolodTime.ts      # live Asia/Manila clock
│   ├── lib/mailto.ts                # project-brief → mailto URL helper
│   ├── styles/                      # fonts.css, tokens.css, global.css, parallax.css
│   ├── App.tsx
│   └── main.tsx
├── index.html                       # metadata, Open Graph, JSON-LD
├── package.json
└── vite.config.ts
```

## Brand assets and palette

The logo supplied by the owner (orange arc + navy pin mark, "Go" orange / "Bacolod" navy wordmark) was processed from a white-background screenshot into transparent PNGs:

- `src/assets/brand/gobacolod-mark.png` — full-color mark
- `src/assets/brand/gobacolod-mark-light.png` — navy areas recolored to paper for the navy footer
- `src/assets/brand/gobacolod-wordmark.png` — full-color wordmark
- `src/assets/brand/gobacolod-wordmark-light.png` — light wordmark for the navy footer
- `public/favicon.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` — mark centered on a paper square

Extracted brand colors drive the design tokens: **navy `#0E1D3E`** (primary ink), **orange `#FF6600`** (single accent), warm paper `#F5F3EE`, sage `#A8B6A1`, stone `#DCDAD3`. Do not introduce other oranges/navies or substitute a live-text wordmark.

## Editing content

All main content lives in [`src/data/site.ts`](src/data/site.ts):

- `services` — six service tabs and their deliverables / fit notes
- `sectors` — businesses, education, NGOs, public sector
- `processSteps` — the five-step approach
- `principles` — About section principles
- `fieldNotes` — approved phrases repeated in the decorative ribbon between Services and Industries
- `projects` — Selected Work entries approved by the owner. `projects[0]` renders as the featured build; later entries render in the alternating rows below. Modules use `name` + `role`; `status` renders as a rollout note; `liveUrl` / `sourceUrl` are optional.
- `site` — contact email, social links, coordinates

Project screenshots are imported from `src/assets/work/` and should be 16:10 (1440×900 recommended). Keep the `project-visual--<id>` class hooks.

## Selected work: sources and accuracy

Only two projects are approved for the site. No clients, metrics, testimonials, or results are invented.

| Project | Links | What the page claims | Source of truth |
|---|---|---|---|
| **School ERP Suite** (featured) — EnrollPro, AIMS, ATLAS, SMART | No public links (repos and deployments are private/internal) | Four connected systems: EnrollPro (enrollment, sectioning, learner records, School Form 1); AIMS (learning materials, AI-assisted quizzes, mastery locks, interventions); ATLAS (automated timetabling, faculty loading, room allocation); SMART (quarterly grades, attendance, School Form 5). **Intended for rollout** at Hinigaran National High School and Pulupandan National High School. Stack: React, TypeScript, Express, Prisma, PostgreSQL. | EnrollPro login screenshot + READMEs and system docs in the EnrollPro, AIMS, and ATLAS repositories; integration descriptions from the EnrollPro login screen. |
| **Beehive** — Restaurant POS & management system | Live: https://beehive-pwa.netlify.app · Source: https://github.com/Sa-gg/beehive-pwa | Offline-first PWA with IndexedDB; POS, orders, inventory, staff roles, sales reporting; server edition used PostgreSQL. | Public Beehive repo READMEs and live POS app. |

Screenshot notes:

- `src/assets/work/school-erp-login.jpg` — EnrollPro login screen for Hinigaran National High School, from the EnrollPro project manual assets; resized/cropped to 1440×900.
- `src/assets/work/beehive-pos.jpg` — captured from the live Beehive POS screen using the public demo account documented in the Beehive repo README.

Rules:

- The School ERP Suite is **intended for rollout**; never change the copy to say it is live, deployed, or in production at either school without owner confirmation.
- Do not publish private repository URLs, internal Tailscale hosts, API keys, test accounts, or learner data.
- Do not add or re-add any other project without explicit owner approval.

## Parallax and scroll motion

The approved **Tier 2 — Editorial Plus** plan is implemented in [`src/styles/parallax.css`](src/styles/parallax.css) and documented as-built in [`docs/PARALLAX_PLAN.md`](docs/PARALLAX_PLAN.md). It adds five restrained, CSS-only effects with zero JavaScript scroll listeners:

1. Hero blueprint plates separate slightly as the hero exits (panel +22px, coordinates +6px, logo tile −18px).
2. A full-bleed field-note ribbon between Services and Industries drifts horizontally (−4% of its track) as it crosses the viewport.
3. Selected Work mats drift ±12px while their clipped screenshots counter-drift ±8px at a constant `scale(1.06)`.
4. The Approach process rail draws an orange progress stroke (`scaleX(0 → 1)`) behind the existing step markers.
5. The About poster's supplied logo mark drifts ±10px inside the Survey Sheet; the map, coordinates, and caption stay fixed.

How it stays safe and restrained:

- **Native scroll only** — no Lenis, GSAP, Motion, scrolljacking, pinned scenes, or JS scroll listeners. **0 KB JS** added for motion.
- All rules live inside `@supports ((animation-timeline: view()) and (animation-range: entry))` and `(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine) and (min-width: 901px)`.
- **Transform-only** (plus the constant screenshot scale); no layout/paint properties, no `will-change`, no loops, no scroll-reveal hiding.
- Copy, captions, navigation, tabs, forms, Contact, and Footer stay static. Decorative layers are `aria-hidden`; the supplied logo mark and real screenshots are untouched.
- On touch/coarse pointers, ≤ 900px, reduced motion, and browsers without scroll-driven animation support, the complete static design is shown. `@media print` disables the motion and hides the progress stroke.
- **Browser support:** Scroll-Driven Animations are Baseline newly available (27 Oct 2026): Chrome/Edge 115+, Safari 26+, Firefox 159+. Engine threading differs (Chrome/Edge composite eligible effects; Firefox 159 `view()` and Safari 26.0–26.3 run on the main thread; Safari 26.4+ threads them) — no compositor-everywhere claim.
- **Accessibility:** respecting `prefers-reduced-motion` via CSS satisfies WCAG 2.2 SC 2.3.3 (AAA, technique C39); the motion is user-scrubbed and stops with scroll, so SC 2.2.2 is not triggered. No site toggle is required or added.

Keep `parallax.css` imported **after** `App` in `src/main.tsx` (so it lands last in the built CSS), and keep the parallax hooks (`.blueprint__panel/coords/tile`, `.field-note-ribbon*`, `.project-visual--<id> .project-visual__mat/.project-visual__viewport img`, `.process-rail` + `.process-rail__progress`, `.about__poster` + `.about__poster-mark`) intact when editing. Retune distances only via tokens in `tokens.css`. Tier 3 pointer depth remains deferred.

## Premium graphics (“The Drawing Set”)

See [`docs/PREMIUM_GRAPHICS.md`](docs/PREMIUM_GRAPHICS.md) for the full breakdown. In short:

- **Hero System Atlas** — engraved inline-SVG ink sheet (grid, construction arcs, zone marks, registration target, wired nodes, directional ticks, dashed REVIEW loop) with the supplied paper logo tile and sage coordinates plate, against a static paper-grain finish.
- **Services** — six factual orthogonal schematic plates (`FIG. S.01–S.06`) with drawing numbers, ghost catalogue codes, corner ticks and a desktop ruler strip; tabs keep full keyboard support.
- **Industries** — sage Sector Transect band with faint two-level grid, station squares/labels, tick-footed separators and a coordinate ruler.
- **Selected Work** — mounted-print plates with static plate headers, corner crop marks, module indices `01–04`, labelled rollout status block, untouched real screenshots.
- **Approach** — ghost `01–05` numerals, outer crop marks, ruler strip, orange progress rail.
- **About** — Survey Sheet `GB–A / 01` with a real Negros Island locator derived from public-domain Natural Earth data, graticule, Bacolod crosshair, plate label/riso target, untouched supplied mark.
- **Contact** — project brief docket with crop ticks, `GB–C–01` header strip, field indices, desktop ruler strip.
- **Footer** — engineering title block (Studio / Location / Coordinates / Sheet), palette calibration strip, ruler edge, static ink grain.
- Shared print/drafting tokens live in `tokens.css` and are documented in `DESIGN.md` (Print & drafting furniture). No graphics runtime, icon library, or AI imagery is used.

## Items to confirm before launch

These are functional but must be reviewed by the owner:

- **Contact email:** `hello@gobacolod.com` is a placeholder default. Set `VITE_CONTACT_EMAIL` to a real, monitored inbox or update the fallback in `src/data/site.ts`, `index.html` (`noscript` block), and `docs/CONTACT_FORM.md`.
- **Social links:** LinkedIn points to the GoBacolod company page (`https://www.linkedin.com/company/gobacolod/`), Facebook points to the GoBacolod profile (`https://www.facebook.com/profile.php?id=61597746277705`), and GitHub points to `https://github.com/Sa-gg`. `Contact`, `Footer`, and JSON-LD `sameAs` read from the same values in `src/data/site.ts` / `index.html`; update all of them together if these accounts change.
- **Canonical / OG / sitemap URL:** all point to `https://gobacolod.netlify.app/`. Update those absolute URLs in `index.html`, `public/robots.txt`, `public/sitemap.xml`, and `src/data/site.ts` if the site moves to a custom domain (then add the domain in Netlify and update DNS).

## Contact form

The form is frontend-only and opens the visitor's email app with a prefilled project brief. It does not send or store data. Native validation, required fields, status announcements, and the fallback email address are already wired up. See [`docs/CONTACT_FORM.md`](docs/CONTACT_FORM.md) for all integration requirements before replacing the mailto flow with a backend or form provider.

## Deployment (Netlify)

The site is hosted on Netlify at **https://gobacolod.netlify.app/** (Netlify project `gobacolod`, served from the domain root).

- **Continuous deployment:** the Netlify project is linked to this GitHub repository's `main` branch. Every push builds with `npm run check` on Node 22 and publishes `dist/`. Pull requests receive deploy previews.
- **Configuration:** [`netlify.toml`](netlify.toml) defines the build command, Node version, SPA fallback (`/* → /index.html 200`), security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`), and cache headers (hashed `/assets/*` immutable for one year; icons/OG cached for one day).
- **GitHub Pages:** the previous Pages workflow was removed and the GitHub Pages site was unpublished so there is a single hosting target.
- **Manual deploy (optional):** `npm run check` then `netlify deploy --prod --dir=dist` from a logged-in Netlify CLI. Normal workflow is git push only.
- **Custom domain:** add the domain in Netlify → Domain management, then update canonical/OG/JSON-LD URLs in `index.html`, `public/robots.txt`, `public/sitemap.xml`, and `src/data/site.ts` together.

## Accessibility and performance notes

- Semantic landmarks, one `h1`, skip link, visible `:focus-visible` outlines, and reduced-motion support.
- Mobile menu: dialog semantics, Escape to close, body scroll lock, focus return, and a Tab focus trap.
- Services: WAI-ARIA tabs with roving `tabindex` and Arrow/Home/End keyboard support.
- Form: labelled controls, native validation, `aria-describedby` note, and an `aria-live` status region.
- Self-hosted fonts (`font-display: swap`), lazy-loaded project screenshots with explicit dimensions, no icon library, no animation library.
- All external links use `rel="noopener noreferrer"` and announce that they open in a new tab.
- Scroll-linked parallax is CSS-only, transform-only, gated by `prefers-reduced-motion: no-preference` / `(hover: hover)` / `(pointer: fine)` / `(min-width: 901px)`; static fallback is the complete design. Decorative ribbon/progress/graphics are `aria-hidden`; the hero atlas and About survey sheet each expose one `role="img"` label. Print disables the scroll animations. WCAG 2.2 SC 2.3.3 is met via `prefers-reduced-motion` (C39); see `docs/PARALLAX_PLAN.md` §5.
- Services schematics and About locator are informative vector figures with accessible names; all decorative marks/tick rulers are hidden from assistive technology; form labels keep clean accessible names despite decorative field indices.

## Visual verification

Reviewed in Chrome at 1440, 1100, 1024, 768, 390, and 360 px widths (plus 360–1440 full-page screenshots in `%TEMP%\opencode\premium-qa-final\` at verification time):

- `npm run check` passes (TypeScript, oxlint, production build); no console errors or failed requests on load.
- no horizontal overflow (`scrollWidth === clientWidth` at every sampled scroll position) and no offending out-of-viewport elements at any tested width; focusable count (50) stays constant across widths.
- parallax QA harness (borrowed Playwright from the sibling AIMS install; not a project dependency): **151 passed / 0 failed** across fine-pointer motion (1440/1100/1024/901 + 200% zoom), reduced motion, touch/coarse, ≤ 900px, 390/360, and 400% zoom; only informational warnings are the expected `1ms` animation-duration values. Covers timeline subject binding, linear progress-to-transform matching, plate scale, static-mode states, scroll-height consistency across modes, and focusable-set stability.
- anchor navigation clears the sticky header; Contact lands at `top ≈ 81px` below the 80px header.
- mobile menu focus trap, initial focus on Close, Escape close, focus return, and scroll lock verified.
- services tabs verified by keyboard (Arrow keys, Home/End) plus click; panel `aria-labelledby` follows the selected tab; all six schematic plates rendered and inspected.
- reduced-motion mode disables all scroll-linked animations live (and toggles back on), disables hero/blueprint load animations, and restores `scroll-behavior: auto`; touch/coarse and ≤ 900 contexts carry no view-timeline animations.
- print emulation shows static composition with animations `none` and progress stroke hidden; PDF generated (manual print-preview check still recommended).
- form field accessible names verified through the Chromium accessibility tree (`Full name *`, `Organization (optional)`, `Email *`, `What do you need help with? *`, `What are you trying to solve? *`).
- live email-app delivery cannot be automated in a headless browser; the form's validation and mailto builder should be checked once in a desktop browser before launch.
- Firefox 159 and Safari 26 were not available locally; a manual cross-engine pass (including 1440/1024 and print preview) is recommended before or after deploy.
- Netlify production deploy verified at https://gobacolod.netlify.app/ in earlier sessions; re-verify after the next push (canonical/OG URLs, headers, image loading, no console errors).

## Third-party assets and licenses

- **Space Grotesk**, **Inter**, **IBM Plex Mono** — SIL Open Font License 1.1; Latin WOFF2 subsets copied from Fontsource packages. License texts are in `src/assets/fonts/licenses/`.
- **Anthropic Frontend Design skill** — installed unchanged from [`anthropics/skills`](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md); license in `.opencode/skills/frontend-design/LICENSE.txt`.
- **Parallax & Scroll Effects skill** — `design-parallax-scroll` from [`Intense-Visions/harness-engineering`](https://github.com/Intense-Visions/harness-engineering) at commit `daf9bd8aa68a2bf9b2182d726d80dfcaf4468825`; MIT license (Copyright © 2026 Intense Visions, Inc.) in `.opencode/skills/parallax-scroll/LICENSE.txt`; local frontmatter/attribution and `PROJECT-NOTES.md` added.
- **GoBacolod logo artwork** — supplied by the owner; processed into transparent mark/wordmark assets. Project screenshots are from the owner's own systems or public Beehive app.
- **Paper/ink grain textures** — original static SVG noise tiles authored for this project (`src/assets/textures/`).
- **Negros Island locator outline** — derived from [Natural Earth](https://www.naturalearthdata.com/) `ne_10m_land` (public domain; “Made with Natural Earth”). Simplified offline; only the path is committed in `src/components/AboutLocator.tsx`. No OpenStreetMap data used.
- **GoogleChrome `modern-web-guidance`** — read as reference for CSS scroll-driven animation gating, `overflow: clip`, and Baseline/compositor guidance (`docs/PARALLAX_PLAN.md`, `.opencode/skills/parallax-scroll/PROJECT-NOTES.md`). Not installed as a skill; no runtime code copied.
- **Motion** is hand-authored CSS (`src/styles/parallax.css`) with no animation/graphics runtime dependency. `@supports`, Firefox 159 / Safari 26 support notes and the `1ms` duration pattern follow MDN’s scroll-driven animation guidance.
