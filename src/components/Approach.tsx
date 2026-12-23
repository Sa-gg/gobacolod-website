import { useRef, useState } from 'react'
import { processSteps } from '../data/site'
import { gsap, useGSAP } from '../motion/gsap'
import { MOTION_OK, PIN_STAGE } from '../motion/queries'
import { useLenisInstance } from '../motion/SmoothScroll'
import './Approach.css'

/**
 * "Traverse" scene. One scrubbed timeline of five equal units (one per step).
 * Sheet swaps are centred on the unit boundaries (i - 0.15 -> i + 0.15) and
 * eased, so each step dwells for ~70% of its unit and transitions for ~30%.
 * A step becomes current the moment its incoming sheet has fully arrived
 * (t = i + SWAP_HALF); marker clicks land mid-dwell.
 */
const SWAP_DURATION = 0.3
const SWAP_HALF = SWAP_DURATION / 2
const EPS = 1e-6
const GHOST_ROLL = 68
const STEP_COUNT = processSteps.length

type PinRange = { start: number; end: number }

const SHEET_REST = { autoAlpha: 1, yPercent: 0, clipPath: 'inset(0% 0% 0% 0%)' }
const SHEET_BELOW = { autoAlpha: 0, yPercent: 30, clipPath: 'inset(100% 0% 0% 0%)' }
const SHEET_ABOVE = { autoAlpha: 0, yPercent: -30, clipPath: 'inset(0% 0% 100% 0%)' }

export function Approach() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const railScaleRef = useRef<HTMLDivElement>(null)
  const fillRef = useRef<HTMLSpanElement>(null)
  const cursorRef = useRef<HTMLSpanElement>(null)
  const pinRangeRef = useRef<PinRange | null>(null)
  const lenisRef = useLenisInstance()

  const [live, setLive] = useState(false)
  const [activeStep, setActiveStep] = useState(0)

  useGSAP(
    () => {
      const section = sectionRef.current
      const track = trackRef.current
      const railScale = railScaleRef.current
      const fill = fillRef.current
      const cursor = cursorRef.current
      if (!section || !track || !railScale || !fill || !cursor) return

      const mm = gsap.matchMedia()

      mm.add(
        { motion: MOTION_OK, pin: PIN_STAGE, vertical: '(max-width: 860px)' },
        (context) => {
          const { motion, pin, vertical } = context.conditions as {
            motion: boolean
            pin: boolean
            vertical: boolean
          }
          if (!motion) return

          if (pin) {
            const sheets = Array.from(
              section.querySelectorAll<HTMLElement>('.approach__sheet'),
            )
            const ghosts = Array.from(
              section.querySelectorAll<HTMLElement>('.approach__ghost'),
            )
            const count = sheets.length
            if (count < 2 || ghosts.length !== count) return

            // Native teardown for every inline style the scene writes. GSAP's
            // context revert renders scrubbed start states back onto the sheets,
            // so the branch cleanup must strip them explicitly or a live switch
            // to reduced motion leaves hidden/clipped sheets in the static layout.
            const clearInline = () => {
              sheets.forEach((sheet) => sheet.removeAttribute('style'))
              ghosts.forEach((ghost) => ghost.removeAttribute('style'))
              fill.removeAttribute('style')
              cursor.removeAttribute('style')
            }

            // Re-entry (including motion -> reduce -> motion) starts from identity.
            clearInline()

            // GSAP reverts the branch context after this cleanup runs and renders
            // scrubbed start states back onto the sheets, so strip the inline styles
            // once more after the revert has finished (next microtask). Otherwise a
            // live switch to reduced motion leaves sheets 2-5 hidden/clipped.
            const clearAfterRevert = () => {
              queueMicrotask(clearInline)
            }

            // Pinned CSS (tall track, sticky stage) keys off this attribute, so
            // it must be set before ScrollTrigger measures anything.
            section.dataset.motion = 'on'
            setLive(true)

            const sync = (progress: number) => {
              // t = progress * count; step i is current from the moment its incoming
              // sheet has fully arrived (t = i + SWAP_HALF): 0..0.85 dwell, 0.85..1.15
              // swap, 1.15..1.85 dwell, ... The epsilon absorbs float error at the
              // exact boundary (t = 1.15 must resolve to step 1, not 0).
              const next = gsap.utils.clamp(
                0,
                count - 1,
                Math.floor(progress * count - SWAP_HALF + EPS),
              )
              setActiveStep((prev) => (prev === next ? prev : next))
            }

            gsap.set(sheets[0], { ...SHEET_REST })
            gsap.set(sheets.slice(1), { ...SHEET_BELOW })
            gsap.set(ghosts.slice(1), { yPercent: GHOST_ROLL })
            gsap.set(fill, { scaleX: 0 })
            gsap.set(cursor, { x: 0 })

            const tl = gsap.timeline({
              defaults: { ease: 'none' },
              scrollTrigger: {
                trigger: track,
                start: 'top top',
                end: 'bottom bottom',
                scrub: true,
                invalidateOnRefresh: true,
                onUpdate: (self) => sync(self.progress),
                onRefresh: (self) => {
                  pinRangeRef.current = { start: self.start, end: self.end }
                  sync(self.progress)
                },
              },
            })

            // Continuous rail progress + plotter cursor, linear over all five units.
            tl.fromTo(
              fill,
              { scaleX: 0 },
              { scaleX: 1, duration: count, ease: 'none', immediateRender: false },
              0,
            )
            tl.fromTo(
              cursor,
              { x: 0 },
              {
                x: () => railScale.offsetWidth,
                duration: count,
                ease: 'none',
                immediateRender: false,
              },
              0,
            )

            // Explicit from/to on every scrubbed tween keeps the timeline stateless:
            // invalidateOnRefresh can re-record values mid-scroll without drift.
            // Swaps run [i - 0.15, i + 0.15] with power2.inOut, leaving a 0.7-unit
            // dwell plateau on either side of each transition.
            for (let i = 1; i < count; i += 1) {
              const at = i - SWAP_HALF
              tl.fromTo(
                sheets[i],
                { ...SHEET_BELOW },
                {
                  ...SHEET_REST,
                  duration: SWAP_DURATION,
                  ease: 'power2.inOut',
                  immediateRender: false,
                },
                at,
              )
                .fromTo(
                  ghosts[i],
                  { yPercent: GHOST_ROLL },
                  {
                    yPercent: 0,
                    duration: SWAP_DURATION,
                    ease: 'power2.inOut',
                    immediateRender: false,
                  },
                  at,
                )
                .fromTo(
                  sheets[i - 1],
                  { ...SHEET_REST },
                  {
                    ...SHEET_ABOVE,
                    duration: SWAP_DURATION,
                    ease: 'power2.inOut',
                    immediateRender: false,
                  },
                  at,
                )
                .fromTo(
                  ghosts[i - 1],
                  { yPercent: 0 },
                  {
                    yPercent: -GHOST_ROLL,
                    duration: SWAP_DURATION,
                    ease: 'power2.inOut',
                    immediateRender: false,
                  },
                  at,
                )
            }

            // Hold the last settled sheet so the timeline spans exactly `count`
            // units: the final swap arrives at count - 1 + 0.15 = 4.15, and the
            // dummy tail holds to 5.
            const lastArrival = count - 1 + SWAP_HALF
            tl.to({}, { duration: count - lastArrival }, lastArrival)

            const st = tl.scrollTrigger
            if (st) {
              pinRangeRef.current = { start: st.start, end: st.end }
              sync(st.progress)
            }

            return () => {
              pinRangeRef.current = null
              clearInline()
              clearAfterRevert()
              setLive(false)
              setActiveStep(0)
              delete section.dataset.motion
            }
          }

          // Motion allowed below the pin gate: draw the vertical rail stroke on
          // the narrow, natively scrolling fallback (no pin, no Lenis).
          if (vertical) {
            const sheetsEl = section.querySelector<HTMLElement>('.approach__sheets')
            const vrail = section.querySelector<HTMLElement>('.approach__vrail')
            const markers = Array.from(
              section.querySelectorAll<HTMLElement>('.approach__sheet-marker'),
            )
            if (!sheetsEl || !vrail || markers.length < 2) return

            // Drop any stale inline styles from a previous run before re-measuring.
            vrail.removeAttribute('style')
            section.dataset.rail = 'on'

            const place = () => {
              const box = sheetsEl.getBoundingClientRect()
              const first = markers[0].getBoundingClientRect()
              const last = markers[markers.length - 1].getBoundingClientRect()
              const top = first.top + first.height / 2 - box.top
              const end = last.top + last.height / 2 - box.top
              vrail.style.top = `${top}px`
              vrail.style.height = `${Math.max(0, end - top)}px`
            }

            place()

            gsap.fromTo(
              vrail,
              { scaleY: 0 },
              {
                scaleY: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: sheetsEl,
                  start: 'top 74%',
                  end: 'bottom 60%',
                  scrub: true,
                  onRefresh: place,
                },
              },
            )

            return () => {
              delete section.dataset.rail
              vrail.removeAttribute('style')
              queueMicrotask(() => vrail.removeAttribute('style'))
            }
          }
        },
      )
      // useGSAP owns the gsap.context; the matchMedia created inside it reverts with it.
    },
    { scope: sectionRef },
  )

  const goToStep = (index: number) => {
    const range = pinRangeRef.current
    if (!range) return
    // Dwell centres sit at progress (i + 0.5) / 5 = .1 / .3 / .5 / .7 / .9
    // (t = 0.5, 1.5, ...), safely after arrival at t = i + 0.15 and mid-plateau.
    const target = range.start + ((index + 0.5) / STEP_COUNT) * (range.end - range.start)
    const lenis = lenisRef?.current
    if (lenis) lenis.scrollTo(target, { duration: 0.9 })
    else window.scrollTo({ top: target, behavior: 'auto' })
  }

  return (
    <section
      ref={sectionRef}
      className="section approach on-dark"
      id="approach"
      aria-labelledby="approach-title"
    >
      <div className="approach__track" ref={trackRef}>
        <div className="approach__stage">
          <div className="container approach__frame">
            <div className="approach__head">
              <h2 className="section-title approach__title" id="approach-title">
                How we work.
              </h2>
              <div className="approach__aside">
                <p className="approach__intro">
                  From first conversation to launch and support: five clear steps, what happens at
                  each, and what you get.
                </p>
                <a className="button button--primary approach__cta" href="#contact">
                  Discuss a project
                </a>
              </div>
            </div>

            <div className="approach__rail-top">
              <p className="approach__hint">Scroll through the five steps</p>
            </div>

            <div className="approach__rail">
              <div className="approach__rail-scale" ref={railScaleRef} aria-hidden="true">
                <span className="approach__rail-line" />
                <span className="approach__rail-fill" ref={fillRef} />
                <span className="approach__rail-cursor" ref={cursorRef} />
              </div>
              <ol className="approach__stations" aria-label="Process steps">
                {processSteps.map((step, index) => {
                  const isBuild = step.number === '03'

                  return (
                    <li
                      className={`approach__station${isBuild ? ' approach__station--build' : ''}`}
                      key={step.number}
                    >
                      <button
                        type="button"
                        className="approach__station-btn"
                        aria-label={`Step ${index + 1} of ${STEP_COUNT}: ${step.title}`}
                        aria-current={live && activeStep === index ? 'step' : undefined}
                        onClick={() => goToStep(index)}
                      >
                        <span className="approach__marker">{step.number}</span>
                        <span className="approach__station-title">{step.title}</span>
                      </button>
                    </li>
                  )
                })}
              </ol>
            </div>

            <div className="approach__sheets">
              <span className="approach__vrail" aria-hidden="true" />
              {processSteps.map((step, index) => {
                const isBuild = step.number === '03'

                return (
                  <article
                    className={`approach__sheet${isBuild ? ' approach__sheet--build' : ''}`}
                    key={step.number}
                    aria-labelledby={`approach-step-${step.number}`}
                  >
                    <div className="approach__sheet-top" aria-hidden="true">
                      <span className="approach__sheet-marker">{step.number}</span>
                    </div>

                    <div className="approach__sheet-copy">
                      <p className="mono-label approach__sheet-count" aria-hidden="true">
                        Step {index + 1} of {STEP_COUNT}
                      </p>
                      <h3 className="approach__sheet-title" id={`approach-step-${step.number}`}>
                        {step.title}
                      </h3>
                      <p className="approach__sheet-desc">{step.description}</p>
                      <div className="approach__sheet-output">
                        <p className="mono-label approach__sheet-output-label">You leave with</p>
                        <p className="approach__sheet-output-text">{step.output}</p>
                      </div>
                    </div>

                    <div className="approach__folio" aria-hidden="true">
                      <span className="approach__ghost-mask">
                        <span className="approach__ghost">{step.number}</span>
                      </span>
                      <span className="approach__folio-rule" />
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
