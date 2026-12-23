# GoBacolod — Parallax & Scroll Motion Plan (ARCHIVED — superseded)

> **Superseded 2026-12-23 by `docs/MOTION_PLAN.md` (DATUM: BACOLOD).** The implementation below was the CSS-only Tier 2 baseline and has been retired (its `src/styles/parallax.css` was removed; the old skill is archived under `.opencode/skills/.archive/parallax-scroll/`). Kept for historical reference only.

# GoBacolod — Parallax & Scroll Motion Plan (as built)

**Working title:** _The Blueprint Breathes_
**Status:** **Implemented — Tier 2 (Editorial Plus)**, 2026-12-23
**Skill basis:** `.opencode/skills/parallax-scroll/` (installed from `Intense-Visions/harness-engineering`) + `frontend-design` + `DESIGN.md`
**Research basis:** six parallel research passes (agent skills landscape, CSS Scroll-Driven Animations status, libraries/tooling, premium graphics, codebase audit, QA/accessibility) plus GoogleChrome `modern-web-guidance` scroll guides (reference only — not installed). No runtime dependencies were added.

## 1. Why this motion exists

The static site has a strong identity — warm paper, navy ink, brand orange, sage, editorial grid, and a hero built around a system blueprint. This layer adds **spatial depth between sections** without animating the page like a showcase. Native scrolling stays in charge; decorative layers drift a few pixels relative to each other; the real process rail draws as the reader reaches it.

### Motion thesis

> **Native scrolling, quiet depth.** The reader always controls the pace. Decorative layers drift by small amounts relative to each other, project plates behave like mounted prints, and the five-step process draws itself as you scroll. Content never moves, fades in late, or waits for scroll.

### Non-negotiables (all enforced in the implementation)

- **No scroll hijacking.** No Lenis, GSAP, Motion, Rellax, Locomotive, smooth-scroll wrapper, document scroll snap, or JS scroll listeners.
- **No moving copy.** Headlines, paragraphs, navigation, tabs, form fields, buttons, captions, and plate headers stay anchored to normal scroll. Only the supplied poster mark, framed screenshots, the ribbon strip, rail stroke, and three hero plates move.
- **CSS-only progressive enhancement.** Every animation lives inside `@supports` + `@media` in `src/styles/parallax.css`. Unsupported browsers, reduced-motion users, touch/coarse pointers, and viewports ≤ 900px see the complete static composition.
- **No silent content.** Nothing starts at `opacity: 0` waiting for scroll.
- **Animate `transform` (and constant `scale` on clipped screenshots) only.** No layout properties, filters, `background-attachment: fixed`, or box-shadow animation. No `will-change`.
- **No new runtime dependencies.** 0 KB JavaScript added.
- **Contact and Footer stay static.**
- **Calibrated distances and differentials stay in the restrained range** (≈ 0.2× scroll for the ribbon; small local plate drifts).

## 2. Effects as implemented

| # | Where | Timeline subject → animated element | Motion | Scroll range |
|---|---|---|---|---|
| 1 | **Hero blueprint exit** | `.hero__visual` → `.blueprint__panel`, `.blueprint__coords`, `.blueprint__tile` | Panel `0 → +22px`, coords `0 → +6px`, logo tile `0 → −18px` (`translateY`) | `exit 0% → exit 100%` of `.hero__visual` |
| 2 | **Field-note ribbon** between Services and Industries | `.field-note-ribbon` (clipping band) → `.field-note-ribbon__track` | Track `0 → −4%` X of its own width (`translateX`) | `cover 0% → cover 100%` |
| 3 | **Selected Work plates** (School ERP + Beehive) | Each `.project-visual__mat` → itself and its `.project-visual__viewport img` | Mat `+12px → −12px`; screenshot counter-drifts `−8px → +8px` with constant `scale: 1.06` inside the clipped viewport | `cover 10% → cover 90%` of each mat |
| 4 | **Approach process rail** | `.process-rail` wrapper → `.process-rail__progress` | Orange stroke `scaleX(0 → 1)`, origin left, behind the numbered markers | `cover 15% → cover 75%` |
| 5 | **About brand poster** | `.about__poster` → `.about__poster-mark` | Supplied logo mark `+10px → −10px`; map, coordinates, caption fixed | `cover 0% → cover 100%` |

### Tokens (`src/styles/tokens.css`, mirrored in `DESIGN.md`)

```css
--parallax-hero-far: 22px;
--parallax-hero-mid: 6px;
--parallax-hero-near: -18px;
--parallax-plate: 12px;         /* retuned from 16px so the mat never touches the 16px caption gap */
--parallax-plate-image: 8px;    /* retuned from 10px for clip headroom at 901–1024px */
--parallax-plate-zoom: 1.06;    /* retuned from 1.05; scale stays constant */
--parallax-poster: 10px;
--parallax-ribbon-shift: -4%;   /* retuned from -8%: 4 repeated groups keep ~0.2× differential */
```

### Feature + preference gate

```css
@supports ((animation-timeline: view()) and (animation-range: entry)) {
  @media (prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine) and (min-width: 901px) {
    /* all view timelines + animations */
  }
}
```

- The `animation-range` clause screens out partial implementations; `animation-timeline` alone is weaker.
- Every `animation` declaration is inside the gate. `global.css`'s reduced-motion rule (`animation-duration: 0.01ms !important`) does **not** neutralise a scroll timeline on its own, so the media query is the actual off switch.
- `@media print` after the gate disables the animations and hides `.process-rail__progress`.

## 3. Technical decisions & fixes vs the original proposal

1. **Cross-browser animation syntax.** Each scroll animation uses a full shorthand with a non-zero duration: `animation: <name> 1ms linear both;`, then `animation-timeline` and `animation-range` **after** it (the `animation` shorthand resets `animation-timeline`/`animation-range`). Firefox requires a non-zero `animation-duration`; durations are ignored on linear scroll timelines.
2. **Hero entrance preserved.** `.blueprint__tile` and `.blueprint__coords` already own `blueprint-block-in` fades (`Blueprint.css`). `parallax.css` composes them as paired animation lists:
   `animation: blueprint-block-in 480ms 220ms var(--ease-out) both, parallax-hero-near 1ms linear both;`
   `animation-timeline: auto, --hero-exit; animation-range: normal, exit 0% exit 100%;`
   Keep the two entrance timings in `parallax.css` in sync with `Blueprint.css` if they change. `.blueprint__panel` has no entrance animation and takes the single scroll animation.
3. **Overflow trap fixed.** `.approach` changed from `overflow: hidden` to `overflow: clip`; an `overflow: hidden` ancestor is a scroll container and would freeze the rail's view timeline. `.field-note-ribbon`, `.project-visual__mat`, `.project-visual__viewport`, and `.about__poster` also clip with `overflow: clip`.
4. **Named timelines only inside their own subtrees.** `--hero-exit`, `--field-note-ribbon`, `--plate-school-erp`, `--plate-beehive`, `--process`, `--poster`. The animated elements are the subjects themselves or descendants; no reliance on global or hoisted timeline lookup, and `timeline-scope` is not used. The ribbon track, poster mark, and plate screenshots never use anonymous `view()` from inside a clipping wrapper.
5. **Valid process-rail markup.** `.process-rail` is a `<div>` wrapper holding the `<span class="process-rail__progress" aria-hidden="true">` and `<ol class="process-rail__list">`. The progress span's static base is `display: none`; the gate sets `display: block` and animates `scaleX`. It paints above the base `::before` rail and below the step markers (which are later in DOM order). The vertical rail at ≤ 860px and widths 861–900px remain unchanged.
6. **Work plates clip and drift safely.** `.project-visual__mat` carries the timeline and the ±12px drift. Inside it, `.project-visual__viewport` owns the 1px border, radius, aspect-ratio, and `overflow: clip`; the `img` fills it, counter-drifts ±8px, and gets `scale: 1.06` only in motion mode. Caption sits outside the mat with `margin-top: var(--space-s)` (16px), leaving 4px clearance at the +12px extreme. Plate headers are static, outside the moving mat.
7. **Ribbon width safety.** `FieldNoteRibbon` repeats the seven-phrase list four times (`groupCount = 4`) with `width: max-content`; at −4% shift the track still covers 2560px+ viewports with no gap. The band has `aria-hidden="true"`; the phrase list lives in `fieldNotes` in `src/data/site.ts`. Copy approved 2026-12-23: `Local roots / Digital reach / School systems / Business systems / Web platforms / Automation / Bacolod, Philippines`; placement approved between Services and Industries.
8. **Import order.** `src/main.tsx` imports `./styles/parallax.css` after `App`, so it lands after component CSS (including `Blueprint.css`) in the production bundle. Verified in the built stylesheet.
9. **Reduced motion / touch / mobile.** On reduce, touch/coarse pointers, ≤ 900px, and unsupported browsers: no timeline names are applied, no parallax animation exists, the progress stroke stays `display: none`, and the ribbon is a static clipped strip. Pre-existing one-shot load animations (hero, blueprint, service panel, mobile menu) still run under `no-preference` on touch as before. That is expected.

## 4. Browser support & performance (Dec 2026)

- **Baseline newly available 27 Oct 2026:** Chrome/Edge 115+, Safari 26.0+, Firefox 159+. Older browsers keep the static design — no polyfill (the flackr polyfill is a main-thread JS scroll listener).
- **Engine threading:** Chrome/Edge composite eligible scroll-driven transform/opacity animations; Firefox 159 composites `scroll()` but runs `view()` timelines on the main thread; Safari 26.0–26.3 ran on the main thread, Safari 26.4+ adds threaded scroll-driven animations. Do not assume compositor-thread everywhere; verify with DevTools rather than promising numbers.
- **Layer budget:** hero ≤ 3 layers; work plates mat + image (2) per visible plate; ribbon/rail/poster 1 each. No `will-change`; layers are promoted for active animation ranges only.
- **Effect set:** 6 timeline subjects, 10 animated elements; small and comfortably within budget. No JS scroll polling, no loops, no animated filters.

## 5. Accessibility

- **WCAG 2.2 SC 2.3.3 Animation from Interactions (AAA):** scroll-linked parallax is non-essential motion triggered by interaction. Honouring `prefers-reduced-motion` via CSS satisfies the requirement (WAI sufficient technique C39); the gated CSS removes all parallax before it starts and restores the static design. No site-level toggle is required for conformance and none was added (keeps the layer JS-free).
- **SC 2.2.2 Pause, Stop, Hide (A):** not triggered — nothing auto-plays, loops, or keeps moving after scroll stops; each effect is a pure function of scroll position and stops at its range ends.
- **Reading order, focus order, and content:** unchanged. The ribbon is `aria-hidden="true"`; the progress span is `aria-hidden="true"`; the poster keeps its single `role="img"` + `aria-label`; the blueprint keeps its `role="img"` + `aria-label`; project links, tabs, form fields, and headings remain in normal flow and are never covered by a moving layer.
- **No information is conveyed only by motion**; captions, coordinates, step numbers, and text stay visible in the static design.
- **Vestibular safety:** small translations, no rotation or zoom, no full-viewport moving backgrounds, no animated blur/opacity, copy static, touch/reduced motion static. The ribbon is the only horizontal movement; its travel was reduced from −8% to −4% (≈ 0.2× scroll with four repeated groups) after QA review flagged the stronger differential.

## 6. Rejected alternatives

- **Libraries:** GSAP + ScrollTrigger is free for commercial use since v3.13 (proprietary no-charge license, ≈ 45 KB gzip) but unnecessary for small CSS translations and against the no-dependency rule. Lenis, Locomotive Scroll, Motion scroll APIs, Rellax, AOS, ScrollReveal, Theatre.js, anime.js and Swiper were rejected for scroll takeover, scroll listeners, reveal-hiding patterns, licensing traps, or maintenance status.
- **Rive / Lottie / Spline / three.js:** runtime weight (≈ 30 KB to > 1 MB+gzip or WASM), licensing/watermark changes (Rive paid-export splash Dec 2026; Spline watermarks; LottieFiles plan traps), and mismatch with the print-like blueprint direction.
- **Tier 3 pointer depth:** deferred. If approved later, add `src/hooks/usePointerParallax.ts`: one passive `pointermove` listener on `.hero`, rAF-batched, writes unitless `--pointer-x/y` on the hero element; CSS applies the separate `translate` property on `.blueprint__panel/coords/tile` (composes with the scroll-animated `transform`); same media gate; reset on leave/blur/media change/unmount; no React state per pointer event.
- **Page reading-progress bar (`scroll(root block)`)**, sticky scenes, horizontal scroll sections, SVG scroll stroke-draw (paint, not composited), and reveal-on-scroll animations: not part of this plan.

## 7. Verification

- **Automated harness:** `%TEMP%\opencode\parallax-qa-v2.mjs` (built from the research QA harness; borrows Playwright from `C:\Users\parus\Desktop\AIMS` — not a project dependency). Phase 1 run: **151 passed, 0 failed**; 50 informational warnings only (`animation-duration` computes to `0.001s` because of the 1ms Firefox-safe duration — expected).
- **Modes covered:** fine-pointer motion at 1440, 1100, 1024, 901 and 200% zoom on 1920 (960 CSS px); reduced motion at 1440/1100/1024/901; touch/coarse at 1440/1024; heights 900/768/390/360; 400% zoom on 1440 (360 CSS px). Checks include: timeline subject binding, linear progress → transform match (with tolerance), plate image effective scale 1.06, rail stroke hidden in static modes, `scrollWidth === clientWidth` at sampled scroll positions, `scrollHeight` identical across motion/reduced/touch at equal widths, focusable set unchanged, keyboard/anchor checks.
- **Gotchas for future testers:** do not simulate fallback with only `animation-timeline: none !important` (the animation falls onto the document timeline and jumps to its end keyframe). Use `animation: none !important` + `view-timeline: none !important` on targets or a truly unsupported engine. Do not pass `animations: 'disabled'` to Playwright screenshots (it neutralises view-timeline animations). Use `scrollTo({ behavior: 'instant' })` and wait two `requestAnimationFrame`s because `html { scroll-behavior: smooth }` and lazy timeline updates.
- **Manual checks still recommended:** Firefox 159 and Safari 26 real-device/macOS passes (not installed locally); print PDF (`page.pdf()`) shows static state with no progress stroke; headed Chrome Performance/Layers trace at 4× CPU throttle; full-page visual review at 1440 / 1100 / 1024 / 768 / 390 / 360; taste check of the ribbon in motion.

## 8. Files

- `src/styles/parallax.css` — gated scroll-linked animations + keyframes + print neutraliser
- `src/styles/tokens.css` + `DESIGN.md` — parallax tokens & motion notes
- `src/styles/global.css` — static paper grain (`--paper-grain` from `src/assets/textures/paper-grain.svg`)
- `src/components/FieldNoteRibbon.tsx` / `.css` — new decorative ribbon; rendered in `App.tsx` between Services and Industries
- `src/components/Approach.tsx` / `.css` — rail wrapper, `.process-rail__list`, `.process-rail__progress`
- `src/components/Work.tsx` / `.css` — `.project-visual__viewport`, clip/scale-ready image framing, caption spacing
- `src/components/About.tsx` / `.css` — poster clip; Survey Sheet graphics (see `docs/PREMIUM_GRAPHICS.md`)
- `src/components/Blueprint.tsx` / `.css` — System Atlas SVG; retains `.blueprint__panel/coords/tile` hooks & load keys
- `src/main.tsx` — `parallax.css` imported after `App`
- `docs/PREMIUM_GRAPHICS.md` — Drawing Set direction, assets, sources, verification

## 9. Owner decisions recorded (2026-12-23)

1. **Tier:** Tier 2 — Editorial Plus (all five effects). Tier 3 pointer depth deferred.
2. **Ribbon copy:** approved as listed in §3.7; placement between Services and Industries.
3. **Premium graphics:** Full Drawing Set approved.
4. **Skills:** keep the two installed skills; borrow GoogleChrome `modern-web-guidance` scroll guidance as reference only (no new skill installed).
