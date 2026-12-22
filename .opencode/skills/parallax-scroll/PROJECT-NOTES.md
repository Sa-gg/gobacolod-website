# GoBacolod application notes — `parallax-scroll`

Read this together with `SKILL.md`, `DESIGN.md`, and `docs/PARALLAX_PLAN.md` before implementing any scroll-linked motion.

## Posture

- **Native scroll only.** No Lenis, no scroll hijacking, no mandatory scroll snapping, no full-page pinned scenes, no GSAP dependency unless the owner explicitly changes scope.
- **Depth, not spectacle.** GoBacolod should feel like a precisely assembled blueprint that has physical depth, not a cinematic theme park. If an effect calls attention to itself more than the content, reduce it or remove it.
- **No copy moves.** Headlines, paragraphs, navigation, form controls, and interactive labels stay anchored to normal scroll. Only decorative layers, project plates, and the real process rail may respond to scroll.

## How the skill applies to this site

- **Technique:** progressive-enhancement CSS scroll-driven animations (`animation-timeline: view()` / named timelines) inside `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`. No JavaScript scroll listeners. Browsers without support keep the static composition.
- **Rate differentials:** keep within the skill's "subtle depth" range (≈0.15–0.25x). Use the CSS tokens from the plan — do not type magic distances into components.
- **Properties:** animate only `transform` (translate/scale) and `opacity`. Never animate layout dimensions, `top/left`, `background-position`, `box-shadow`, or `filter`.
- **Scope:** parallax is disabled on touch/coarse pointers and viewports ≤ 900px. Those users get the intentional static layout. Sticky layout patterns are not required for this plan.
- **Load vs scroll:** the hero's load sequence (headline lines, blueprint fade-in) already exists. Scroll-linked motion begins only when an element starts leaving the viewport; it must not replay or fight the entrance.
- **Reduced motion:** `prefers-reduced-motion: reduce` disables every scroll-linked animation and restores static transforms. Sticky content (if ever used) may remain, but no scroll-scrubbed motion.
- **Layer budget:** no more than 3 composited parallax layers in the hero and no more than 2 in any other viewport. Do not add `will-change` globally; let the compositor promote animated transforms only.
- **Edge safety:** layers that translate must have enough bleed or overflow clipping so no edge of an image/panel is exposed. Project screenshots sit inside an `overflow: hidden` mat; keep at least 4% scale headroom.

## Design and tokens

- Palette: paper / navy ink / brand orange / sage / stone. Use existing CSS custom properties from `src/styles/tokens.css`; never hard-code brand hex values.
- Brand orange is an accent, not a large surface. Scroll effects must not turn orange into wallpaper.
- Motion durations/easings from `tokens.css` apply to hover/load/state changes. Scroll timelines are scrubbed by the user's scroll position, so they do not use duration/easing curves.
- Add any new parallax distance tokens to `src/styles/tokens.css` and `DESIGN.md` in the same change.

## Guardrails from the skill to enforce in review

1. Understand the difference between slower "far" layers and faster "near" layers; keep differentials ≤ 0.25x for this site.
2. Prefer CSS scroll-driven timelines over JS; if a non-parallax reveal really needs an observer, use `IntersectionObserver` and unobserve after it fires. Do not add generic fade-up reveals to every section.
3. Avoid `background-attachment: fixed`, perpetual loops, and animating paint properties.
4. Verify with JavaScript-free static fallback, reduced-motion emulation, a coarse-pointer/mobile viewport, fast scroll, reverse scroll, and resize. Confirm the page height does not change and no horizontal overflow appears.
5. Check that content and features remain fully usable in the static fallback. Scroll effects are decoration, never navigation.
