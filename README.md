# GoBacolod — Company Website

The landing page for **GoBacolod**, a software studio based in Bacolod, Philippines. It presents custom software, business systems, web apps, school systems, records/document systems, and automation for businesses, schools, NGOs, and government offices.

**Live site (Netlify):** https://gobacolod.netlify.app/

**Design direction:** **DATUM: BACOLOD** — a warm-paper survey sheet of local work. The hero is a factual map of Negros Island (Natural Earth + NOAA ETOPO data) pointing to Bacolod; the page then scrolls through six service sheets, a sector transect, a two-project flat file, a five-step traverse, an origin sheet, and a project brief docket. Copy is plain business-owner language (`docs/COPY_DECK.md`).

## Stack

- [Vite 8](https://vite.dev/) + [React 19](https://react.dev/) + TypeScript
- Hand-authored CSS with design tokens (no Tailwind, no UI kit)
- [GSAP 3.15.1](https://gsap.com/) (`ScrollTrigger`, `DrawSVGPlugin`) + `@gsap/react` 2.1.2 + [Lenis](https://lenis.darkroom.engineering/) 1.3.32 for desktop scroll, pinned scenes and reveals
- Self-hosted fonts: Space Grotesk Variable, Inter Variable, IBM Plex Mono (Latin WOFF2 subsets, ~98 KB total)
- No WebGL, Three.js, Rive, Lottie, SplitText, animation framework, or icon library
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

## Design and project instructions

| File | Purpose |
|---|---|
| [`DESIGN.md`](DESIGN.md) | Visual source of truth: thesis, brand assets, color, type, layout, as-built section plans, component style, motion, review checklist |
| [`AGENTS.md`](AGENTS.md) | Project rules for AI coding agents |
| [`docs/COPY_DECK.md`](docs/COPY_DECK.md) | Approved owner-facing copy and reading-order rules |
| [`docs/MOTION_PLAN.md`](docs/MOTION_PLAN.md) | As-built GSAP + Lenis motion system, tokens, scene timings, performance & QA results |
| [`docs/PREMIUM_GRAPHICS.md`](docs/PREMIUM_GRAPHICS.md) | Graphics direction: Negros survey map, CSS-drawn service schematics, plate furniture, data provenance |
| [`docs/CONTACT_FORM.md`](docs/CONTACT_FORM.md) | Contact-form behavior and backend integration requirements |
| [`docs/PARALLAX_PLAN.md`](docs/PARALLAX_PLAN.md) | Archived: previous CSS-only Tier 2 parallax baseline |
| [`.opencode/skills/README.md`](.opencode/skills/README.md) | Curated skill library, pinned sources/licenses, precedence and routing |
| [`SESSION.handoff.md`](SESSION.handoff.md) | Latest delivery handoff and verification summary |

## Project structure

```text
gobacolod/
├── netlify.toml                     # Netlify build, SPA fallback, headers, caching
├── .opencode/skills/                # Curated design/motion/QA skills + README (dev only, not shipped)
├── AGENTS.md · DESIGN.md · README.md · SESSION.handoff.md
├── docs/
│   ├── COPY_DECK.md · MOTION_PLAN.md · PREMIUM_GRAPHICS.md
│   ├── CONTACT_FORM.md · PARALLAX_PLAN.md (archived)
├── scripts/build-negros-map.mjs     # Offline map geometry generator (dev only)
├── public/                          # favicon, app icons, site.webmanifest, og-image.png, robots, sitemap
├── src/
│   ├── assets/
│   │   ├── brand/                   # supplied logo artwork → transparent mark/wordmark PNGs
│   │   ├── fonts/                   # self-hosted Latin WOFF2 files + OFL licenses
│   │   ├── textures/                # static paper-grain.svg + ink-grain.svg tiles
│   │   └── work/                    # real project screenshots (School ERP login, Beehive POS), 1440×900
│   ├── components/                  # Header, Hero, NegrosHeroMap, Services, ServiceSchematic,
│   │                                # FieldNoteRibbon, Industries, Work, Approach, About, AboutLocator,
│   │                                # Contact, Footer, Logo, Icons (+ component CSS)
│   ├── data/site.ts                 # copy: services, sectors, process, principles, field notes, projects, site
│   ├── data/negrosMap.ts            # generated map geometry (do not hand-edit)
│   ├── motion/                      # gsap.ts, queries.ts, SmoothScroll.tsx, refresh.ts
│   ├── lib/mailto.ts                # project-brief → mailto URL helper
│   ├── styles/                      # fonts.css, tokens.css, global.css, print.css
│   ├── App.tsx
│   └── main.tsx                     # wraps App in SmoothScroll + StrictMode; imports styles incl. print.css
├── index.html                       # metadata, Open Graph, JSON-LD, noscript fallback
├── package.json
└── vite.config.ts
```

## Brand assets and palette

The owner-supplied logo (orange arc + navy pin mark, “Go” orange / “Bacolod” navy wordmark) was processed into transparent PNGs:

- `src/assets/brand/gobacolod-mark.png` — full-color mark
- `src/assets/brand/gobacolod-mark-light.png` — light mark for navy surfaces
- `src/assets/brand/gobacolod-wordmark.png` — full-color wordmark
- `src/assets/brand/gobacolod-wordmark-light.png` — light wordmark
- `public/favicon.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` — mark centered on a paper square

Palette tokens: **navy `#0E1D3E`** (primary ink), **orange `#FF6600`** (single accent), warm paper `#F5F3EE`, sage `#A8B6A1`, stone `#DCDAD3`. Do not introduce other oranges/navies, orange text on paper, orange on sage, or substitute a live-text wordmark. Do not redraw or recolor the supplied artwork.

## Editing content

All owner-facing content lives in [`src/data/site.ts`](src/data/site.ts):

- `services` — six service sheets: name, code, description, deliverables, good-fit note
- `sectors` — businesses, schools, NGOs, government (title, code, description, typical systems, optional proof link)
- `processSteps` — five-step approach (title, description, outcome)
- `principles` — About principles
- `fieldNotes` — approved phrases in the decorative ribbon between Services and Industries
- `projects` — Selected Work entries approved by the owner. `projects[0]` is the featured School ERP Suite; `projects[1]` is Beehive. Modules use `name` + `role`; `status` renders as the rollout note; `liveUrl` / `sourceUrl` are optional.
- `site` — contact email, social links, coordinates, description
- `navItems` — header/footer anchors (the `#approach` label is “How we work”)

Project screenshots live in `src/assets/work/` as 16:10 (1440×900) images. Keep the `data-work` hooks in `Work.tsx` (plate/copy/annotation layers) intact when editing the pinned scene. Copy changes must stay aligned with `docs/COPY_DECK.md`.

## Selected work: sources and accuracy

Only two projects are approved for the site. No clients, metrics, testimonials, response times, or results are invented.

| Project | Links | What the page claims | Source of truth |
|---|---|---|---|
| **School ERP Suite** (featured) — EnrollPro, AIMS, ATLAS, SMART | No public links (repos and deployments are private/internal) | Four connected systems: EnrollPro (enrollment, sectioning, learner records, School Form 1); AIMS (learning materials, AI-assisted quizzes, mastery locks, interventions); ATLAS (automated timetabling, faculty loading, room allocation); SMART (quarterly grades, attendance, School Form 5). **Intended for rollout** at Hinigaran National High School and Pulupandan National High School. Stack: React, TypeScript, Express, Prisma, PostgreSQL. | EnrollPro login screenshot + READMEs and system docs in the EnrollPro, AIMS, and ATLAS repositories; integration descriptions from the EnrollPro login screen. |
| **Beehive** — Restaurant POS & management system | Live: https://beehive-pwa.netlify.app · Source: https://github.com/Sa-gg/beehive-pwa | Offline-first PWA with IndexedDB; POS, orders, inventory, staff roles, sales reporting; server edition used PostgreSQL. | Public Beehive repo READMEs and live POS app. |

Screenshot notes:

- `src/assets/work/school-erp-login.jpg` — EnrollPro login screen for Hinigaran National High School, from the EnrollPro project manual assets; resized/cropped to 1440×900.
- `src/assets/work/beehive-pos.jpg` — captured from the live Beehive POS screen using the public demo account documented in the Beehive repo README.

Rules:

- The School ERP Suite is **intended for rollout**; never change the copy to say it is live, deployed, or in production at either school without owner confirmation. The exact sentence appears in the Work scene, static archive, and print.
- Do not publish private repository URLs, internal Tailscale hosts, API keys, test accounts, or learner data.
- Do not add or re-add any other project without explicit owner approval.

## Motion, scroll, and fallbacks

The full specification and measured results are in [`docs/MOTION_PLAN.md`](docs/MOTION_PLAN.md). Summary:

- **Gates:** motion only inside `gsap.matchMedia` with `prefers-reduced-motion: no-preference`; pinned scenes additionally require `(min-width: 1100px) and (min-height: 720px) and (hover: hover) and (pointer: fine)`. Lenis smooth scrolling requires `(min-width: 1025px)` + fine pointer + motion allowed.
- **Scenes:** Hero camera zoom `1 → 1.5` on the Negros map (track pulled up under the sticky header so 720p screens fit at scroll 0); Services six-sheet plate stack (300svh); Industries transect (200svh); Work flat file with School ERP → Beehive wipe and navy handoff (260svh); Approach traverse with 70% dwell / 30% transition timing (240svh). The ribbon drifts with scroll; About uses one-shot reveals + a ±12px mark drift; Contact has one calm entrance; Header/Footer/print stay static in content.
- **No motion JS in fallbacks:** touch, narrow, reduced-motion and print render the complete static page; print CSS (`src/styles/print.css`, imported last in `main.tsx`) unpins everything and prints all six services, both projects and all five steps (11 pages, no blanks).
- **Focus safety:** scroll never drops focus. Outgoing panels that still hold focus stay interactive until blur; the Work scene moves focus to the entering project tab before hiding the old one; hero copy exit is held while a CTA is focused. Anchor links move focus to the destination section (81px below the header). Cold deep links (`/#work`, `/#contact`, …) land correctly under motion and reduced motion.
- **Accessibility:** semantic landmarks, one `h1`, skip link, visible `:focus-visible` outlines, service tabs with roving tabindex/Arrow/Home/End, mobile menu dialog with focus trap/Escape/focus return/scroll lock, `aria-live` form status, decorative annotations `aria-hidden` or CSS pseudo-elements so reading order stays plain (`docs/COPY_DECK.md`). Hover transforms are gated to fine pointers.
- **Map data:** `src/data/negrosMap.ts` is generated offline from Natural Earth 10m (`ne_10m_land` + admin boundary) and NOAA ETOPO 2022 15s (public domain / CC0). Regenerate with `scripts/build-negros-map.mjs`; no runtime map library.

## Contact form

The form is frontend-only and opens the visitor's email app with a prefilled project brief. It does not send or store data. Native validation, required fields, status announcements, and the fallback email address are wired up. See [`docs/CONTACT_FORM.md`](docs/CONTACT_FORM.md) for integration requirements before replacing the mailto flow with a backend or form provider.

## Accessibility and performance notes (measured 2026-12-23)

- `npm run check` passes (TypeScript, oxlint with one pre-existing Fast Refresh warning for `useLenisInstance` in `SmoothScroll.tsx`, production build).
- **Bundle:** single JS chunk ≈ 501 kB raw / **167.8 kB gzip**; CSS ≈ 118 kB raw / 19.6 kB gzip; fonts 97.9 kB; work screenshots lazy-loaded (145 kB + 157 kB). No code-splitting; Vite warns about the >500 kB raw chunk. Revised budget: JS ≤ 175 kB gzip, JS+CSS ≤ 195 kB gzip (`docs/MOTION_PLAN.md` §7).
- **Scroll pacing** (headed Chrome 159, local preview, final build; clean wheel passes): normal **59.0 fps** mean — Hero 60.0, Services 59.3, Industries 59.0, Work 60.0, Approach 60.0, after 60.0; **0 long tasks during scroll**; CLS during scroll ≤0.0004. At 4× CPU: mean **50.9 fps** — Hero 57.7, Services 36.6, Work 49.6, Approach 50.0; 12 short long tasks (50–90 ms). The slowest normal-mode moment is the first hand-off into Services (~166 ms frame); it is the stage's first paint, not a recurring stutter.
- **Startup (known limitation):** cold load still shows a ~0.5 s main-thread task on desktop (≈390 ms on mobile emulation, ≈435 ms reduced) from React 19 + GSAP/ScrollTrigger setup in one bundle; FCP ≈0.38 s, LCP ≈1.06 s local, CLS 0.00137. LCP/CLS pass; eliminating the startup task would need deferred below-fold scene setup or chunk splitting.
- The earlier Tier-2 CSS scroll-timeline parallax (`src/styles/parallax.css`, `Blueprint.tsx`, `useBacolodTime`) is retired; see `docs/PARALLAX_PLAN.md` for history.

## Visual verification

Final verification artifacts live outside the repo in `%TEMP%\opencode\qa-resume\` (borrowed Playwright from the sibling AIMS install; never added to this project):

- **Functional QA — 135/135 checks passed** on the final build:
  - `verify-core.mjs` (78/78): hero initial fit at 1440×900 / 1280×720 / 1100×720; header Tab reveal without scroll jump, hide-on-scroll after mouse nav click, active indicator on `#work`/`#contact`, anchor offset 81px; contact placeholder width + `getByLabel(exact)` accessible names; hero CTA focus guard; cold deep links under motion and reduced; proof-link focus → `#work` + 81px; mobile menu links focus + close; Services focus hold/release, zero overflow frames across live reduced toggles, hint gating (desktop static hidden / touch shown); Approach live reduced round-trips ×2, timing at boundary samples, marker jumps mid-dwell, anchor offsets; fresh reduced; Industries focus hold/release.
  - `verify-work.mjs` (38/38): Work pinned scene active (track 3240px, archive hidden); annotation windows sampled across the timeline; Beehive sidebar chip at 63.4% inside clip; focus flip Beehive → School lands on School tab and bee panel becomes inert; switcher focus/jumps; archive status sentence; live reduced round-trip; 1280×720 and 1100×720 fit; 1024 static; 390 touch static; fresh reduced 5 columns; no-JS fallback in first viewport.
  - `verify-print.mjs` (19/19): print DOM + real Chrome PDF — **11 A4 pages, 0 blank**, all six services (schematics drawn), all five steps, both projects + exact School ERP status, no skip link, no overflow.
- **Visual spot checks** generated screenshots: hero 1440×900 & 1280×720, Work Beehive 1440, Work School 1440, Services S.03 schematic, OG card; automated fit checks cover the remaining 1280×720 / 1100×720 shots.
- **Perf harness** (`perf/scripts/01-load-bundle.mjs`, `02b-clean-wheel.mjs`, `probe-profile.mjs`): results in `perf/reports/`.
- **Open items not fully verified locally:** Firefox/Safari rendering, real physical devices, a physical print output, and live `mailto:` delivery from the contact form should be spot-checked by the owner. Netlify production deploy is verified after each push to `main`.

## Deployment (Netlify)

The site is hosted on Netlify at **https://gobacolod.netlify.app/** (Netlify project `gobacolod`, served from the domain root).

- **Continuous deployment:** the Netlify project is linked to this repository's `main` branch. Every push builds with `npm run check` on Node 22 and publishes `dist/`. Pull requests receive deploy previews.
- **Configuration:** [`netlify.toml`](netlify.toml) defines the build command, Node version, SPA fallback (`/* → /index.html 200`), security headers, and cache headers (hashed `/assets/*` immutable for one year; icons/OG cached for one day).
- **Manual deploy (optional):** `npm run check` then `netlify deploy --prod --dir=dist` from a logged-in Netlify CLI. Normal workflow is git push only.
- **Custom domain:** add the domain in Netlify → Domain management, then update canonical/OG/JSON-LD URLs in `index.html`, `public/robots.txt`, `public/sitemap.xml`, and `src/data/site.ts` together.

## Items to confirm before/after launch

- **Contact email:** `hello@gobacolod.com` is a placeholder default. Set `VITE_CONTACT_EMAIL` to a real, monitored inbox or update the fallback in `src/data/site.ts`, `index.html` (`noscript` block), and `docs/CONTACT_FORM.md`.
- **Social links:** LinkedIn → `https://www.linkedin.com/company/gobacolod/`, Facebook → `https://www.facebook.com/profile.php?id=61597746277705`, GitHub → `https://github.com/Sa-gg`. Contact, Footer, and JSON-LD `sameAs` read from the same values in `src/data/site.ts` / `index.html`; update together if these accounts change.
- **Canonical / OG / sitemap URL:** all point to `https://gobacolod.netlify.app/`. Update `index.html`, `public/robots.txt`, `public/sitemap.xml`, and `src/data/site.ts` together if the site moves to a custom domain.
- **OG image:** `public/og-image.png` (1200×630) is regenerated from the new hero; regenerate whenever the hero changes.

## Third-party assets and licenses

- **Space Grotesk**, **Inter**, **IBM Plex Mono** — SIL Open Font License 1.1; Latin WOFF2 subsets from Fontsource packages; license texts in `src/assets/fonts/licenses/`.
- **GSAP 3.15.1** (`ScrollTrigger`, `DrawSVGPlugin`), **@gsap/react 2.1.2**, **Lenis 1.3.32** — MIT licenses (see `node_modules/*/LICENSE` / package metadata). No SplitText is bundled.
- **Negros map geometry** — Natural Earth 10m land + admin lines (public domain; “Made with Natural Earth”, v5.1.2) and NOAA ETOPO 2022 15s (public domain / CC0, NOAA NCEI, doi:10.25921/fd45-gt74). Generated offline by `scripts/build-negros-map.mjs`; only the resulting data module is committed.
- **GoBacolod logo artwork** — supplied by the owner. Project screenshots are from the owner's own systems or the public Beehive app.
- **Paper/ink grain textures** — original static SVG noise tiles authored for this project (`src/assets/textures/`).
- **Skill library** (`.opencode/skills/`) — vendored dev-only skills with pinned upstream commits and licenses; see `.opencode/skills/README.md` and each skill's `SOURCE.md` / `LICENSE.txt`. The old `parallax-scroll` skill is archived under `.opencode/skills/.archive/` and not discovered.
- **Reference reading:** `GoogleChrome/modern-web-guidance` was consulted as guidance for scroll effects, `overflow: clip`, and compositor considerations; no code copied.
