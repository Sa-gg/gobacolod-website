# GoBacolod application notes — `parallax-scroll`

Read this together with `SKILL.md`, `DESIGN.md`, and `docs/PARALLAX_PLAN.md` before changing any scroll-linked motion.

## Status

Tier 2 (Editorial Plus) is **implemented** in `src/styles/parallax.css` and documented in `docs/PARALLAX_PLAN.md`. Five CSS-only effects: hero plate separation on exit, the field-note ribbon between Services and Industries, work-plate mats with counter-drifting screenshots, the Approach progress rail, and the About poster mark. Tier 3 pointer depth is deferred. Keep this file and the plan in sync when changing motion.

## Posture

- **Native scroll only.** No Lenis, no scroll hijacking, no mandatory scroll snapping, no full-page pinned scenes, no GSAP dependency unless the owner explicitly changes scope.
- **Depth, not spectacle.** GoBacolod should feel like a precisely assembled blueprint that has physical depth, not a cinematic theme park. If an effect calls attention to itself more than the content, reduce it or remove it.
- **No copy moves.** Headlines, paragraphs, navigation, form controls, captions, plate headers, and interactive labels stay anchored to normal scroll. Only decorative layers, project plates, and the real process rail may respond to scroll.

## How the skill applies to this site

- **Technique:** progressive-enhancement CSS scroll-driven animations inside one gate:
  `@supports ((animation-timeline: view()) and (animation-range: entry)) { @media (prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine) and (min-width: 901px) { … } }`.
  No JavaScript scroll listeners. Browsers without support keep the complete static design.
- **Cross-browser syntax:** declare `animation: <name> 1ms linear both;` first, then `animation-timeline` and `animation-range` (the shorthand resets both; Firefox requires a non-zero duration even though linear scroll timelines ignore it). Use named `view-timeline`s declared on the subject/ancestor; never use anonymous `view()` inside an `overflow: hidden/clip` wrapper. Keep all `animation` declarations inside the gate — the global reduced-motion `animation-duration: 0.01ms` rule does not neutralise a view timeline by itself.
- **Rate differentials:** keep within the skill's "subtle depth" range (≈ 0.15–0.25×). The ribbon was reduced from −8% to −4% with four repeated phrase groups; plate drift was reduced to ±12px (image ±8px, scale 1.06). Use the tokens in `tokens.css` rather than typing distances into components.
- **Properties:** animate only `transform` (plus the constant `scale` on the clipped screenshot image). Never animate layout dimensions, `top/left`, `background-position`, `box-shadow`, or `filter`. Individual `translate` is the escape hatch for any future pointer depth so it composes with scroll-animated `transform`.
- **Clipping / scroll containers:** use `overflow: clip`, not `overflow: hidden`, on clipping wrappers (`.approach`, `.field-note-ribbon`, `.project-visual__mat`, `.project-visual__viewport`, `.about__poster`). `overflow: hidden` creates a scroll container and can freeze a view timeline. Never add `overflow-x: hidden` to `html`, `body`, `#root`, or `main` to tame an animation.
- **Scope:** motion is disabled on touch/coarse pointers and viewports ≤ 900px (effects switch on at 901px; the Approach vertical rail at ≤ 860px is untouched). Those users get the intentional static layout.
- **Load vs scroll:** the hero load sequence is the only orchestrated entrance. `.blueprint__tile` and `.blueprint__coords` keep their `blueprint-block-in` fades via paired animation lists (`animation-timeline: auto, --hero-exit`; `animation-range: normal, exit 0% exit 100%`); sync the timings with `Blueprint.css` if they change. `.blueprint__panel` takes the scroll animation alone.
- **Reduced motion:** gate + `@media (prefers-reduced-motion: no-preference)` removes every scroll-linked animation and restores static transforms. No site-level motion toggle is required: WCAG 2.2 SC 2.3.3 (AAA) is satisfied by honouring the OS/browser preference (sufficient technique C39), and SC 2.2.2 is not triggered because the motion is user-scrubbed and stops with scroll. Document this rationale if a toggle is ever proposed; a real toggle must be a real button with state/persistence and apply before motion starts.
- **Print:** `@media print` in `parallax.css` disables the animations and hides the progress stroke.
- **Layer budget:** no more than 3 composited parallax layers in the hero and no more than 2 per other viewport moment. No `will-change`; let the compositor promote active transforms. Layer churn at range boundaries is expected.
- **Edge safety:** `.project-visual__mat` drifts ±12px inside the 16px caption gap; the screenshot counter-drifts ±8px at scale 1.06 inside `.project-visual__viewport` (minimum ~15px headroom at 1024px). Tiles/coords/poster marks have clearance within their panels. Do not raise these distances without re-checking clipping and captions.
- **Timeline scoping:** unique names (`--hero-exit`, `--field-note-ribbon`, `--plate-school-erp`, `--plate-beehive`, `--process`, `--poster`), always referenced from the declaring subject or its descendants. Do not rely on global timeline lookup or add `timeline-scope`.
- **Contact and Footer stay static.**

## Current platform facts (Dec 2026)

- Scroll-driven animations are **Baseline newly available (27 Oct 2026):** Chrome/Edge 115+, Safari 26.0+, Firefox 159+. No polyfill — a polyfill is a main-thread JS scroll listener.
- Compositing: Chrome/Edge composite eligible transform/opacity effects; Firefox 159 composites `scroll()` but runs `view()` on the main thread; Safari 26.0–26.3 ran on the main thread, Safari 26.4+ adds threaded scroll-driven animations. Verify performance with DevTools instead of claiming universal compositor-offload.
- GoogleChrome `modern-web-guidance` (Apache-2.0 code / CC-BY-4.0 guides) was reviewed as reference only; the project keeps two installed skills (`frontend-design`, `parallax-scroll`).
- Unsourced statistics in the upstream skill body (e.g. adult motion-sickness percentages) are unverified heuristics; do not cite them in project docs.

## Guardrails to enforce in review

1. Understand the difference between slower "far" layers and faster "near" layers; keep differentials ≤ 0.25× for this site.
2. Prefer CSS scroll-driven timelines over JS; do not add generic fade-up reveals or loops. If a non-parallax reveal ever needs an observer, use `IntersectionObserver` and unobserve after it fires.
3. Avoid `background-attachment: fixed`, perpetual loops, and paint-property animation; keep the Approach rail as `scaleX` (not SVG `stroke-dashoffset`).
4. Verify with a true static fallback (`animation: none` + `view-timeline: none`, not `animation-timeline: none` alone), reduced-motion emulation, coarse-pointer/mobile viewport, fast scroll, reverse scroll, zoom, print, and resize. Confirm page height unchanged across modes at equal widths and no horizontal overflow at any scroll position.
5. Check that content and features remain fully usable in the static fallback. Scroll effects are decoration, never navigation.
6. Re-run `npm run check` and the temp QA harness (`%TEMP%\opencode\parallax-qa-v2.mjs`, borrowed Playwright from AIMS — not a project dependency) after any change to parallax targets, wrappers, or component dimensions.
