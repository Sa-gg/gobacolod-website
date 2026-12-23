/**
 * Media queries shared by the motion layer. They intentionally match the
 * CSS gates used by the scene stylesheets.
 */

/** Reduced-motion preference: motion branches only ever run under this. */
export const MOTION_OK = '(prefers-reduced-motion: no-preference)'

/** Desktop smooth scroll: native touch/keyboard behaviour stays untouched. */
export const DESKTOP_SCROLL = '(min-width: 1025px) and (hover: hover) and (pointer: fine)'

/**
 * Pinned scenes only activate on wide, tall desktop viewports with a fine
 * pointer. Below this, every scene renders its complete static layout.
 */
export const PIN_STAGE =
  '(min-width: 1100px) and (min-height: 720px) and (hover: hover) and (pointer: fine)'

/** Narrower, layout-only breakpoint used by some scene variants. */
export const WIDE_STAGE = '(min-width: 1180px) and (hover: hover) and (pointer: fine)'
