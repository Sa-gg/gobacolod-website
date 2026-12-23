import { useRef } from 'react'
import { site } from '../data/site'
import { gsap, useGSAP } from '../motion/gsap'
import { MOTION_OK, PIN_STAGE } from '../motion/queries'
import { ArrowUpRight } from './Icons'
import { NegrosHeroMap } from './NegrosHeroMap'
import './Hero.css'

/** Fraction of the pinned timeline at which the camera move begins (15% hold). */
const CAMERA_AT = 0.3
/** 1.25 timeline units ≈ 62% of the 100svh pin: scale 1 → 1.5 pivoting on Bacolod. */
const CAMERA_DURATION = 1.25
/**
 * The datum rings + core live inside <g transform="translate(254.54 131.09)">,
 * so their own (0, 0) is the Bacolod pin centre. GSAP's svgOrigin is read in the
 * target's local user space, hence "0 0" pivots exactly on the pin.
 */
const PIN_ORIGIN = '0 0'

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const hero = heroRef.current
      if (!hero) return

      const mm = gsap.matchMedia()

      // 1 · Load choreography — every viewport with motion allowed, no ScrollTrigger.
      //    Base CSS already renders the complete design; these start states only
      //    exist inside the motion branch and are reverted with the context.
      mm.add(MOTION_OK, () => {
        // Deep link / restored scroll: the hero is already off-screen, skip the intro.
        if (window.scrollY > 4) return

        const intro = gsap.timeline({ defaults: { ease: 'expo.out' } })

        intro
          // Copy: masked H1 lines rise, meta → lede → actions settle.
          .fromTo(
            '.hero__line > span',
            { yPercent: 118 },
            { yPercent: 0, duration: 0.8, stagger: 0.08 },
            0.05,
          )
          .fromTo(
            '.hero__meta',
            { y: 12, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5 },
            0.08,
          )
          .fromTo(
            '.hero__lede',
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.55 },
            0.24,
          )
          .fromTo(
            '.hero__actions',
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.55 },
            0.36,
          )
          .fromTo(
            '.hero__hint',
            { y: 6, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.4 },
            0.55,
          )
          // Sheet: frame + crop ticks, grid, graticule, bathymetry, islands.
          .fromTo(
            '.negromap__sheet, .negromap__crops',
            { opacity: 0 },
            { opacity: 1, duration: 0.4, ease: 'power2.out' },
            0.1,
          )
          .fromTo(
            '.negromap__grid',
            { opacity: 0 },
            { opacity: 1, duration: 0.5, ease: 'power2.out' },
            0.26,
          )
          .fromTo(
            '.negromap__graticule',
            { opacity: 0 },
            { opacity: 1, duration: 0.5, ease: 'power2.out' },
            0.32,
          )
          .fromTo(
            '.negromap__bathy',
            { opacity: 0 },
            { opacity: 1, duration: 0.55, ease: 'power2.out' },
            0.3,
          )
          .fromTo(
            '.negromap__context',
            { opacity: 0 },
            { opacity: 1, duration: 0.45, ease: 'power2.out' },
            0.42,
          )
          // Negros: fill settles while the coast draws itself with DrawSVG.
          .fromTo(
            '.negromap__land',
            { opacity: 0 },
            { opacity: 1, duration: 0.35, ease: 'power2.out' },
            0.5,
          )
          .fromTo(
            '.negromap__coast-draw',
            { drawSVG: '0%' },
            { drawSVG: '100%', duration: 0.8, ease: 'power2.inOut' },
            0.48,
          )
          // Engraving: contours 500 → 2000, then the provincial boundary.
          .fromTo(
            '.negromap__contour',
            { opacity: 0 },
            { opacity: 1, duration: 0.42, stagger: 0.07, ease: 'power2.out' },
            0.78,
          )
          .fromTo(
            '.negromap__admin',
            { opacity: 0 },
            { opacity: 1, duration: 0.35, ease: 'power2.out' },
            1.0,
          )
          .fromTo(
            '.negromap__grat-label',
            { opacity: 0 },
            { opacity: 1, duration: 0.35, stagger: 0.03, ease: 'power2.out' },
            0.5,
          )
          // Labels, paper tile, then the Bacolod datum pin + callout (finish ≈ 1.48s).
          .fromTo(
            '.negromap__label, .negromap__label-island, .negromap__label-sub',
            { opacity: 0 },
            { opacity: 1, duration: 0.3, stagger: 0.02, ease: 'power2.out' },
            0.94,
          )
          .fromTo(
            '.negromap__tile',
            { opacity: 0, y: -6 },
            { opacity: 1, y: 0, duration: 0.45 },
            0.92,
          )
          .fromTo(
            '.negromap__leader',
            { drawSVG: '0%' },
            { drawSVG: '100%', duration: 0.38, ease: 'power2.out' },
            1.02,
          )
          .fromTo(
            '.negromap__datum-rings',
            { opacity: 0, scale: 0.62, svgOrigin: PIN_ORIGIN },
            { opacity: 1, scale: 1, duration: 0.48, svgOrigin: PIN_ORIGIN },
            1.0,
          )
          .fromTo(
            '.negromap__datum-core',
            { opacity: 0, scale: 0.3, svgOrigin: PIN_ORIGIN },
            { opacity: 1, scale: 1, duration: 0.42, svgOrigin: PIN_ORIGIN },
            1.06,
          )
          .fromTo(
            '.negromap__callout',
            { opacity: 0, y: 8 },
            { opacity: 1, y: 0, duration: 0.4 },
            1.05,
          )
      })

      // 2 · Pinned scroll scene — only when motion is allowed AND the stage fits
      //     PIN_STAGE (≥1100px wide, ≥720px tall, fine pointer). data-motion is
      //     set only inside this branch, before the trigger is measured.
      mm.add({ motion: MOTION_OK, pin: PIN_STAGE }, (context) => {
        const { motion, pin } = context.conditions as { motion: boolean; pin: boolean }
        if (!motion || !pin) return

        hero.dataset.motion = 'on'

        const copyItems = gsap.utils.toArray<HTMLElement>('.hero__copy-item', hero)
        const tagline = hero.querySelector<HTMLElement>('.hero__tagline')
        const taglineLines = gsap.utils.toArray<HTMLElement>('.hero__tagline-line > span', hero)
        let copyHeld = false
        let guardActive = true
        let focusSyncQueued = false

        const focusInCopy = () => {
          const active = document.activeElement
          return (
            active instanceof HTMLElement &&
            hero.contains(active) &&
            active.closest('.hero__copy-item') !== null
          )
        }

        // Focus guard: while focus sits on a hero CTA (or anything in the copy
        // region), keep the copy visible and hold the tagline back so the
        // scrubbed exit never leaves the focused control at visibility:hidden /
        // opacity:0.
        const holdCopy = () => {
          copyHeld = true
          gsap.set(copyItems, { y: 0, autoAlpha: 1 })
          if (tagline) gsap.set(tagline, { autoAlpha: 0 })
          if (taglineLines.length) gsap.set(taglineLines, { yPercent: 115 })
        }

        const scene = gsap.timeline({
          defaults: { ease: 'none' },
          onUpdate: () => {
            if (focusInCopy()) holdCopy()
          },
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
            onRefresh: () => {
              if (focusInCopy()) holdCopy()
            },
          },
        })

        scene
          // Scroll hint leaves as soon as the scene starts moving.
          .fromTo(
            '.hero__hint',
            { y: 0, autoAlpha: 1 },
            { y: -10, autoAlpha: 0, duration: 0.22, ease: 'power2.in', immediateRender: false },
            0.06,
          )
          // 0 → 0.3 (15%): hold. Then the camera zooms 1 → 1.5 around Bacolod
          // (origin 48.95% / 25.02%) while translating the pin to 30.35% / 36.85%
          // so the pin + callout sit clear of the right edge at 1.5×.
          .fromTo(
            '.negromap__map',
            { scale: 1, xPercent: 0, yPercent: 0 },
            {
              scale: 1.5,
              xPercent: -18.6,
              yPercent: 11.83,
              duration: CAMERA_DURATION,
              ease: 'power2.inOut',
            },
            CAMERA_AT,
          )
          // Copy stays readable until ~67% of the pin, then lifts out.
          .fromTo(
            '.hero__copy-item',
            { y: 0, autoAlpha: 1 },
            {
              y: -28,
              autoAlpha: 0,
              duration: 0.3,
              ease: 'power2.in',
              stagger: 0.035,
              immediateRender: false,
            },
            1.34,
          )
          // Tagline wipes / rises in on the left as the camera settles on Bacolod.
          .fromTo(
            '.hero__tagline',
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.12, ease: 'power1.out' },
            1.5,
          )
          .fromTo(
            '.hero__tagline-line > span',
            { yPercent: 115 },
            { yPercent: 0, duration: 0.34, ease: 'expo.out', stagger: 0.06 },
            1.52,
          )
          // Closing rest plateau (95% → 100%) before the sticky stage releases.
          .to({}, { duration: 0.1 }, 1.9)

        // Once focus leaves the copy region, re-apply the timeline's own values
        // at the current scroll progress (no React state, no extra tweens).
        const releaseCopy = () => {
          if (!copyHeld) return
          copyHeld = false
          scene.render(scene.time(), true, true)
        }

        const syncCopyGuard = () => {
          focusSyncQueued = false
          if (!guardActive) return
          if (focusInCopy()) holdCopy()
          else releaseCopy()
        }

        // Defer to a microtask so focus moving between the two CTAs never
        // flickers, and so document.activeElement reflects the new target.
        const handleFocusChange = () => {
          if (focusSyncQueued) return
          focusSyncQueued = true
          queueMicrotask(syncCopyGuard)
        }

        hero.addEventListener('focusin', handleFocusChange)
        hero.addEventListener('focusout', handleFocusChange)

        return () => {
          guardActive = false
          hero.removeEventListener('focusin', handleFocusChange)
          hero.removeEventListener('focusout', handleFocusChange)
          hero.removeAttribute('data-motion')
          gsap.set([...copyItems, ...(tagline ? [tagline] : []), ...taglineLines], {
            clearProps: 'opacity,visibility,transform',
          })
        }
      })

      return () => mm.revert()
    },
    { scope: heroRef },
  )

  return (
    <section className="hero" id="home" ref={heroRef} aria-labelledby="hero-title">
      <div className="hero__stage">
        <div className="container hero__grid">
          <div className="hero__content">
            <p className="hero__meta hero__copy-item">
              <span className="hero__meta-place">Bacolod, Philippines</span>
            </p>

            <h1 className="hero__title hero__copy-item" id="hero-title">
              <span className="hero__line">
                <span>Technology</span>
              </span>
              <span className="hero__line hero__line--indent-one">
                <span>built around</span>
              </span>
              <span className="hero__line">
                <span>the way</span>
              </span>
              <span className="hero__line hero__line--indent-two">
                <span>you work.</span>
              </span>
            </h1>

            <p className="lead hero__lede hero__copy-item">{site.description}</p>

            <div className="hero__actions hero__copy-item">
              <a className="button button--primary" href="#contact">
                Discuss a project
                <ArrowUpRight />
              </a>
              <a className="button button--outline" href="#services">
                Explore our services
              </a>
            </div>

            <p className="hero__hint">Scroll to see what we build</p>
          </div>

          <div className="hero__visual">
            <NegrosHeroMap />

            <p className="hero__tagline">
              <span className="hero__tagline-line">
                <span>Local roots.</span>
              </span>
              <span className="hero__tagline-line">
                <span>Digital reach.</span>
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
