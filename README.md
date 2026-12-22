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
| [`docs/PARALLAX_PLAN.md`](docs/PARALLAX_PLAN.md) | Proposal for restrained, CSS-only scroll motion (not implemented yet) |
| [`docs/CONTACT_FORM.md`](docs/CONTACT_FORM.md) | Current contact-form behavior and backend integration requirements |

Design direction in one line: **warm paper, deep navy ink, brand orange, sage and stone; Space Grotesk / Inter / IBM Plex Mono; the supplied GoBacolod pin mark and wordmark; editorial 12-column layouts; a hero built around an original system-map composition; no SaaS card grids, fake dashboards, or generic gradients.**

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
│   └── PARALLAX_PLAN.md             # Parallax & scroll motion proposal
├── public/                          # favicon.png, app icons, manifest, OG image, robots, sitemap
├── src/
│   ├── assets/
│   │   ├── brand/                   # supplied logo artwork → transparent mark/wordmark PNGs
│   │   ├── fonts/                   # self-hosted Latin WOFF2 files + OFL licenses
│   │   └── work/                    # real project screenshots (School ERP login, Beehive POS)
│   ├── components/                  # Header, Hero, Blueprint, Services, Industries, Work,
│   │                                # Approach, About, Contact, Footer, Logo, Icons
│   ├── data/site.ts                 # all copy/content, links, services, projects, process
│   ├── hooks/useBacolodTime.ts      # live Asia/Manila clock
│   ├── lib/mailto.ts                # project-brief → mailto URL helper
│   ├── styles/                      # fonts.css, tokens.css, global.css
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

A parallax/scroll-motion proposal is documented in [`docs/PARALLAX_PLAN.md`](docs/PARALLAX_PLAN.md). It is **not implemented yet**. The installed `parallax-scroll` skill (see [`.opencode/skills/parallax-scroll/`](.opencode/skills/parallax-scroll/)) governs planning and review:

- native scroll only; no Lenis/GSAP/scrolljacking
- CSS scroll-driven timelines (`animation-timeline`) as progressive enhancement
- transform/opacity only; disabled on touch/coarse pointers, ≤900px, and reduced motion
- moving copy is off-limits; contact and footer stay calm

After approval of a tier in the plan, implement it and update `DESIGN.md`, `README.md`, and the plan status.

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

## Visual verification

Reviewed in Chrome at 1440, 1100, 1024, 768, 390, and 360 px widths:

- no horizontal overflow or clipped sections at any tested width
- anchor navigation clears the sticky header
- mobile menu focus trap, Escape close, focus return, and scroll lock verified
- services tabs verified by keyboard (Arrow keys, Home/End)
- reduced-motion mode disables the hero sequence and smooth scrolling
- Netlify production deploy verified at https://gobacolod.netlify.app/ (build from `main`, canonical/OG URLs, headers, image loading)
- live email-app delivery cannot be automated in a headless browser; the form's validation and mailto builder should be checked once in a desktop browser before launch

## Third-party assets and licenses

- **Space Grotesk**, **Inter**, **IBM Plex Mono** — SIL Open Font License 1.1; Latin WOFF2 subsets copied from Fontsource packages. License texts are in `src/assets/fonts/licenses/`.
- **Anthropic Frontend Design skill** — installed unchanged from [`anthropics/skills`](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md); license in `.opencode/skills/frontend-design/LICENSE.txt`.
- **Parallax & Scroll Effects skill** — `design-parallax-scroll` from [`Intense-Visions/harness-engineering`](https://github.com/Intense-Visions/harness-engineering) at commit `daf9bd8aa68a2bf9b2182d726d80dfcaf4468825`; MIT license (Copyright © 2026 Intense Visions, Inc.) in `.opencode/skills/parallax-scroll/LICENSE.txt`; local frontmatter/attribution and `PROJECT-NOTES.md` added.
- **GoBacolod logo artwork** — supplied by the owner; processed into transparent mark/wordmark assets. Project screenshots are from the owner's own systems or public Beehive app.
