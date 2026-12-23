import { ScrollTrigger } from './gsap'

let refreshFrame = 0

/** Coalesce layout-driven refreshes into one animation frame. */
export function scheduleRefresh(safe = false) {
  cancelAnimationFrame(refreshFrame)
  refreshFrame = requestAnimationFrame(() => {
    ScrollTrigger.refresh(safe)
  })
}
