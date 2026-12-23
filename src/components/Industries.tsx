import { useRef, useState } from 'react'
import type { FocusEvent } from 'react'
import { sectors } from '../data/site'
import { MOTION_OK, PIN_STAGE } from '../motion/queries'
import { scheduleRefresh } from '../motion/refresh'
import { useLenisInstance } from '../motion/SmoothScroll'
import { gsap, useGSAP } from '../motion/gsap'
import './Industries.css'

const COUNT = sectors.length
const NARROW_STACK = '(max-width: 580px)'

/**
 * Scrub timeline, 4 units long (one unit per station = 50svh of the 200svh travel):
 * - Station i sits centered at t = i (progress i / 4, so 0 / 25 / 50 / 75 / 100%
 *   land on stations 0..3 with station 4 at both 75% and 100%).
 * - Glide toward station i runs [i - 0.7, i - 0.3] (0.4 units, power2.inOut).
 *   Station 0 dwells [0, 0.3], 1 and 2 dwell [i - 0.3, i + 0.3], station 3 dwells
 *   [2.7, 4]: 70% of the track is dwell, 30% glide.
 * - The active station switches at each glide midpoint (t = 0.5, 1.5, 2.5), i.e.
 *   index = clamp(floor(progress * 4 + 0.5), 0, 3), so aria-current flips as the
 *   incoming station becomes the majority of the viewport.
 */
const GLIDE_TRAVEL = 0.7
const GLIDE_DURATION = 0.4

const PROOF_LINKS: Partial<Record<string, { label: string; href: string }>> = {
  BIZ: { label: 'See Beehive, a restaurant system', href: '#work' },
  EDU: { label: 'See the School ERP Suite', href: '#work' },
}

const pad = (value: number) => String(value).padStart(2, '0')

type PinRange = { start: number; end: number }

export function Industries() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const stripRef = useRef<HTMLDivElement>(null)
  const threadRef = useRef<HTMLSpanElement>(null)
  const fillRef = useRef<HTMLSpanElement>(null)
  const cursorRef = useRef<HTMLSpanElement>(null)
  const railTrackRef = useRef<HTMLDivElement>(null)
  const panelRefs = useRef<Array<HTMLElement | null>>([])
  const pinRangeRef = useRef<PinRange | null>(null)
  const lenisRef = useLenisInstance()

  const [pinned, setPinned] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  /** Outgoing station that still contains focus; held interactive until focusout. */
  const [focusHeld, setFocusHeld] = useState<number | null>(null)

  // Scene: pinned horizontal transect on desktop, scroll-drawn rail on narrow motion.
  useGSAP(
    () => {
      const section = sectionRef.current
      const track = trackRef.current
      const strip = stripRef.current
      if (!section || !track || !strip) return

      const mm = gsap.matchMedia()

      mm.add({ motion: MOTION_OK, pin: PIN_STAGE }, (context) => {
        const { motion, pin } = context.conditions as { motion: boolean; pin: boolean }
        if (!motion || !pin) return

        // Switch to the staged layout before the trigger measures the track.
        section.dataset.motion = 'on'
        setPinned(true)

        let lastIndex = 0

        const syncActive = (progress: number) => {
          const next = gsap.utils.clamp(0, COUNT - 1, Math.floor(progress * COUNT + 0.5))
          if (next === lastIndex) return
          // Scroll must never steal or drop focus: if focus sits in a station
          // that is about to become inactive, keep it interactive (non-inert,
          // not aria-hidden) and release it on focusout instead of marking an
          // ancestor of activeElement inert or calling blur(). Both state
          // updates batch into one render; checking every panel also covers
          // branch re-entry where the rendered active station differs.
          const focused = document.activeElement
          if (focused instanceof HTMLElement) {
            const owner = panelRefs.current.findIndex((panel) => panel?.contains(focused))
            if (owner >= 0 && owner !== next) setFocusHeld(owner)
          }
          lastIndex = next
          setActiveIndex(next)
        }

        const stationStep = () => {
          const first = panelRefs.current[0]
          const second = panelRefs.current[1]
          return first && second ? second.offsetLeft - first.offsetLeft : 0
        }

        const railTravel = () => {
          const rail = railTrackRef.current
          const cursor = cursorRef.current
          return rail && cursor ? Math.max(0, rail.clientWidth - cursor.offsetWidth) : 0
        }

        const timeline = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: track,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
            invalidateOnRefresh: true,
            onRefresh: (self) => {
              pinRangeRef.current = { start: self.start, end: self.end }
              syncActive(self.progress)
            },
            onUpdate: (self) => syncActive(self.progress),
          },
        })

        timeline.set(strip, { x: 0 }, 0)

        for (let index = 1; index < COUNT; index += 1) {
          timeline.fromTo(
            strip,
            { x: () => -(index - 1) * stationStep() },
            {
              x: () => -index * stationStep(),
              duration: GLIDE_DURATION,
              ease: 'power2.inOut',
              immediateRender: false,
            },
            index - GLIDE_TRAVEL,
          )
        }

        if (fillRef.current && cursorRef.current) {
          timeline
            .fromTo(fillRef.current, { scaleX: 0 }, { scaleX: 1, duration: COUNT }, 0)
            .fromTo(cursorRef.current, { x: 0 }, { x: railTravel, duration: COUNT }, 0)
        }

        // The track just grew from auto to 300svh; re-measure before the next paint.
        scheduleRefresh()

        return () => {
          pinRangeRef.current = null
          delete section.dataset.motion
          setPinned(false)
          setActiveIndex(0)
          scheduleRefresh()
        }
      })

      // Stacked mobile list: draw the left ink rail as the stations pass (no pin).
      mm.add({ motion: MOTION_OK, narrow: NARROW_STACK }, (context) => {
        const { motion, narrow } = context.conditions as { motion: boolean; narrow: boolean }
        if (!motion || !narrow) return
        const stripEl = stripRef.current
        const thread = threadRef.current
        if (!stripEl || !thread) return

        gsap.fromTo(
          thread,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: stripEl,
              start: 'top 72%',
              end: 'bottom 82%',
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          },
        )
      })

      return () => mm.revert()
    },
    { scope: sectionRef },
  )

  // One-shot settle for the incoming station's system rows (transform only, rows stay visible).
  const lastSettledRef = useRef(0)

  useGSAP(
    () => {
      if (!pinned) {
        lastSettledRef.current = 0
        return
      }
      if (activeIndex === lastSettledRef.current) return
      lastSettledRef.current = activeIndex

      const panel = panelRefs.current[activeIndex]
      const rows = panel?.querySelectorAll<HTMLElement>('.station__row')
      if (!rows || rows.length === 0) return

      gsap.fromTo(
        rows,
        { y: 12 },
        { y: 0, duration: 0.45, stagger: 0.055, ease: 'power2.out', overwrite: true },
      )
    },
    { scope: sectionRef, dependencies: [activeIndex, pinned], revertOnUpdate: true },
  )

  const jumpToStation = (index: number) => {
    const range = pinRangeRef.current
    if (!range) return
    // Progress i / 4 is the center of station i's dwell plateau.
    const target = range.start + (index / COUNT) * (range.end - range.start)
    const lenis = lenisRef?.current
    if (lenis) lenis.scrollTo(target, { duration: 0.9 })
    else window.scrollTo({ top: target, behavior: 'auto' })
  }

  const handlePanelBlur = (event: FocusEvent<HTMLElement>, index: number) => {
    const next = event.relatedTarget as Node | null
    if (next && event.currentTarget.contains(next)) return
    setFocusHeld((current) => (current === index ? null : current))
  }

  return (
    <section
      ref={sectionRef}
      className="industries"
      id="industries"
      aria-labelledby="industries-title"
    >
      <div className="industries__track" ref={trackRef}>
        <div className="industries__stage">
          <div className="industries__frame">
            <div className="industries__layout">
              <header className="industries__head">
                <h2 className="section-title industries__title" id="industries-title">
                  Who we build for.
                </h2>
                <p className="industries__intro">
                  Businesses, schools, NGOs, and government offices all run on the same basics:
                  records, requests, schedules, and reports.
                </p>
                <div className="industries__aside">
                  <a className="button button--ink industries__cta" href="#contact">
                    Discuss a project
                  </a>
                </div>
              </header>

              <div className="industries__viewport">
                <div className="industries__strip" ref={stripRef}>
                  {sectors.map((sector, index) => {
                    const isActive = index === activeIndex
                    const held = pinned && !isActive && focusHeld === index
                    const hidden = pinned && !isActive && !held
                    const proof = PROOF_LINKS[sector.code]

                    return (
                      <article
                        key={sector.code}
                        ref={(node) => {
                          panelRefs.current[index] = node
                        }}
                        className="station"
                        data-active={pinned && isActive ? 'true' : undefined}
                        aria-hidden={hidden ? 'true' : undefined}
                        inert={hidden || undefined}
                        onBlur={(event) => handlePanelBlur(event, index)}
                      >
                        <div className="station__band" aria-hidden="true">
                          <span className="station__stamp">ST. {pad(index + 1)}</span>
                          <span className="station__code">{sector.code}</span>
                        </div>

                        <h3 className="station__title">{sector.title}</h3>
                        <p className="station__description">{sector.description}</p>

                        <div className="station__systems">
                          <p className="station__label">Typical systems</p>
                          <ul className="station__list">
                            {sector.systems.map((system) => (
                              <li className="station__row" key={system}>
                                {system}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="station__proof">
                          {proof ? (
                            <a className="text-link station__link" href={proof.href}>
                              {proof.label}
                            </a>
                          ) : null}
                        </div>

                        <span className="station__ghost" aria-hidden="true">
                          {pad(index + 1)}
                        </span>
                      </article>
                    )
                  })}

                  <span className="industries__thread" ref={threadRef} aria-hidden="true" />
                </div>
              </div>
            </div>

            <div className="industries__rail" role="group" aria-label="Sectors">
              <div className="industries__rail-cue" aria-hidden="true">
                <span className="industries__count">
                  {activeIndex + 1} of {COUNT}
                </span>
                <span className="industries__hint">Scroll to see all four</span>
              </div>

              <div className="industries__rail-nav">
                <div className="industries__rail-buttons">
                  {sectors.map((sector, index) => (
                    <button
                      key={sector.code}
                      type="button"
                      className="industries__rail-button"
                      aria-current={index === activeIndex ? 'true' : undefined}
                      onClick={() => jumpToStation(index)}
                    >
                      {sector.shortLabel}
                    </button>
                  ))}
                </div>

                <div className="industries__rail-track" ref={railTrackRef} aria-hidden="true">
                  {sectors.map((sector, index) => (
                    <span
                      key={sector.code}
                      className="industries__rail-tick"
                      style={{ left: `${(index / COUNT) * 100}%` }}
                    />
                  ))}
                  <span className="industries__rail-base" />
                  <span className="industries__rail-fill" ref={fillRef} />
                  <span className="industries__rail-cursor" ref={cursorRef} />
                </div>
              </div>
            </div>

            <div className="industries__scale" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  )
}
