# GoBacolod — Company Website

The landing page for **GoBacolod**, a software solutions studio based in Bacolod, Philippines. It presents custom software, business systems, web applications, education technology, information systems, and automation for businesses, schools, NGOs, and public institutions.

**Live site (GitHub Pages):** https://sa-gg.github.io/gobacolod-website/

> This is the company website. The existing [`Sa-gg/GoBacolod`](https://github.com/Sa-gg/GoBacolod) repository is a separate Smart Travel & Commute product and was not modified.

## Stack

- [Vite 8](https://vite.dev/) + [React 19](https://react.dev/) + TypeScript
- Hand-authored CSS with design tokens (no Tailwind, no UI kit, no animation library)
- Self-hosted fonts: Space Grotesk Variable, Inter Variable, IBM Plex Mono (Latin WOFF2 subsets, ~100 KB total)
- GitHub Actions → GitHub Pages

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
| [`DESIGN.md`](DESIGN.md) | Visual source of truth: “Civic Modernist Blueprint” direction, color, type, spacing, layout, section plans, motion, review checklist |
| [`AGENTS.md`](AGENTS.md) | Project rules for AI coding agents |
| [`.opencode/skills/frontend-design/SKILL.md`](.opencode/skills/frontend-design/SKILL.md) | Anthropic Frontend Design skill, installed for OpenCode (`@frontend-design`); license in the same folder |
| [`docs/CONTACT_FORM.md`](docs/CONTACT_FORM.md) | Current contact-form behavior and backend integration requirements |

Design direction in one line: **warm paper, ink, terracotta, sage and stone; Space Grotesk / Inter / IBM Plex Mono; editorial 12-column layouts; a hero built around an original system-map composition; no SaaS card grids, fake dashboards, or generic gradients.**

## Project structure

```text
gobacolod/
├── .github/workflows/deploy.yml     # GitHub Pages deployment
├── .opencode/skills/frontend-design # Installed frontend-design skill + license
├── AGENTS.md
├── DESIGN.md
├── docs/CONTACT_FORM.md
├── public/                          # favicon, app icons, manifest, OG image, robots, sitemap
├── src/
│   ├── assets/
│   │   ├── fonts/                   # self-hosted Latin WOFF2 files + OFL licenses
│   │   └── work/                    # real project screenshots (Beehive, Parfly)
│   ├── components/                  # Header, Hero, Blueprint, Services, Industries, Work,
│   │   │                            # MobilitySchematic, Approach, About, Contact, Footer, Logo, Icons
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

## Editing content

All main content lives in [`src/data/site.ts`](src/data/site.ts):

- `services` — six service tabs and their deliverables / fit notes
- `sectors` — businesses, education, NGOs, public sector
- `processSteps` — the five-step approach
- `principles` — About section principles
- `projects` — selected work (featured project + secondary projects)
- `site` — contact email, social links, coordinates

After changing project entries, keep the `project-visual--<id>` hooks and screenshot dimensions (16:10, 1440×900 or larger) in mind. Project screenshots are imported from `src/assets/work/`.

## Selected work: sources and accuracy

The work section features three real, verifiable builds from the founder's public repositories. No clients, metrics, testimonials, or results are invented.

| Project | Live | Source | What the page claims (all from the linked repo) |
|---|---|---|---|
| Beehive — Restaurant POS & management system | https://beehive-pwa.netlify.app | https://github.com/Sa-gg/beehive-pwa | Offline-first PWA with IndexedDB; POS, orders, inventory, staff roles, sales reporting; server edition used PostgreSQL |
| Parfly — Courier management platform | https://parfly.netlify.app | https://github.com/Sa-gg/Parfly | Customer and driver apps, web admin panel, role-based access, live parcel tracking |
| GoBacolod — Smart travel & commute concept | https://gobacolod.vercel.app | https://github.com/Sa-gg/GoBacolod | AI-assisted jeepney routing, fare guidance, event-aware route changes, local discovery, governed transit data (RAG + MCP concept) |

Screenshot notes:

- `src/assets/work/beehive-pos.jpg` — captured from the live Beehive POS screen using the public demo account documented in the project README.
- `src/assets/work/parfly-home.jpg` — captured from the live Parfly landing page.
- GoBacolod uses a custom vector **route concept schematic** (`MobilitySchematic.tsx`), clearly captioned as a schematic rather than a screenshot.

If any live project changes, re-check the copy in `src/data/site.ts` before launch.

## Placeholder items to confirm before launch

These are functional but must be reviewed by the owner:

- **Contact email:** `hello@gobacolod.com` is a placeholder default. Set `VITE_CONTACT_EMAIL` to a real, monitored inbox or update the fallback in `src/data/site.ts`, `index.html` (`noscript` block), and `docs/CONTACT_FORM.md`.
- **Social links:** GitHub points to `https://github.com/Sa-gg`; LinkedIn points to `https://www.linkedin.com/in/patricksagum`. Replace them with company profiles if preferred.
- **Canonical / OG / sitemap URL:** all assume `https://sa-gg.github.io/gobacolod-website/`. Update those absolute URLs and `public/robots.txt`, `public/sitemap.xml`, and `index.html` if the site moves to a custom domain.

## Contact form

The form is frontend-only and opens the visitor's email app with a prefilled project brief. It does not send or store data. Native validation, required fields, status announcements, and the fallback email address are already wired up. See [`docs/CONTACT_FORM.md`](docs/CONTACT_FORM.md) for all integration requirements before replacing the mailto flow with a backend or form provider.

## Deployment (GitHub Pages)

The workflow at `.github/workflows/deploy.yml` runs on every push to `main`:

1. `npm ci`
2. `npm run check` with `VITE_BASE_PATH=/gobacolod-website/`
3. Uploads `dist/` as a Pages artifact
4. Deploys to GitHub Pages

Repository setup required once: **Settings → Pages → Build and deployment → Source: GitHub Actions** (or `POST /repos/Sa-gg/gobacolod-website/pages` with `{"build_type":"workflow"}`).

To verify the subpath build locally (PowerShell):

```powershell
$env:VITE_BASE_PATH='/gobacolod-website/'; npm run check; npm run preview
# open http://localhost:4173/gobacolod-website/
```

For local development, leave `VITE_BASE_PATH` unset so assets resolve from `/`.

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
- live email-app delivery cannot be automated in a headless browser; the form's validation and mailto builder should be checked once in a desktop browser before launch

## Third-party assets and licenses

- **Space Grotesk**, **Inter**, **IBM Plex Mono** — SIL Open Font License 1.1; Latin WOFF2 subsets copied from Fontsource packages. License texts are in `src/assets/fonts/licenses/`.
- **Anthropic Frontend Design skill** — installed unchanged from [`anthropics/skills`](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md); license in `.opencode/skills/frontend-design/LICENSE.txt`.
- Project screenshots and the GoBacolod mark/diagrams are original or captured from the founder's own live projects.
