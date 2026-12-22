# GoBacolod Project Instructions

## Before changing anything

1. Read `DESIGN.md` in full. It is the visual source of truth: palette, type scale, spacing, layout, section plans, and content rules.
2. Read the existing code and component CSS before editing. Match the established naming and token usage.
3. Use the `frontend-design` skill in `.opencode/skills/frontend-design/SKILL.md` for landing-page and UI work. Load it with `@frontend-design` or read it directly.
4. Do not copy the visual language of the old `Sa-gg/GoBacolod` travel app. That repository is a separate product. This repository is the GoBacolod software-solutions studio website.
5. Never fabricate company information, clients, testimonials, project results, statistics, response times, or social accounts.

## Design rules

- Follow the **Civic Modernist Blueprint** direction in `DESIGN.md`.
- Use the CSS custom properties in `src/styles/tokens.css`. Do not introduce raw hex colors, ad-hoc font sizes, or spacing values outside the documented scales.
- One accent: terracotta. Use ink text on terracotta, never white. Terracotta text is only allowed on ink.
- One radius token (`--radius: 4px`). No large rounded cards, pill buttons, glassmorphism, gradient blobs, glowing effects, or soft drop shadows.
- Do not add generic AI landing-page patterns: repeated three-column feature cards, all-caps eyebrows above every section, middle-dot metadata lines, arrows on every link, or fade-up scroll reveals on every section.
- Keep motion restrained. The hero load sequence is the one orchestrated moment. Hover/active/focus responses and the service panel transition are welcome. Respect `prefers-reduced-motion`.
- Mobile and tablet layouts are first-class. Verify at 1440px, 1024px, 768px, and 390px.

## Content rules

- The contact email (`hello@gobacolod.com`) is a placeholder until the owner confirms a real inbox. Keep it configurable through `VITE_CONTACT_EMAIL` and documented in `README.md`.
- The contact form currently opens the visitor's email app with a prefilled message. If you add a real backend or form service, update the helper, UI note, status copy, and `docs/CONTACT_FORM.md`.
- Selected work may only reference verifiable projects under the owner's public GitHub account (`Sa-gg`). Keep project descriptions factual and update links when needed.
- Copy is plain, direct, and specific. Sentence case for headings. No filler marketing language.

## Stack and conventions

- Vite + React 19 + TypeScript, hand-authored CSS with design tokens, Fontsource self-hosted fonts. No UI kit or CSS framework.
- Components live in `src/components/`, content and links in `src/data/site.ts`, shared utilities in `src/lib/`.
- Keep accessibility intact: semantic landmarks, skip link, visible focus outlines, labelled controls, keyboard-operable tabs/menu, aria-live form status.
- All external links use `target="_blank"` with `rel="noopener noreferrer"` and an accessible indication that they open in a new tab.
- Run `npm run check` (typecheck + lint + production build) after changes, then inspect the rendered page on desktop and mobile before calling the work done.

## Deployment

- Pushes to `main` deploy the production build to GitHub Pages through `.github/workflows/deploy.yml`.
- `vite.config.ts` reads `VITE_BASE_PATH` for the repository base path (default `/`). The workflow sets `/gobacolod-website/`.
- Canonical and Open Graph URLs live in `index.html`; update them if the site moves to a custom domain.
