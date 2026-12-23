import {
  createContext,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
  type RefObject,
} from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap, ScrollTrigger, useGSAP } from './gsap'
import { DESKTOP_SCROLL, MOTION_OK } from './queries'

/** Sticky header height plus its hairline; mirrors `.section` scroll-margin-top. */
const HEADER_OFFSET = 81
const SCROLL_KEYS = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '])

const LenisContext = createContext<RefObject<Lenis | null> | null>(null)

/**
 * Access the shared Lenis instance (null when native scrolling is active:
 * touch, reduced motion, narrow viewports or browsers without the motion gate).
 * Use it to stop/start scrolling around overlays such as the mobile menu.
 */
export function useLenisInstance() {
  return useContext(LenisContext)
}

function resolveHashTarget(hash: string): HTMLElement | null {
  if (!hash.startsWith('#') || hash.length < 2) return null
  let id = hash.slice(1)
  try {
    id = decodeURIComponent(id)
  } catch {
    // Not valid percent-encoding: keep the raw fragment.
  }
  return document.getElementById(id)
}

/**
 * Land on an element with the sticky header cleared. The numeric target is
 * deliberate: Lenis subtracts the element's own scroll-margin-top when handed
 * an element, which would count the header offset twice on `.section` anchors.
 */
function scrollToHashTarget(target: HTMLElement, lenis: Lenis | null) {
  const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET)
  if (lenis) lenis.scrollTo(top, { immediate: true })
  else window.scrollTo({ top, behavior: 'auto' })
}

/**
 * Owns desktop smooth scrolling and ScrollTrigger's refresh lifecycle.
 *
 * - One frame driver: GSAP's ticker advances Lenis; Lenis notifies ScrollTrigger.
 * - Lenis only exists for fine-pointer desktop with motion allowed. Touch,
 *   reduced motion and narrow screens keep native scrolling.
 * - All instances, ticker callbacks and observers are cleaned up on unmount
 *   and whenever a media query changes (gsap.matchMedia reverts the branch).
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add({ motion: MOTION_OK, desktop: DESKTOP_SCROLL }, (context) => {
      const { motion, desktop } = context.conditions as { motion: boolean; desktop: boolean }
      if (!motion || !desktop) return

      const lenis = new Lenis({
        autoRaf: false,
        lerp: 0.1,
        wheelMultiplier: 1,
        smoothWheel: true,
        smoothKeyboard: false,
        syncTouch: false,
        anchors: true,
        respectReducedMotion: true,
      })

      lenisRef.current = lenis
      lenis.on('scroll', ScrollTrigger.update)

      const tick = (time: number) => {
        lenis.raf(time * 1000)
      }
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)

      return () => {
        gsap.ticker.remove(tick)
        gsap.ticker.lagSmoothing(500, 33)
        lenis.off('scroll', ScrollTrigger.update)
        lenis.destroy()
        if (lenisRef.current === lenis) lenisRef.current = null
      }
    })

    return () => mm.revert()
  }, [])

  // Keep trigger measurements accurate after web fonts, window load and real
  // layout height changes (Services tab switches, responsive resizes, etc.).
  useGSAP(() => {
    let refreshFrame = 0
    const refresh = () => {
      cancelAnimationFrame(refreshFrame)
      refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh())
    }

    document.fonts?.ready.then(refresh).catch(() => undefined)
    window.addEventListener('load', refresh)

    const main = document.querySelector('main')
    let lastHeight = document.documentElement.scrollHeight
    const resizeObserver = new ResizeObserver(() => {
      const nextHeight = document.documentElement.scrollHeight
      if (nextHeight === lastHeight) return
      lastHeight = nextHeight
      refresh()
    })
    if (main) resizeObserver.observe(main)

    return () => {
      cancelAnimationFrame(refreshFrame)
      window.removeEventListener('load', refresh)
      resizeObserver.disconnect()
    }
  }, [])

  // Cold-load deep links: the browser resolves the fragment before React has
  // mounted the sections, so `/#work`, `/#contact` and friends would stay at
  // scroll 0. Jump after the first layout, re-land once web fonts settle, and
  // abort as soon as the visitor wheels, touches, presses a scroll key or
  // clicks a link so a late jump never fights them. Scroll events are ignored
  // on purpose: web-font swap / scroll anchoring can nudge scrollY before the
  // post-font landing runs. StrictMode-safe: cleanup cancels scheduled work.
  useEffect(() => {
    const hash = window.location.hash
    if (!resolveHashTarget(hash)) return

    let stopped = false
    let firstFrame = 0
    let fontsFrame = 0
    let settleTimer = 0

    function stop() {
      if (stopped) return
      stopped = true
      cancelAnimationFrame(firstFrame)
      cancelAnimationFrame(fontsFrame)
      window.clearTimeout(settleTimer)
      window.removeEventListener('wheel', stop)
      window.removeEventListener('touchstart', stop)
      window.removeEventListener('pointerdown', stop, true)
      window.removeEventListener('keydown', onKeyDown, true)
      window.removeEventListener('click', onClick, true)
      window.removeEventListener('hashchange', stop)
      window.removeEventListener('popstate', stop)
    }

    function onKeyDown(event: KeyboardEvent) {
      if (!event.altKey && !event.ctrlKey && !event.metaKey && SCROLL_KEYS.has(event.key)) stop()
    }

    function onClick(event: MouseEvent) {
      const origin = event.target instanceof Element ? event.target : null
      if (origin?.closest('a[href^="#"]')) stop()
    }

    function jump() {
      if (stopped || window.location.hash !== hash) return
      const target = resolveHashTarget(hash)
      if (!target) return
      scrollToHashTarget(target, lenisRef.current)
    }

    window.addEventListener('wheel', stop, { passive: true })
    window.addEventListener('touchstart', stop, { passive: true })
    window.addEventListener('pointerdown', stop, true)
    window.addEventListener('keydown', onKeyDown, true)
    window.addEventListener('click', onClick, true)
    window.addEventListener('hashchange', stop)
    window.addEventListener('popstate', stop)

    firstFrame = requestAnimationFrame(() => {
      jump()
      const settle = () => {
        if (stopped) return
        // `fonts.ready` can resolve one frame before the fallback→web-font
        // reflow lands, so land across the next frame and once more after the
        // layout has painted (user input above still aborts everything).
        fontsFrame = requestAnimationFrame(() => {
          jump()
          settleTimer = window.setTimeout(() => {
            if (stopped) return
            jump()
            stop()
          }, 140)
        })
      }
      const fonts = document.fonts?.ready
      if (!fonts) settle()
      else fonts.then(settle).catch(() => undefined)
    })

    return stop
  }, [])

  // In-page anchor clicks: scrolling stays with Lenis / the browser, but focus
  // moves to the destination immediately. Proof links, menu links and CTAs can
  // live in panels or dialogs that go inert or unmount as the scroll starts;
  // without this, focus would fall back to <body>.
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      if (!(event.target instanceof Element)) return

      const anchor = event.target.closest<HTMLAnchorElement>('a[href^="#"]')
      if (!anchor) return
      if (anchor.hasAttribute('download')) return
      const targetAttr = anchor.getAttribute('target')
      if (targetAttr && targetAttr !== '_self') return

      const target = resolveHashTarget(anchor.getAttribute('href') ?? '')
      if (!target) return

      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
      target.focus({ preventScroll: true })
    }

    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [])

  return <LenisContext.Provider value={lenisRef}>{children}</LenisContext.Provider>
}
