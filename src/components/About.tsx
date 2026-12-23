import { useRef, type RefObject } from 'react'
import logoMarkSrc from '../assets/brand/gobacolod-mark.png'
import { BACOLOD } from '../data/negrosMap'
import { principles } from '../data/site'
import { gsap, ScrollTrigger, useGSAP } from '../motion/gsap'
import { MOTION_OK, PIN_STAGE } from '../motion/queries'
import { AboutLocator } from './AboutLocator'
import { ArrowUpRight } from './Icons'
import './About.css'

const POSTER_LABEL =
  'GoBacolod logo beside a map of Negros Island in the Philippines, with Bacolod marked.'

function OriginPoster({ posterRef }: { posterRef: RefObject<HTMLDivElement | null> }) {
  return (
    <div
      className="about__poster"
      ref={posterRef}
      role="img"
      aria-label={POSTER_LABEL}
    >
      <span className="about__poster-crops" aria-hidden="true" />

      <div className="about__poster-head" aria-hidden="true">
        <svg
          className="about__poster-reg"
          viewBox="0 0 20 20"
          aria-hidden="true"
          focusable="false"
        >
          <circle
            className="about__poster-reg-ghost"
            cx="11.4"
            cy="11.4"
            r="6.1"
            vectorEffect="non-scaling-stroke"
          />
          <circle
            className="about__poster-reg-ring"
            cx="10"
            cy="10"
            r="6.1"
            vectorEffect="non-scaling-stroke"
          />
          <path
            className="about__poster-reg-ticks"
            d="M10 1.6v3.6M10 14.8v3.6M1.6 10h3.6M14.8 10h3.6"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <p className="about__poster-caption" aria-hidden="true">
          Bacolod, Philippines
        </p>
      </div>

      <AboutLocator />

      <img
        className="about__poster-mark"
        src={logoMarkSrc}
        alt=""
        width={186}
        height={240}
        draggable={false}
        aria-hidden="true"
      />
    </div>
  )
}

export function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const posterRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section) return

      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, (context) => {
        const title = titleRef.current
        const content = contentRef.current
        const poster = posterRef.current
        if (!title || !content || !poster) return

        const titleLines = gsap.utils.toArray<HTMLElement>('.about__title-text', title)
        const statement = content.querySelector<HTMLElement>('.about__statement')
        const copies = gsap.utils.toArray<HTMLElement>('.about__copy', content)
        const rules = gsap.utils.toArray<HTMLElement>('.about__principle-rule', content)
        const principleText = gsap.utils.toArray<HTMLElement>(
          '.about__principles h4, .about__principles p',
          content,
        )
        const ctaRow = content.querySelector<HTMLElement>('.about__cta-row')

        // The sheet is complete and visible by default. Each trigger only
        // creates its start state in the frame it fires, so a trigger that
        // never runs (reduced motion, jump past the section, no JS) simply
        // leaves the static layout untouched.
        ScrollTrigger.create({
          trigger: title,
          start: 'top 82%',
          once: true,
          onEnter: () => {
            context.add(() => {
              gsap.fromTo(
                titleLines,
                { yPercent: 112 },
                {
                  yPercent: 0,
                  duration: 0.95,
                  ease: 'expo.out',
                  stagger: 0.08,
                  overwrite: true,
                },
              )
            })
          },
        })

        ScrollTrigger.create({
          trigger: content,
          start: 'top 82%',
          once: true,
          onEnter: () => {
            context.add(() => {
              const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
              if (statement) {
                tl.fromTo(
                  statement,
                  { y: 14, autoAlpha: 0 },
                  { y: 0, autoAlpha: 1, duration: 0.72 },
                  0,
                )
              }
              tl.fromTo(
                copies,
                { y: 12, autoAlpha: 0 },
                { y: 0, autoAlpha: 1, duration: 0.62, stagger: 0.08 },
                0.08,
              )
              tl.fromTo(
                rules,
                { scaleX: 0 },
                { scaleX: 1, duration: 0.7, stagger: 0.07 },
                0.16,
              )
              tl.fromTo(
                principleText,
                { y: 16, autoAlpha: 0 },
                { y: 0, autoAlpha: 1, duration: 0.58, stagger: 0.07 },
                0.22,
              )
              // The row wrapper moves so the CTA keeps its own CSS hover/active transform.
              if (ctaRow) {
                tl.fromTo(ctaRow, { y: 10 }, { y: 0, duration: 0.6 }, 0.36)
              }
            })
          },
        })

        const coast = poster.querySelector<SVGPathElement>('.about__map-coast')
        const land = poster.querySelector<SVGPathElement>('.about__map-land')
        const contours = poster.querySelector<SVGGElement>('.about__map-contours')
        const islands = gsap.utils.toArray<SVGPathElement>('.about__map-island', poster)
        const labels = gsap.utils.toArray<HTMLElement>(
          '.about__map-leader, .about__map-label',
          poster,
        )
        const pin = poster.querySelector<SVGGElement>('.about__poster-pin')

        ScrollTrigger.create({
          trigger: poster,
          start: 'top 80%',
          once: true,
          onEnter: () => {
            context.add(() => {
              const tl = gsap.timeline({ defaults: { ease: 'power2.out' } })
              if (coast) {
                tl.fromTo(
                  coast,
                  { drawSVG: '0% 0%' },
                  { drawSVG: '0% 100%', duration: 1.05, ease: 'power2.inOut' },
                  0,
                )
              }
              if (islands.length) {
                tl.fromTo(
                  islands,
                  { autoAlpha: 0 },
                  { autoAlpha: 1, duration: 0.45, stagger: 0.04 },
                  0.08,
                )
              }
              if (land) {
                tl.fromTo(land, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.45 }, 0.5)
              }
              if (contours) {
                tl.fromTo(
                  contours,
                  { autoAlpha: 0 },
                  { autoAlpha: 1, duration: 0.6 },
                  0.64,
                )
              }
              if (labels.length) {
                tl.fromTo(
                  labels,
                  { autoAlpha: 0 },
                  { autoAlpha: 1, duration: 0.4, stagger: 0.06 },
                  0.72,
                )
              }
              if (pin) {
                const datum = `${BACOLOD.x} ${BACOLOD.y}`
                tl.fromTo(
                  pin,
                  { autoAlpha: 0, scale: 0.6, svgOrigin: datum },
                  {
                    autoAlpha: 1,
                    scale: 1,
                    duration: 0.55,
                    ease: 'power3.out',
                    svgOrigin: datum,
                  },
                  0.92,
                )
              }
            })
          },
        })
      })

      // Desktop-only mark drift (±12px), kept inside the poster frame; the
      // same PIN_STAGE gate the other pinned scenes use.
      mm.add(`${MOTION_OK} and ${PIN_STAGE}`, () => {
        const poster = posterRef.current
        const mark = poster?.querySelector<HTMLElement>('.about__poster-mark')
        if (!poster || !mark) return

        gsap.fromTo(
          mark,
          { y: -12 },
          {
            y: 12,
            ease: 'none',
            scrollTrigger: {
              trigger: poster,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        )
      })

      return () => mm.revert()
    },
    { scope: sectionRef },
  )

  return (
    <section
      className="section about"
      id="about"
      aria-labelledby="about-title"
      ref={sectionRef}
    >
      <div className="container about__grid">
        <div className="about__lead">
          <h2 className="about__title" id="about-title" ref={titleRef}>
            <span className="about__title-line">
              <span className="about__title-text">Local roots.</span>
            </span>
            <span className="about__title-line">
              <span className="about__title-text">Digital reach.</span>
            </span>
          </h2>
          <OriginPoster posterRef={posterRef} />
        </div>

        <div className="about__content" ref={contentRef}>
          <h3 className="panel-title about__statement">
            Technology should solve real problems.
          </h3>

          <p className="about__copy">
            GoBacolod is a software studio based in Bacolod, Philippines. Every organization
            works a little differently: how students enroll, how stock moves, how projects
            get approved. We build software around how your team actually works, not the
            other way around.
          </p>

          <p className="about__copy">
            Our name says it: rooted here, useful anywhere. Whether you're nearby or in
            another region, the goal is the same — software that makes your organization
            easier to run.
          </p>

          <ul className="about__principles">
            {principles.map((principle) => (
              <li key={principle.title}>
                <span className="about__principle-rule" aria-hidden="true" />
                <h4>{principle.title}</h4>
                <p>{principle.description}</p>
              </li>
            ))}
          </ul>

          <div className="about__cta-row">
            <a className="button button--primary about__cta" href="#contact">
              Discuss a project
              <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
