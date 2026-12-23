# Installed OpenCode skills

This project uses a curated motion/design skill library for the **DATUM: BACOLOD** rebuild. Vendored copies live here with pinned upstream commits, `LICENSE.txt` and `SOURCE.md`. Skills are loaded explicitly by ID (`@skill-id`) or read directly from `SKILL.md`; supporting `references/` files are only read on demand.

## Precedence (resolve conflicts in this order)

1. **Owner brief + `AGENTS.md` + `DESIGN.md` + `docs/COPY_DECK.md` + `docs/MOTION_PLAN.md`** — project truth always wins.
2. **`anti-slop-design`** (+ `frontend-design` as a secondary restraint pass) — rejects generic motion slop, decorative parallax, fade-up-everything, hidden-until-JS content.
3. **`awwwards-web-design`** + **`scroll-and-webgl`** + **`motion`** — motion budgets, visible-by-default boot, one signature per viewport, performance fallbacks.
4. **`frontend-atlas`** + official **GSAP / Lenis** skills — concrete implementation recipes and API ground truth.
5. **`animate` / `choreograph` / `animation-performance`** — UI micro-interaction timing and interaction craft.
6. **`review-animations`** + **`jury`** / **`awwwards`** — final review and scoring gates (explicit invocation only).

## When to load what

| Task | Load first | Supporting files |
|---|---|---|
| Visual direction, signature moment, design critique | `awwwards-web-design` | `references/motion.md`, `references/directions.md`, `references/quality-gates.md`; `anti-slop-design` |
| Motion budget, scroll model, reduced-motion + no-JS fallbacks | `scroll-and-webgl`, `motion` | `awwwards-web-design/references/motion.md` |
| GSAP + ScrollTrigger + React 19 + Vite scenes, cleanup | `gsap-scrolltrigger`, `gsap-react` | `gsap-core`, `gsap-timeline`, `gsap-performance`; `frontend-atlas/references/scroll-gsap.md` |
| Masked line reveals, DrawSVG diagrams | `gsap-plugins` | `frontend-atlas/references/text-effects.md`, `references/backgrounds-svg-canvas.md` (this build hand-masks lines and does **not** ship `SplitText`; the plugin reference stays for future work) |
| Lenis smooth scroll, anchors, modal stop/start, sticky | `lenis` | `frontend-atlas/references/scroll-gsap.md` (setup + refresh), `references/performance-a11y.md` |
| Sticky tracks, pinned chapters, horizontal sections, refresh discipline | `frontend-atlas` | `references/scroll-gsap.md`, `references/motion-principles.md`; `gsap-scrolltrigger` |
| Hero Negros survey map, sticky camera, SVG choreography | `frontend-atlas` | `references/scroll-gsap.md`, `references/backgrounds-svg-canvas.md`; `awwwards-web-design/references/motion.md` |
| Buttons, tabs, menu, hover/press/focus micro-motion | `animate`, `choreograph` | `animation-performance` |
| Final motion/UI review (explicit) | `review-animations` | `awwwards-web-design/references/quality-gates.md`, `scroll-and-webgl` "Marks of a page that will be turned off", `jury` (`@jury`) |
| Copy/voice | `anti-slop-writing` | `docs/COPY_DECK.md` |

## Installed skills

| Skill ID | Source (pinned) | License | Role |
|---|---|---|---|
| `anti-slop-design`, `anti-slop-writing`, `frontend-design`, `anti-slop-code`, `anti-slop-shipping` | session/global skills | per their folders | Design/writing/engineering guardrails |
| `awwwards-web-design` | `owenisas/awwwards-web-design` @ `4546147` | MIT | Evidence-grounded direction, motion tokens, QA gates, recipes |
| `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-react`, `gsap-performance`, `gsap-utils` | `greensock/gsap-skills` @ `aed9cfd` | MIT | Official GSAP API ground truth (note: `gsap-scrolltrigger`'s `refreshPriority` sentence is inverted vs GSAP docs — higher = refreshed first; prefer creation in page order) |
| `frontend-atlas` | `flash-hero/GOATED-UI-SKILL` @ `8c51536` | MIT | 474-recipe implementation cookbook + `scripts/motion-audit.mjs` |
| `lenis` | `darkroomengineering/lenis` @ `69cddc5` | MIT | Official Lenis skill (local YAML description fix recorded in `SOURCE.md`) |
| `scroll-and-webgl`, `motion` | `paragonhq/stealth-skills` @ `f5eb283` | MIT | Performance/a11y budget + motion decision guardrails |
| `animate`, `choreograph`, `animation-performance`, `review-animations` | `emilkowalski/skills` @ `82d613b` | MIT | UI interaction timing + explicit review gate (`@review-animations`) |
| `awwwards`, `jury` | `juliobsz/skills` @ `9532295` | MIT | Engine/motion/QA references + blind-critic scoring (use selectively; do not run as a Next.js scaffolder here) |

## Archived

- `.opencode/skills/.archive/parallax-scroll/` — the previous CSS-only Tier 2 parallax skill and project notes. Superseded by `docs/MOTION_PLAN.md`; kept only as historical reference for the retired CSS tier. Hidden folder is not discovered by OpenCode.

## Conflict decisions already made

- **Visible by default**: no CSS `opacity: 0` pre-hiding; GSAP start states only inside the desktop/no-preference `gsap.matchMedia` branch, before first paint; reduced motion/touch/no-JS see complete static content.
- **Sticky over JS pins**: CSS `position: sticky` stages + one ScrollTrigger per scene; no GSAP `pin: true` spacers unless a scene cannot work otherwise (then re-test CLS).
- **One smooth-scroll owner**: Lenis only on desktop fine-pointer/no-preference, driven by `gsap.ticker` with `lagSmoothing(0)`, `lerp: 0.1`, `syncTouch: false`, `respectReducedMotion: true`. No ScrollSmoother, no CSS `scroll-behavior: smooth`.
- **Tokens**: `DESIGN.md` / `tokens.css` own timing + easing. Do not import another skill's token CSS; map recipes onto `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)` (GSAP `expo.out`), `--ease-move` (GSAP `power2.inOut`), `--ease-exit` (GSAP `power2.in`), and `linear`/`none` for scrubs.
- **No WebGL / Three.js / Rive / Lottie / GSAP 4 beta**. SVG + DOM + CSS + GSAP 3.15 + Lenis only.
- **No Loops**: no infinite decorative loops; ribbon is scrubbed by scroll only.
- **Copy**: `docs/COPY_DECK.md` wins over any skill's example copy; no invented claims or projects.
