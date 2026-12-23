# GoBacolod Project Instructions

## Before changing anything

1. Read `DESIGN.md` in full. It is the visual source of truth: palette, brand assets, type scale, spacing, layout, section plans, motion, and content rules.
2. Read the existing code and component CSS before editing. Match the established naming and token usage.
3. Use the `frontend-design` and `anti-slop-design` skills (read from `.opencode/skills/` or global skills) for landing-page and UI work. Copy follows `docs/COPY_DECK.md` (business-owner plain language).
4. For motion, pinning, smooth scroll, or reveals, read `.opencode/skills/README.md` (precedence + routing), load the relevant installed skills (`gsap-scrolltrigger`, `gsap-react`, `gsap-plugins`, `lenis`, `frontend-atlas`, `awwwards-web-design`, `scroll-and-webgl`), and follow `docs/MOTION_PLAN.md`. Do not invent scroll effects outside that plan. The old `.opencode/skills/.archive/parallax-scroll/` is historical only.
5. For print/drafting graphics, plate furniture, grain, schematic figures, or the Negros survey map, follow the “Print finish & drafting furniture” rules in `DESIGN.md` and `docs/PREMIUM_GRAPHICS.md`. Keep tokens in `src/styles/tokens.css`; map data lives in `src/data/negrosMap.ts`.
6. Do not add a project to Selected Work unless the owner has explicitly approved it for this website. Public or private GitHub repositories are not automatically portfolio items. Do not re-add removed projects without owner approval.
7. Never fabricate company information, clients, testimonials, project results, statistics, rollout status, response times, or social accounts. The School ERP Suite is **intended for rollout** at Hinigaran National High School and Pulupandan National High School — do not claim it is live there.

## Design rules

- Follow the **Civic Modernist Blueprint** direction in `DESIGN.md`.
- Use the CSS custom properties in `src/styles/tokens.css`. Do not introduce raw hex colors, ad-hoc font sizes, or spacing values outside the documented scales.
- Palette: warm paper, deep navy ink (`#0E1D3E`), brand orange accent (`#FF6600`), sage, stone. One accent: brand orange. Use navy text on orange, never white/paper. Orange text is only allowed on navy.
- Brand logo: use the supplied artwork assets in `src/assets/brand/` (full-color on paper, light variants on navy). Do not redraw the mark, substitute a live-text wordmark, recolor it, or wrap it in a background box.
- One radius token (`--radius: 4px`). No large rounded cards, pill buttons, glassmorphism, gradient blobs, glowing effects, or soft drop shadows.
- Do not add generic AI landing-page patterns: repeated three-column feature cards, all-caps eyebrows above every section, middle-dot metadata lines, arrows on every link, or fade-up scroll reveals on every section.
- Keep motion purposeful and owner-readable. **DATUM: BACOLOD** uses GSAP 3.15.1 (`ScrollTrigger`, `DrawSVGPlugin`) + `@gsap/react` 2.1.2 with desktop-only Lenis smooth scrolling (see `docs/MOTION_PLAN.md`); no SplitText or WebGL. All motion lives inside `gsap.matchMedia` branches gated by `(prefers-reduced-motion: no-preference)` and, for pinned scenes, `(min-width: 1100px) and (min-height: 720px) and (hover: hover) and (pointer: fine)`. Sticky stages are CSS `position: sticky`; one ScrollTrigger per scene; scrub with `scrub: true`; no infinite loops, no scroll-snap hijacking, no moving text while it is being read. Below the gate, on touch, and under reduced motion, render the complete static layout (no Lenis, no ScrollTriggers, no hidden content). Keep CSS `scroll-behavior: auto` everywhere (Lenis owns desktop smoothing). Contact/Footer stay static apart from one-shot entrances. Respect `prefers-reduced-motion` everywhere and clear inline GSAP styles on every teardown (including after GSAP's revert) so live toggles leave clean static layouts.
- Mobile and tablet layouts are first-class. Verify at 1440px, 1100px, 1024px, 768px, 390px, and 360px.

## Content rules

- The contact email (`hello@gobacolod.com`) is a placeholder until the owner confirms a real inbox. Keep it configurable through `VITE_CONTACT_EMAIL` and documented in `README.md`.
- The contact form currently opens the visitor's email app with a prefilled message. If you add a real backend or form service, update the helper, UI note, status copy, and `docs/CONTACT_FORM.md`.
- Selected Work may only feature projects the owner has explicitly approved for the website. Keep project descriptions factual; do not publish private repository URLs, internal hosts, API keys, test accounts, or learner data.
- Copy is plain, direct, and specific. Sentence case for headings. No filler marketing language.

## Stack and conventions

- Vite + React 19 + TypeScript, hand-authored CSS with design tokens, self-hosted Latin font subsets in `src/assets/fonts/`. No UI kit or CSS framework. Motion stack: `gsap` 3.15.1, `@gsap/react` 2.1.2, `lenis` 1.3.32 (all imported through `src/motion/gsap.ts` / `SmoothScroll.tsx`). Do not add WebGL/Three/Rive/Lottie/cursor/slider libraries.
- Components live in `src/components/`, content and links in `src/data/site.ts`, map geometry in `src/data/negrosMap.ts`, shared utilities in `src/lib/`, motion core in `src/motion/`.
- Keep accessibility intact: semantic landmarks, skip link, visible focus outlines, labelled controls, keyboard-operable tabs/menu, aria-live form status.
- All external links use `target="_blank"` with `rel="noopener noreferrer"` and an accessible indication that they open in a new tab.
- Run `npm run check` (typecheck + lint + production build) after changes, then inspect the rendered page on desktop and mobile before calling the work done.

## Deployment

- Hosted on Netlify at `https://gobacolod.netlify.app/` (Netlify project `gobacolod`, linked to this repository's `main` branch).
- Build config lives in `netlify.toml`: `npm run check` → publish `dist`, Node 22, SPA fallback, security headers, long-lived hashed-asset caching. Pushes to `main` build and publish automatically; pull requests get deploy previews.
- Do not add GitHub Pages workflows or base-path workarounds. The site is served from the domain root (`vite.config.ts` has no custom `base`).
- Canonical, Open Graph, JSON-LD, `public/robots.txt`, and `public/sitemap.xml` URLs point to `https://gobacolod.netlify.app/`; update them together if a custom domain is attached. Netlify project settings/links live in Netlify, not in this repo.
- When branding changes, regenerate `public/og-image.png` from the updated hero and keep `public/favicon.png`, app icons, and `site.webmanifest` in sync.
