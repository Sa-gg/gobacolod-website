# GoBacolod — Parallax & Scroll Motion Plan

**Working title:** _The Blueprint Breathes_  
**Status:** Proposal — not implemented yet  
**Skill basis:** `.opencode/skills/parallax-scroll/` (installed from `Intense-Visions/harness-engineering`) + `frontend-design` + `DESIGN.md`

## 1. Why add motion at all?

The page already has a strong static identity: warm paper, navy ink, brand orange, sage, an editorial grid, and a hero built around a system blueprint. What it lacks is **spatial depth between sections**. Right now every scroll feels the same: content travels upward at exactly 1.0× scroll speed.

The goal is not to make the site “animated.” The goal is to make it feel **constructed, layered, and quietly alive** — like a physical blueprint set with plates, index tabs, and annotations resting at different depths.

### Motion thesis

> **Native scrolling, quiet depth.** The reader always controls the pace. Decorative layers drift by a few pixels relative to each other, project plates behave like mounted prints, and the real five-step process draws itself as you reach it. Content never moves, fades in late, or waits for scroll.

### Non-negotiables

- **No scroll hijacking.** No Lenis, no GSAP, no scroll snapping on the document, no custom wheel handling, no JS scroll listeners.
- **No moving copy.** Headlines, paragraphs, navigation, tabs, form fields, buttons, and captions stay anchored to normal scroll. Only decorative layers and visual plates move.
- **CSS-only progressive enhancement.** Use native `animation-timeline: view()` / named timelines inside `@supports (animation-timeline: view())`. Browsers without support — and every reduced-motion/touch context — see the complete static layout.
- **No silent content.** Nothing starts at `opacity: 0` waiting to be scrolled into view. The page is complete before any motion runs.
- **Animate `transform` and `opacity` only.** No layout properties, filters, `background-attachment: fixed`, or box-shadow animation.
- **No new runtime dependencies.** No animation library, no extra fonts, no images generated just for motion.
- **Motion is disabled on touch/coarse pointers and at ≤ 900px**, and whenever `prefers-reduced-motion: reduce` is set. On those devices the static composition is the final design.
- **Contact and footer stay calm.** The final call to action should not compete with moving layers.

## 2. Effect catalogue

Each effect below is listed with its layer, movement, scroll range, and reason to exist. Distances are deliberately small: the hero spans roughly 760–800px of scroll, so a 20–30px relative drift is visible as depth without becoming a ride.

| # | Where | Layer(s) | Movement | Scroll range | Why it belongs |
|---|---|---|---|---|---|
| 1 | **Hero blueprint** (signature moment) | Ink system-map panel (far), sage coordinates plate (mid), paper logo tile (near) | Panel `+22px`, coordinates `+6px`, logo tile `−18px` on exit | Exit of `.hero__visual`: `exit 0% → exit 100%` | The three plates already overlap physically. Letting them separate slightly as the hero leaves turns the composition into a set of floating layers without touching the headline or buttons. |
| 2 | **Transition: Services → Industries** | Full-bleed “field note” ribbon between sections | Track shifts horizontally from `0` to `−8%` of its own width | Ribbon’s `cover 0% → cover 100%` view range | Breaks the endless vertical rhythm with a slow horizontal counter-movement. Content is a decorative, repeated engineering-style index: `LOCAL ROOTS / DIGITAL REACH / SCHOOL SYSTEMS / BUSINESS SYSTEMS / WEB PLATFORMS / AUTOMATION / BACOLOD, PHILIPPINES`. |
| 3 | **Selected work plates** | Project mat + image inside Beehive and School ERP plates | Mat drifts `+16px → −16px`; image is scaled `1.05` and counter-drifts `−10px → +10px` inside clipped mat | Each plate’s `cover 10% → cover 90%` view range | Makes the real screenshots feel mounted on plates at a different depth from their text columns. The counter-drift gives a tactile print-within-a-frame effect. Captions and text stay fixed. |
| 4 | **Approach process rail** | Orange progress stroke over the faint base rail | `scaleX(0 → 1)`, origin left, desktop only | `.process-rail` `cover 15% → cover 75%` | This is the one section where sequence is literal. Drawing the rail as the reader scrolls reinforces “a clear way from problem to working software.” Step numbers/titles remain static; `03` stays the accent. |
| 5 | **About brand poster** | Logo mark inside the sage blueprint panel | Logo mark drifts `+10px → −10px`; coordinates and caption fixed | `.about__poster` `cover 0% → cover 100%` | Gives the brand panel a subtle pulse of depth and echoes the hero tile without repeating the same trick at the same scale. |

### Explicitly not doing

- No reveal-on-scroll for every heading or card; the hero entrance remains the only orchestrated load moment.
- No pinned full-page scenes, no sticky project stacking, no horizontal scroll sections, no scroll-scrubbed video.
- No large zooms, rotation, blur, parallax on background images, or `background-attachment: fixed`.
- No change to the Services tab interaction, mobile menu, form behavior, or anchor navigation.
- No pointer parallax in Tier 1 or Tier 2.

## 3. Tier options

### Tier 1 — Quiet Depth
Effects **1 + 3 + 4**.
Hero blueprint layers, work plates, process rail fill. The most restrained option; adds depth to the three strongest moments and leaves everything else still.

### Tier 2 — Editorial Plus _(recommended)_
Effects **1 + 2 + 3 + 4 + 5**.
Adds the horizontal field-note ribbon at the Services → Industries transition and the drifting logo mark in the About poster. Every major scroll zone now has a different kind of quiet motion — depth (hero), horizontal drift (transition), framed plates (work), progressive draw (process), and brand mark drift (about) — while Contact/Footer stay still.

### Tier 3 — Studio Showcase
Tier 2 **+ pointer-reactive hero depth**: on fine-pointer desktops only, the hero plates shift up to `±4px` toward the pointer (one `pointermove` listener batched with `requestAnimationFrame`, disabled for touch and reduced motion, cleaned up on unmount). Adds a small JS hook and one extra composited transform per layer. Only worth doing if Tier 2 still feels too still in real use.

## 4. Technical design

### New tokens (only when implementation starts)

```css
:root {
  --parallax-hero-far: 22px;      /* panel lags */
  --parallax-hero-mid: 6px;       /* coordinates plate */
  --parallax-hero-near: -18px;    /* logo tile leads */
  --parallax-plate: 16px;         /* project mat drift, each direction */
  --parallax-plate-image: 10px;   /* counter-drift inside the mat */
  --parallax-poster: 10px;        /* About logo mark */
  --parallax-ribbon-shift: -8%;   /* horizontal field-note track */
  --parallax-plate-zoom: 1.05;    /* clipping headroom for the inner image */
}
```

No duration/easing tokens apply to scrubbed timelines — scroll position is the time source.

### CSS architecture

- A single `src/styles/parallax.css` imported after component styles, so motion rules stay easy to remove or audit.
- Wrap every rule in:

```css
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine) and (min-width: 901px) {
    /* scroll-driven rules */
  }
}
```

- Hero layers use a named view timeline declared on `.hero__visual` so the panel, tile, and coordinates all scrub against the same exit range:

```css
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine) and (min-width: 901px) {
    .hero__visual { view-timeline: --hero-exit block; }

    .blueprint__panel,
    .blueprint__coords,
    .blueprint__tile {
      animation: linear both;
      animation-timeline: --hero-exit;
      animation-range: exit 0% exit 100%;
    }

    .blueprint__panel { animation-name: parallax-hero-far; }
    .blueprint__coords { animation-name: parallax-hero-mid; }
    .blueprint__tile { animation-name: parallax-hero-near; }
  }
}

@keyframes parallax-hero-far { to { transform: translateY(var(--parallax-hero-far)); } }
@keyframes parallax-hero-mid { to { transform: translateY(var(--parallax-hero-mid)); } }
@keyframes parallax-hero-near { to { transform: translateY(var(--parallax-hero-near)); } }
```

- The hero load animation currently fades the blueprint groups in via opacity only; the new transforms target the same elements after load and do not conflict with the entrance. If any transform is added to the load animation, move the scroll transform to an inner wrapper.
- **Work plates:** wrap the mat as `.project-visual__mat` with a view timeline; the mat gets `parallax-plate-mat` and the `img` gets `parallax-plate-img` using the same timeline. Ensure `overflow: hidden` on the mat and `scale: var(--parallax-plate-zoom)` as the image's base transform; keyframes move between `+var(--parallax-plate-image)` and `−var(--parallax-plate-image)`.
- **Process rail:** add `<span className="process-rail__progress" aria-hidden="true" />` directly after the heading inside `.process-rail`, before the steps. Position it over the existing 1px rail; color `var(--accent)`; `transform-origin: left center`; animate `scaleX(0) → scaleX(1)`. Hidden below 861px.
- **Field-note ribbon:** new presentational component `FieldNoteRibbon` placed between `</Services>` and `<Industries>` in `App.tsx`; duplicate the phrase list at least twice; `aria-hidden="true"`; `overflow: hidden`; track `white-space: nowrap; width: max-content`; animate `translateX(0) → translateX(var(--parallax-ribbon-shift))`. Use a solid paper band with top/bottom hairlines and small brand-orange square separators. Under reduced motion/touch the ribbon is static and clipped cleanly.
- **About mark:** `.about__poster` declares a view timeline; `.about__poster-mark` animates `translateY(+10px → −10px)` across its cover range. Coordinates and caption do not move.
- **Reduced motion / fallback:** no `opacity: 0` states are introduced, so the fallback is already the final visual. A final `@media (prefers-reduced-motion: reduce)` block is not strictly required for static keyframes, but computed styles must be verified to report `animation-name: none`.
- **No JS scroll code** for Tiers 1–2. Tier 3's pointer hook lives in `src/hooks/usePointerParallax.ts` and only runs when all media conditions match.

### Layer and paint budget

| Moment | Max active composited layers | Notes |
|---|---|---|
| Hero exit | 3 | Panel, coordinates plate, logo tile. Wires/grid stay inside the panel. |
| Field-note ribbon | 1 | Transform track only. |
| Work in view | 2–4 | Mat + image for each visible plate; only one plate typically in view at a time. |
| Approach rail | 1 | scaleX transform on a 1–2px bar. |
| About poster | 1 | Logo mark only. |

No `will-change` declarations are added up front. No element animates paint-triggering properties.

## 5. Implementation sequence (when approved)

1. Add parallax tokens to `src/styles/tokens.css` and `DESIGN.md`.
2. Add presentational hooks only: `process-rail__progress` span; `FieldNoteRibbon` component between Services and Industries.
3. Create `src/styles/parallax.css`; import it last in `src/main.tsx`.
4. Implement Tier 1 (hero, work plates, rail fill). Verify before adding anything else.
5. Add Tier 2 (ribbon, About mark). Only if Tier 2 is approved.
6. Consider Tier 3 separately after a real-device review.
7. Update `docs/PARALLAX_PLAN.md` status, `README.md`, and `DESIGN.md` motion notes.

## 6. Verification checklist

- **Static fallback:** with `animation-timeline` unsupported (simulate by disabling the rules) and with `prefers-reduced-motion: reduce`, the layout matches the resting design exactly; no content is missing or shifted.
- **Touch/mobile:** at 390, 360, 768, and 1024 (coarse pointer), no scroll-linked animation is active; computed `animation-name` is `none`.
- **Desktop (fine pointer, motion allowed):** verify at 1440 with slow scroll, fast flick, reverse scroll, and anchor jumps. The hero copy/buttons, project copy/links, process text, and About copy remain anchored and readable at every scroll position.
- **No edge exposure:** inspect project images at the start/end of their view ranges; the 1.05 scale and ±10px counter-drift must never reveal white or clipped borders inside the mat.
- **No layout shift:** page `scrollHeight` is unchanged between static and motion modes; `scrollWidth === clientWidth` at 1440, 1100, 1024, 768, 390, 360.
- **Keyboard and screen readers:** reading order, tab order, and accessible names are unchanged; scroll-linked layers are decorative or already labeled; the ribbon is `aria-hidden`.
- **Performance:** DevTools Performance recording during a full-page scroll shows no long tasks from animation code, no layout/paint storms; only transform/opacity animations are listed. Check on a mid-range laptop or throttled CPU.
- **Browsers:** Chromium (primary check), Safari (scroll-driven support), Firefox (graceful static fallback unless supported). No browser shows broken positions or missing content.
- **Taste check:** watch one full scroll without analyzing pixels. If an effect pulls attention away from the content, reduce the distance or remove that effect.

## 7. Open decisions

1. **Tier:** Tier 1 (Quiet Depth), Tier 2 (Editorial Plus, recommended), or Tier 3 (Studio Showcase)?
2. **Ribbon copy:** confirm or edit the proposed phrases before adding the field-note ribbon (Tier 2): `LOCAL ROOTS / DIGITAL REACH / SCHOOL SYSTEMS / BUSINESS SYSTEMS / WEB PLATFORMS / AUTOMATION / BACOLOD, PHILIPPINES`.
3. **Ribbon placement:** between Services and Industries (recommended; creates a visual pause before the sage band) or inside the top of the Industries section.
