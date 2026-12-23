import { useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { services } from '../data/site'
import { gsap, useGSAP } from '../motion/gsap'
import { MOTION_OK, PIN_STAGE } from '../motion/queries'
import { scheduleRefresh } from '../motion/refresh'
import { useLenisInstance } from '../motion/SmoothScroll'
import { ArrowUpRight } from './Icons'
import { ServiceSchematic } from './ServiceSchematic'
import './Services.css'

const COUNT = services.length

/**
 * Timeline units. The scrubbed timeline is COUNT units long so every sheet
 * owns one equal segment of the track. Sheet i (1–5) glides in over GLIDE
 * units centred on the boundary between segments i-1 and i; the remaining
 * time in each segment is a dwell plateau.
 */
const SEGMENTS = COUNT
const GLIDE = 0.7
const HALF_GLIDE = GLIDE / 2

/** Proof links only where a factual, owner-approved project exists. */
const proofLinks: Record<string, string> = {
  'S.02': 'See Beehive in our work',
  'S.04': 'See the School ERP Suite in our work',
}

/**
 * Sheet index for a scrub progress of 0–1. The glide ease is symmetric, so
 * sheet i covers half the plate exactly at timeline time i (progress i / 6).
 * That makes each segment boundary the moment the incoming sheet takes over.
 */
const sheetAt = (progress: number) =>
  Math.min(COUNT - 1, Math.max(0, Math.floor(progress * SEGMENTS + 0.0001)))

/** Dwell centre of a sheet as a fraction of the track (middle of its plateau). */
const dwellAt = (index: number) => (index + 0.5) / SEGMENTS

const noop = () => {}

/**
 * Orthogonal wire length straight from the path data (M/H/V/L only). Baked
 * onto each wire as --ss-len once at mount so the pinned scene can draw wires
 * with a CSS stroke-dashoffset keyframe instead of calling getBBox/DrawSVG
 * when a sheet takes over mid-scroll.
 */
function wireLength(d: string) {
  const tokens = d.match(/[MLHV]|-?\d*\.?\d+/g) ?? []
  let i = 0
  let cmd = ''
  let cx = 0
  let cy = 0
  let length = 0
  while (i < tokens.length) {
    const token = tokens[i]
    if (/^[MLHV]$/.test(token)) {
      cmd = token
      i += 1
      continue
    }
    if (cmd === 'H') {
      const x = parseFloat(token)
      length += Math.abs(x - cx)
      cx = x
      i += 1
    } else if (cmd === 'V') {
      const y = parseFloat(token)
      length += Math.abs(y - cy)
      cy = y
      i += 1
    } else if ((cmd === 'M' || cmd === 'L') && i + 1 < tokens.length) {
      const x = parseFloat(token)
      const y = parseFloat(tokens[i + 1])
      length += Math.abs(x - cx) + Math.abs(y - cy)
      cx = x
      cy = y
      i += 2
      if (cmd === 'M') cmd = 'L'
    } else {
      i += 1
    }
  }
  return Math.max(1, Math.round(length * 10) / 10)
}

export function Services() {
  // React state drives the static tabs/panels (below the pin gate, reduced
  // motion, touch, print). Inside the pinned scene the scroll handler updates
  // the same attributes imperatively instead, so scrubbing never re-renders
  // all six schematic panels on every sheet change.
  const [activeIndex, setActiveIndex] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const activeRef = useRef(0)
  const jumpRef = useRef<(index: number) => void>(noop)
  const lenisRef = useLenisInstance()

  useGSAP(
    () => {
      const section = sectionRef.current
      const track = trackRef.current
      if (!section || !track) return

      const panels = gsap.utils.toArray<HTMLElement>('.service-panel', track)
      if (panels.length === 0) return

      // Bake each wire's length once (pure path math, no layout reads) so the
      // pinned scene can draw it with a CSS stroke-dashoffset keyframe.
      panels.forEach((panel) => {
        panel.querySelectorAll<SVGPathElement>('.ss-wire:not(.ss-wire--arrow)').forEach((wire) => {
          const d = wire.getAttribute('d')
          if (d && !wire.style.getPropertyValue('--ss-len')) {
            wire.style.setProperty('--ss-len', `${wireLength(d)}`)
          }
        })
      })

      const mm = gsap.matchMedia()

      mm.add({ motion: MOTION_OK, pin: PIN_STAGE }, (ctx) => {
        const { motion, pin } = ctx.conditions as { motion: boolean; pin: boolean }
        if (!motion || !pin) return

        // Strip every inline style the scene writes. GSAP only translates the
        // panels now (schematic entrances are CSS keyframes keyed off
        // .is-active), so removing the panel styles clears all scrubbed start
        // states; the baked --ss-len properties on wires stay untouched.
        // The cleanup also runs after GSAP's context revert, which can render
        // start states back onto the panels, so the clear is scheduled once
        // more in a microtask (mirrors Approach).
        const clearInline = () => {
          panels.forEach((panel) => panel.removeAttribute('style'))
        }

        // Re-entry starts from clean identity.
        clearInline()

        // CSS arms the tall track and sticky stage before anything is measured.
        section.dataset.motion = 'on'

        // Sheets 1–5 wait just outside the clipped stack on the right.
        gsap.set(panels.slice(1), { xPercent: 100 })

        /** Inactive panels held visible/interactive because they still contain focus. */
        const held = new Set<number>()
        let syncedIndex = -1

        // Mirrors the JSX static state onto the DOM: active panel/tab, roving
        // tabindex, inert + aria-hidden for everything else. Focus inside an
        // outgoing panel holds it visible/non-inert until focus leaves it.
        const applyDomState = (next: number) => {
          const focused = document.activeElement
          const activeFromFocus = panels.findIndex(
            (panel) => focused instanceof HTMLElement && panel.contains(focused),
          )
          if (activeFromFocus >= 0 && activeFromFocus !== next) held.add(activeFromFocus)

          panels.forEach((panel, i) => {
            const isActive = i === next
            const isHeld = !isActive && held.has(i)
            const tab = tabRefs.current[i]

            panel.classList.toggle('is-active', isActive)
            panel.tabIndex = isActive ? 0 : -1
            if (isHeld) panel.dataset.focusHeld = 'true'
            else delete panel.dataset.focusHeld

            if (isActive || isHeld) {
              panel.inert = false
              panel.removeAttribute('aria-hidden')
            } else {
              panel.inert = true
              panel.setAttribute('aria-hidden', 'true')
            }

            if (tab) {
              tab.setAttribute('aria-selected', String(isActive))
              tab.tabIndex = isActive ? 0 : -1
            }
          })
        }

        const releaseHold = (index: number) => {
          if (!held.has(index)) return
          held.delete(index)
          applyDomState(activeRef.current)
        }

        const blurHandlers = panels.map((panel, i) => {
          const onFocusOut = (event: FocusEvent) => {
            const next = event.relatedTarget as Node | null
            if (next && panel.contains(next)) return
            releaseHold(i)
          }
          panel.addEventListener('focusout', onFocusOut)
          return { panel, onFocusOut }
        })

        // Schematic entrances are pure CSS (ServiceSchematic.css), keyed off
        // .is-active / [data-focus-held]: no DrawSVG, getBBox or tween creation
        // while the sheets glide under the scrub.
        const syncActive = (progress: number) => {
          const next = sheetAt(progress)
          if (next === syncedIndex) return
          syncedIndex = next
          activeRef.current = next
          applyDomState(next)
          if (next > 0) section.dataset.engaged = 'true'
        }

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: track,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
            onUpdate: (self) => syncActive(self.progress),
          },
        })

        // Tail marker: keeps the timeline exactly SEGMENTS units long so the
        // last sheet gets its full dwell before the stage releases.
        timeline.set({}, {}, SEGMENTS)
        panels.slice(1).forEach((panel, offset) => {
          const boundary = offset + 1
          timeline.to(
            panel,
            { xPercent: 0, duration: GLIDE, ease: 'power2.inOut' },
            boundary - HALF_GLIDE,
          )
        })

        const trigger = timeline.scrollTrigger
        if (trigger) {
          // Tabs jump to the middle of a sheet's dwell so it is fully landed.
          jumpRef.current = (index: number) => {
            const target = trigger.start + dwellAt(index) * (trigger.end - trigger.start)
            const lenis = lenisRef?.current
            if (lenis) {
              lenis.scrollTo(target, { duration: 0.9 })
            } else {
              window.scrollTo({ top: target, behavior: 'auto' })
            }
          }

          // Re-entering the branch mid-scene (reload, resize) starts in sync.
          syncActive(trigger.progress)
        }

        scheduleRefresh(true)

        return () => {
          blurHandlers.forEach(({ panel, onFocusOut }) => panel.removeEventListener('focusout', onFocusOut))
          held.clear()
          // Clear inline transforms before the pinned CSS is removed; do it
          // again after GSAP's revert finishes so no scrubbed translate can
          // flash across the static layout.
          clearInline()
          queueMicrotask(clearInline)
          delete section.dataset.motion
          delete section.dataset.engaged
          jumpRef.current = noop
          // Re-sync React's static render with the sheet the visitor is on.
          setActiveIndex(activeRef.current)
          scheduleRefresh(true)
        }
      })

      return () => mm.revert()
    },
    { scope: sectionRef, dependencies: [] },
  )

  const selectTab = (index: number, moveFocus = false) => {
    const nextIndex = (index + COUNT) % COUNT
    if (moveFocus) tabRefs.current[nextIndex]?.focus()

    // Pinned scene: scrolling drives the sheets and the ScrollTrigger syncs
    // aria-selected / inert through onUpdate, keeping one source of truth.
    if (sectionRef.current?.dataset.motion === 'on') {
      jumpRef.current(nextIndex)
      return
    }

    // Static tabs: swap the visible panel immediately.
    if (nextIndex !== activeRef.current) {
      activeRef.current = nextIndex
      setActiveIndex(nextIndex)
      scheduleRefresh(true)
    }
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number

    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        nextIndex = index + 1
        break
      case 'ArrowUp':
      case 'ArrowLeft':
        nextIndex = index - 1
        break
      case 'Home':
        nextIndex = 0
        break
      case 'End':
        nextIndex = COUNT - 1
        break
      default:
        return
    }

    event.preventDefault()
    selectTab(nextIndex, true)
  }

  return (
    <section
      ref={sectionRef}
      className="section services"
      id="services"
      aria-labelledby="services-title"
    >
      <div className="container">
        <div className="section-head services__head">
          <h2 className="section-title section-head__title" id="services-title">
            What we can build for you.
          </h2>
          <div className="section-head__aside services__intro">
            <p className="lead">
              Six kinds of systems. Most projects start with one — or a mix. If you're not sure
              which fits, tell us what's slowing you down.
            </p>
            <a className="text-link" href="#contact">
              Not sure where to start? Describe the problem
            </a>
          </div>
        </div>
      </div>

      <div ref={trackRef} className="services__track">
        <div className="services__stage">
          <div className="container services__stage-inner">
            <div
              className="service-tabs"
              role="tablist"
              aria-label="Services"
              aria-orientation="vertical"
            >
              {services.map((service, index) => {
                const isActive = index === activeIndex

                return (
                  <button
                    key={service.code}
                    ref={(node) => {
                      tabRefs.current[index] = node
                    }}
                    type="button"
                    role="tab"
                    id={`service-tab-${index}`}
                    className="service-tab"
                    aria-selected={isActive}
                    aria-controls={`service-panel-${index}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => selectTab(index)}
                    onKeyDown={(event) => handleKeyDown(event, index)}
                  >
                    <span className="service-tab__code" aria-hidden="true">
                      {service.code}
                    </span>
                    <span className="service-tab__name">{service.name}</span>
                    <span className="service-tab__marker" aria-hidden="true" />
                  </button>
                )
              })}
            </div>

            <div className="services__sheets">
              {services.map((service, index) => {
                const isActive = index === activeIndex
                const proofLabel = proofLinks[service.code]

                return (
                  <article
                    key={service.code}
                    id={`service-panel-${index}`}
                    className={`service-panel${isActive ? ' is-active' : ''}`}
                    role="tabpanel"
                    aria-labelledby={`service-tab-${index}`}
                    aria-hidden={!isActive}
                    inert={!isActive}
                    tabIndex={isActive ? 0 : -1}
                  >
                    <div className="service-panel__decor" aria-hidden="true">
                      <span className="service-panel__edge" />
                      <span className="service-panel__crop service-panel__crop--tl" />
                      <span className="service-panel__crop service-panel__crop--tr" />
                      <span className="service-panel__crop service-panel__crop--bl" />
                      <span className="service-panel__crop service-panel__crop--br" />
                      <span className="service-panel__ruler" />
                      <span className="service-panel__ghost">{service.code}</span>
                    </div>

                    <div className="service-panel__top" aria-hidden="true">
                      <span className="service-panel__code">{service.code}</span>
                      <span className="service-panel__count">
                        {index + 1} of {COUNT}
                      </span>
                    </div>

                    <div className="service-panel__body">
                      <div className="service-panel__copy">
                        <h3 className="panel-title service-panel__title">{service.name}</h3>
                        <p className="service-panel__description">{service.description}</p>
                      </div>

                      <ServiceSchematic code={service.code} />
                    </div>

                    <div className="service-panel__details">
                      <div className="service-panel__deliverables">
                        <p className="service-panel__label">What you get</p>
                        <ul className="service-panel__list">
                          {service.deliverables.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="service-panel__fit">
                        <p className="service-panel__label">Good fit if</p>
                        <p>{service.fit}</p>
                      </div>
                    </div>

                    {proofLabel ? (
                      <div className="service-panel__foot">
                        <a className="text-link" href="#work">
                          {proofLabel}
                        </a>
                      </div>
                    ) : null}
                  </article>
                )
              })}
            </div>

            <div className="services__rail-foot">
              <p className="services__hint services__hint--scroll" aria-hidden="true">
                Scroll to see all six
              </p>
              <p className="services__hint services__hint--tap" aria-hidden="true">
                Tap a service to see details
              </p>
              <a className="button button--primary services__cta" href="#contact">
                Discuss a project
                <ArrowUpRight />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
