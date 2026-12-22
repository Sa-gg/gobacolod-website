# GoBacolod Website — Session Handoff

_Last updated: 2026-12-22 (Asia/Manila)_

## Start here

1. Read `AGENTS.md` and `DESIGN.md` first.
2. Check `git status -sb` and `git log -3 --oneline` to confirm you are on `main` at `26ca0d7` or later and the tree is clean.
3. Read `docs/PARALLAX_PLAN.md` — the parallax/scroll-motion proposal is the main pending decision.

## Project at a glance

- **Company:** GoBacolod — software solutions studio based in Bacolod, Philippines.
- **Local folder:** `C:\Users\parus\Desktop\gobacolod`
- **GitHub:** https://github.com/Sa-gg/gobacolod-website (`main`, public)
- **Live site:** https://gobacolod.netlify.app/
- **Netlify admin:** https://app.netlify.com/projects/gobacolod (team: `Sa-gg’s team`; site name `gobacolod`)
- **Stack:** Vite 8 + React 19 + TypeScript, hand-authored CSS with tokens, self-hosted Latin WOFF2 fonts (Space Grotesk Variable, Inter Variable, IBM Plex Mono). No UI kit, no Tailwind, no animation library.
- **Hosting:** Netlify, linked to GitHub repo `main` through Netlify’s GitHub App (`installation_id 47175743`); pushes auto-build with `npm run check` on Node 22 → publish `dist`. Site ID: `4b5ba9fa-ac26-4095-85af-9b6b37220b14`.
- **Old hosting removed:** GitHub Pages workflow deleted and Pages unpublished (`sa-gg.github.io/gobacolod-website/` returns 404). GitHub repo homepage points to Netlify.
- **Old Netlify note:** No old GoBacolod Netlify site existed in the connected Netlify team (the old commute app is on Vercel at `gobacolod.vercel.app`, untouched). The canonical `gobacolod` Netlify site name was unclaimed, so it was created for this website.

## Current state (completed)

### Branding
- Owner supplied logo artwork (orange arc + navy pin mark; “Go” orange / “Bacolod” navy wordmark).
- Processed from white background into transparent PNGs in `src/assets/brand/`:
  - `gobacolod-mark.png`, `gobacolod-wordmark.png` (full color for paper/light surfaces)
  - `gobacolod-mark-light.png`, `gobacolod-wordmark-light.png` (navy areas recolored to paper for the navy footer)
- Palette aligned to logo: navy ink `#0E1D3E`, brand orange `#FF6600`, warm paper `#F5F3EE`, sage `#A8B6A1`, stone `#DCDAD3`.
- CSS token names: `--accent`, `--accent-hover`, `--ink`, `--sage`, etc. (old `--terracotta*` names removed).
- Logo used in header, mobile menu, footer, hero paper tile, About poster; favicon/app icons (`public/favicon.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`) and `public/og-image.png` regenerated from the new branding.
- `public/favicon.svg` (old origin/reach mark) was deleted; `favicon.png` is referenced in `index.html` and manifest icons are PNG.

### Selected Work
- **Featured — School ERP Suite** (`id: school-erp`): EnrollPro, AIMS, ATLAS, SMART.
  - Copy says **intended for rollout** at **Hinigaran National High School** and **Pulupandan National High School** — not live/deployed there. Do not upgrade this claim without owner confirmation.
  - Module rows: EnrollPro (enrollment, sectioning, learner records, School Form 1); AIMS (learning materials, AI-assisted quizzes, mastery locks, interventions); ATLAS (automated timetabling, faculty loading, room allocation); SMART (quarterly grades, attendance, School Form 5).
  - Tech line: React / TypeScript / Express / Prisma / PostgreSQL.
  - Screenshot: `src/assets/work/school-erp-login.jpg` (EnrollPro login screen showing the integrated systems, resized/cropped 1440×900). Original came from the EnrollPro project manual assets; no private links are published.
- **Secondary — Beehive** (`id: beehive`): restaurant POS & management system; live https://beehive-pwa.netlify.app and source https://github.com/Sa-gg/beehive-pwa; screenshot `src/assets/work/beehive-pos.jpg`.
- **Removed:** Parfly (and its image/links) and the GoBacolod commute app + route schematic. Do not re-add them without explicit owner approval. `src/components/MobilitySchematic.tsx` and `src/assets/work/parfly-home.jpg` are deleted.
- Layout: featured project in 7/5 visual/text split; secondary entry in reversed 5/7 row. Project data supports `modules` + `status` + optional `liveUrl`/`sourceUrl`/`liveLabel`; only render links that exist.

### Social links (verified live 200)
Stored in `site` and shared `socialLinks` array in `src/data/site.ts`; used by `Contact.tsx`, `Footer.tsx`, and JSON-LD `sameAs`:
- LinkedIn: https://www.linkedin.com/company/gobacolod/
- Facebook: https://www.facebook.com/profile.php?id=61597746277705
- GitHub: https://github.com/Sa-gg

### Netlify hosting / metadata
- `netlify.toml`: build `npm run check`, publish `dist`, `NODE_VERSION=22`; SPA redirect `/* → /index.html 200`; security headers (nosniff, X-Frame-Options DENY, Referrer-Policy, Permissions-Policy); `Cache-Control: immutable` for `/assets/*`; 1-day cache for icons/OG.
- Canonical, Open Graph, Twitter, JSON-LD `url`/`sameAs`, `public/robots.txt`, `public/sitemap.xml`, `site.ts` fallback URL, README, and docs all use `https://gobacolod.netlify.app/`.
- `vite.config.ts` has no custom `base` (domain root).
- `.env.example` contains only commented `VITE_CONTACT_EMAIL` and `VITE_SITE_URL`.
- Netlify auto-deploy verified on commits `3a7464d` and `26ca0d7`; `26ca0d7` is the currently published deploy.

### Contact form (still frontend-only)
- `Contact.tsx` uses native validation and `buildMailtoUrl()` in `src/lib/mailto.ts`; valid submit opens visitor’s default email app prefilled, sets `role="status"` fallback message. No server, no stored data.
- **`hello@gobacolod.com` is still a placeholder default** unless the owner confirmed it. Configure `VITE_CONTACT_EMAIL` (Netlify env var or `.env.local`) and update fallback in `src/data/site.ts`, `index.html` `<noscript>` link, and docs if the inbox changes.
- Backend/form-service integration requirements: `docs/CONTACT_FORM.md`.

### Installed skills
- `.opencode/skills/frontend-design/SKILL.md` — Anthropic Frontend Design (unchanged + license).
- `.opencode/skills/parallax-scroll/SKILL.md` — from `Intense-Visions/harness-engineering` `agents/skills/claude-code/design-parallax-scroll/SKILL.md`, commit `daf9bd8aa68a2bf9b2182d726d80dfcaf4468825`, MIT. Added YAML frontmatter + attribution; body unchanged. Local additions: `PROJECT-NOTES.md`, `SOURCE.md`, `LICENSE.txt`.
- `.opencode/skills/README.md` explains when to load which skill. `AGENTS.md` requires reading `parallax-scroll` + `PROJECT-NOTES.md` for any scroll-linked motion.

## Main pending work: Parallax / scroll motion

**Status:** planned only — NOT implemented. Owner asked to research a parallax skill and plan the effect; the plan awaits tier approval.

**Recommended: Tier 2 — Editorial Plus** (all CSS-only, no JS animation libraries):
1. **Hero blueprint exit:** panel (far) `+22px`, coordinates plate (mid) `+6px`, logo tile (near) `−18px` across `.hero__visual` exit view timeline.
2. **Field-note ribbon** between Services and Industries: repeated mono phrase strip, `aria-hidden`, shifts `0 → −8%` horizontally across its view range.
3. **Work plates:** each project mat drifts `+16px → −16px`; image counter-drifts `−10px → +10px` at `scale(1.05)` inside clipped mat.
4. **Approach rail:** orange progress stroke `scaleX(0 → 1)` over the existing faint base rail (desktop only).
5. **About poster:** logo mark drifts `+10px → −10px`; coords/caption fixed.

**Tiers:** Tier 1 = effects 1+3+4; Tier 2 = 1+2+3+4+5 (recommended); Tier 3 = Tier 2 + optional pointer-reactive hero depth (±4px, fine pointers, rAF, small JS hook).

**Non-negotiables:** native scroll only (no Lenis, GSAP, scrolljacking, document snap, pinned scenes); CSS `animation-timeline` inside `@supports`; transform/opacity only; copy never moves; disabled for `prefers-reduced-motion`, `(hover: none)`, `(pointer: coarse)`, and `max-width: 900px`; Contact/Footer stay static; no `opacity: 0` scroll reveals; layer budget per plan.

Full details, tokens, example structure, verification checklist, and open decisions are in `docs/PARALLAX_PLAN.md`.
**Open decisions for owner:** which tier; confirm/edit ribbon copy (`LOCAL ROOTS / DIGITAL REACH / SCHOOL SYSTEMS / BUSINESS SYSTEMS / WEB PLATFORMS / AUTOMATION / BACOLOD, PHILIPPINES`); ribbon placement (between Services and Industries recommended vs inside Industries top).

**If implementing:** add tokens to `src/styles/tokens.css` + `DESIGN.md`; add `process-rail__progress` span and `FieldNoteRibbon` component; create `src/styles/parallax.css` imported last in `src/main.tsx`; verify static fallback, reduced-motion, touch, 1440 desktop scroll, no overflow/page-height change, and update plan status + README/DESIGN.

## Other open items / guardrails

- **Do not** claim School ERP Suite is live/deployed at the two schools; only “intended for rollout”.
- **Do not** publish private GitHub repo URLs, Tailscale hosts, API keys, test accounts, or learner data. Private/internals source repos used for research only.
- **Do not** add/re-add removed projects or feature unapproved projects. Only two approved projects are listed.
- Custom domain later: attach in Netlify → Domain management, then update all absolute URLs together (`index.html`, `public/robots.txt`, `public/sitemap.xml`, `src/data/site.ts`, README/docs) and canonical/OG/JSON-LD.
- Re-run `npm run check` after any change and visually inspect screenshots; then push to `main` (Netlify auto-deploys in ~10s).
- Auth already exists locally: GitHub via stored credential helper; Netlify CLI (`netlify-cli/27.31.0`) logged in through `%APPDATA%\netlify\Config\config.json`. Never print/copy tokens into the repo or chat. Netlify API works with the stored CLI token; CLI `--help`/some commands can be slow/hang in this environment, so direct Node `fetch` to `https://api.netlify.com/api/v1/...` is often faster.
- Local preview tip: port `4173` is often occupied by another local project on this machine. Use a unique port (e.g. `vite preview --port 4420 --strictPort`) and verify the page title before trusting screenshots.
- Test/temp artifacts live outside the repo under `%TEMP%\gobacolod-reference\` (not committed).

## Verification already completed (as of last update)

- `npm run check` passes (tsc, oxlint, production build).
- Responsive checks: 1440, 1100, 1024, 768, 390, 360 — `scrollWidth === clientWidth`, no offenders.
- Mobile menu focus trap/Escape/focus return/body scroll lock; service tabs Arrow/Home/End; skip link; reduced-motion disables hero/blueprint animations and smooth scroll; form native validation works.
- Netlify production deploy verified: HTTP 200, correct title/canonical/OG/JSON-LD, logo/fonts/images load, security + cache headers present, no console errors.
- Social links live check: Contact + Footer + JSON-LD show LinkedIn company page, Facebook profile, GitHub; old personal LinkedIn URL absent; text encoding clean (em dashes/degree signs render correctly).
- `mailto` helper output verified separately (subject/body encoding); real email-client handoff still needs one manual desktop check before launch.

## Useful commands

```powershell
cd C:\Users\parus\Desktop\gobacolod
npm install
npm run dev          # local dev
npm run check        # typecheck + oxlint + production build
npm run preview      # preview dist (use unique port if 4173 busy)
git status -sb
git log -5 --oneline
```

## Recent commits

- `26ca0d7` Update social links to GoBacolod company pages
- `3a7464d` Document Netlify deployment verification
- `53c5652` Switch hosting from GitHub Pages to Netlify
- `b84858f` Add school ERP project, brand logo, and parallax plan
- `16e58c3` Remove GoBacolod commute app from selected work
- `9c5b5b5` Build GoBacolod company landing page
