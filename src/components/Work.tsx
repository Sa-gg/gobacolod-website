import { useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { projects } from '../data/site'
import type { Project } from '../data/site'
import { gsap, useGSAP } from '../motion/gsap'
import { MOTION_OK, PIN_STAGE } from '../motion/queries'
import { useLenisInstance } from '../motion/SmoothScroll'
import { ArrowUpRight } from './Icons'
import './Work.css'

type ProjectMeta = {
  kicker: string
  plateRole: string
  media: string
}

const PROJECT_META: Record<string, ProjectMeta> = {
  'school-erp': { kicker: 'For schools', plateRole: 'Featured build', media: 'school' },
  beehive: { kicker: 'For restaurants', plateRole: 'Selected build', media: 'beehive' },
}

const FALLBACK_META: ProjectMeta = { kicker: '', plateRole: 'Project', media: 'project' }

const projectList = projects.slice(0, 2)
const schoolProject = projectList[0]
const beehiveProject = projectList[1]

/**
 * Scrubbed timeline map (timeline units 0..10, linear to track scroll progress).
 *   0.00 –  4.60  School ERP Suite holds; slow screenshot zoom; 4 module windows
 *   4.60 –  5.40  Beehive sheet wipes in (copy + plate); active project flips at 5.00
 *   5.40 –  8.98  Beehive holds; 3 highlight windows
 *   9.00 – 10.00  Navy handoff edge rises at the bottom of the stage
 */
const TIMELINE = {
  total: 10,
  schoolEnd: 4.6,
  wipeStart: 4.6,
  wipeMid: 5.0,
  wipeEnd: 5.4,
  handoffStart: 9,
  /** Timeline position (in units, /10) used when a switcher button is pressed. */
  segmentStart: [0, 5.6],
} as const

const NEW_TAB_NOTE = ' (opens in a new tab)'

type BracketRect = { left: number; top: number; right: number; bottom: number }
type ChipSpec = { left: number; top: number; maxWidth?: number; wrap?: boolean }
type AnnotationSpec = {
  id: string
  label: string
  tone: 'paper' | 'ink'
  frames: BracketRect[]
  chip: ChipSpec
}

/**
 * Brackets and chips are positioned as percentages of the 1440 × 900 screenshots
 * (measured from the real images) so they stay locked to the UI they describe.
 */
const SCHOOL_ANNOTATIONS: AnnotationSpec[] = [
  {
    id: 'a0',
    label: 'Enrollment & records',
    tone: 'paper',
    frames: [{ left: 2.4, top: 42.7, right: 55.5, bottom: 52.65 }],
    chip: { left: 3.2, top: 85.2 },
  },
  {
    id: 'a1',
    label: 'Learning & quizzes',
    tone: 'paper',
    frames: [{ left: 2.4, top: 52.8, right: 55.5, bottom: 62.85 }],
    chip: { left: 3.2, top: 85.2 },
  },
  {
    id: 'a2',
    label: 'Timetables & loading',
    tone: 'paper',
    frames: [{ left: 2.4, top: 62.9, right: 55.5, bottom: 73.1 }],
    chip: { left: 3.2, top: 85.2 },
  },
  {
    id: 'a3',
    label: 'Grades & attendance',
    tone: 'paper',
    frames: [{ left: 2.4, top: 73.15, right: 55.5, bottom: 83.2 }],
    chip: { left: 3.2, top: 85.2 },
  },
]

const BEEHIVE_ANNOTATIONS: AnnotationSpec[] = [
  {
    id: 'b0',
    label: 'Point of sale',
    tone: 'ink',
    frames: [{ left: 19.15, top: 2.25, right: 69.55, bottom: 97.65 }],
    chip: { left: 26.8, top: 3.3 },
  },
  {
    id: 'b1',
    label: 'Orders',
    tone: 'ink',
    frames: [{ left: 70.35, top: 2.25, right: 98, bottom: 97.65 }],
    chip: { left: 73.6, top: 18.8 },
  },
  {
    id: 'b2',
    label: 'Inventory & reports',
    tone: 'paper',
    frames: [
      { left: 1.3, top: 26.3, right: 16.9, bottom: 30.8 },
      { left: 1.3, top: 47.4, right: 16.9, bottom: 52.4 },
    ],
    // 63.4% sits in the empty black band between the "Settings" row and the account footer.
    chip: { left: 1.5, top: 63.4, maxWidth: 15.6, wrap: true },
  },
]

/** Fade window in timeline units (0..10). */
type AnnotationWindow = {
  inAt?: number
  inDuration?: number
  outAt?: number
  outDuration?: number
}

/**
 * Brackets cross-fade on the School module switches (1, 2, 3): each incoming bracket reaches
 * full opacity as its row highlights, and the outgoing bracket starts fading at that switch.
 */
const SCHOOL_WINDOWS: AnnotationWindow[] = [
  { outAt: 1.0, outDuration: 0.12 },
  { inAt: 0.88, inDuration: 0.12, outAt: 2.0, outDuration: 0.12 },
  { inAt: 1.88, inDuration: 0.12, outAt: 3.0, outDuration: 0.12 },
  { inAt: 2.88, inDuration: 0.12, outAt: 4.6, outDuration: 0.15 },
]

/** Same handoff grammar at the Beehive highlight switches (6.7, 7.7); clears before handoff (9.0). */
const BEEHIVE_WINDOWS: AnnotationWindow[] = [
  { outAt: 6.7, outDuration: 0.15 },
  { inAt: 6.58, inDuration: 0.12, outAt: 7.7, outDuration: 0.15 },
  { inAt: 7.58, inDuration: 0.12, outAt: 8.82, outDuration: 0.16 },
]

/** School ERP module highlight thresholds: module i is active for t in [i, i + 1). */
const SCHOOL_MODULE_BOUNDS = [1, 2, 3] as const

const pad = (value: number) => String(value).padStart(2, '0')

function metaFor(project: Project): ProjectMeta {
  return PROJECT_META[project.id] ?? FALLBACK_META
}

function annotationsFor(project: Project): AnnotationSpec[] | undefined {
  if (project.id === 'school-erp') return SCHOOL_ANNOTATIONS
  if (project.id === 'beehive') return BEEHIVE_ANNOTATIONS
  return undefined
}

function fillPercent(value: number) {
  return `${value}%`
}

function frameStyle(frame: BracketRect): CSSProperties {
  return {
    left: fillPercent(frame.left),
    top: fillPercent(frame.top),
    width: fillPercent(frame.right - frame.left),
    height: fillPercent(frame.bottom - frame.top),
  }
}

function chipStyle(chip: ChipSpec): CSSProperties {
  const style: CSSProperties = { left: fillPercent(chip.left), top: fillPercent(chip.top) }
  if (chip.maxWidth !== undefined) style.maxWidth = fillPercent(chip.maxWidth)
  return style
}

function AnnotationLayer({ annotations }: { annotations: AnnotationSpec[] }) {
  return (
    <div className="work__annos" aria-hidden="true" data-work="annos">
      {annotations.map((annotation) => (
        <div
          key={annotation.id}
          className={`work__anno work__anno--${annotation.tone}`}
          data-anno={annotation.id}
        >
          {annotation.frames.map((frame, index) => (
            <span
              key={index}
              className="work__frame"
              style={frameStyle(frame)}
              data-work="frame"
            >
              <span className="work__corner work__corner--tl" />
              <span className="work__corner work__corner--tr" />
              <span className="work__corner work__corner--bl" />
              <span className="work__corner work__corner--br" />
            </span>
          ))}
          <span
            className={`work__chip${annotation.chip.wrap ? ' work__chip--wrap' : ''}`}
            style={chipStyle(annotation.chip)}
          >
            <span className="work__chip-mark" />
            {annotation.label}
          </span>
        </div>
      ))}
    </div>
  )
}

type PlateFigureProps = {
  project: Project
  variant: 'stage' | 'archive'
}

function PlateFigure({ project, variant }: PlateFigureProps) {
  const meta = metaFor(project)
  const annotations = variant === 'stage' ? annotationsFor(project) : undefined

  return (
    <figure className="work__figure">
      <div className="work__plate-bar" aria-hidden="true">
        <span>Plate {project.index}</span>
        <span>{meta.plateRole}</span>
      </div>
      <div className="work__mat">
        <div className={`work__media work__media--${meta.media}`} data-work={`media-${meta.media}`}>
          <img
            className="work__img"
            data-work={meta.media === 'school' && variant === 'stage' ? 'img-a' : undefined}
            src={project.image}
            alt={project.imageAlt}
            width={1440}
            height={900}
            loading="lazy"
            decoding="async"
          />
          {annotations && <AnnotationLayer annotations={annotations} />}
        </div>
      </div>
      <figcaption className="work__caption">{project.caption}</figcaption>
    </figure>
  )
}

type ProjectDetailsProps = {
  project: Project
  variant: 'stage' | 'archive'
  activeModule?: number
}

function ProjectDetails({ project, variant, activeModule }: ProjectDetailsProps) {
  const hasModules = Boolean(project.modules && project.modules.length > 0)
  const hasActions = Boolean(project.liveUrl || project.sourceUrl)

  return (
    <>
      <p className="work__desc">{project.description}</p>

      {hasModules && project.modules ? (
        <>
          <p className="work__label work__label--modules">What's inside</p>
          <ul className="work__modules" aria-label={`${project.title} modules`}>
            {project.modules.map((module, index) => {
              const isActive =
                variant === 'stage' && project.id === 'school-erp' && activeModule === index

              return (
                <li key={module.name} className={isActive ? 'is-active' : undefined}>
                  <span className="work__module-index" aria-hidden="true">
                    {pad(index + 1)}
                  </span>
                  <span className="work__module-name">{module.name}</span>
                  <span className="work__module-role">{module.role}</span>
                </li>
              )
            })}
          </ul>
        </>
      ) : (
        <ul className="work__highlights" aria-label={`${project.title} highlights`}>
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      )}

      {project.status && (
        <div className="work__status">
          <p className="work__status-head">
            <span className="work__status-mark" aria-hidden="true" />
            <span className="work__label">Status</span>
          </p>
          <p className="work__status-text">{project.status}</p>
        </div>
      )}

      <p className="work__meta">
        <span className="work__label">Built with</span>
        <span className="work__tech">{project.tech.join(', ')}</span>
      </p>

      {hasActions && (
        <div className="work__actions">
          {project.liveUrl && (
            <a
              className="text-link"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {project.liveLabel ?? 'Open live app'}
              <ArrowUpRight />
              <span className="visually-hidden">{NEW_TAB_NOTE}</span>
            </a>
          )}
          {project.sourceUrl && (
            <a
              className="text-link"
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View source
              <span className="visually-hidden">{NEW_TAB_NOTE}</span>
            </a>
          )}
        </div>
      )}
    </>
  )
}

export function Work() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const copyRefs = useRef<Array<HTMLElement | null>>([null, null])
  const plateRefs = useRef<Array<HTMLDivElement | null>>([null, null])
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([null, null])

  const lenisRef = useLenisInstance()

  const [motionOn, setMotionOn] = useState(false)
  const [activeProject, setActiveProject] = useState(0)
  const [activeModule, setActiveModule] = useState(0)

  useGSAP(
    () => {
      const section = sectionRef.current
      const track = trackRef.current
      const stage = stageRef.current
      if (!section || !track || !stage) return

      const mm = gsap.matchMedia()

      mm.add(
        { motion: MOTION_OK, pin: PIN_STAGE },
        (context) => {
          const { motion, pin } = context.conditions as { motion: boolean; pin: boolean }
          if (!motion || !pin) return

          const pick = (selector: string) => stage.querySelector<HTMLElement>(selector)
          const plateB = pick('[data-work="plate-b"]')
          const copyB = pick('[data-work="copy-b"]')
          const handoff = pick('[data-work="handoff"]')
          const imgA = pick('[data-work="img-a"]')
          const annosA = pick('[data-work="media-school"] [data-work="annos"]')
          if (!plateB || !copyB || !handoff || !imgA || !annosA) return

          const edges = Array.from(stage.querySelectorAll<HTMLElement>('[data-work="edge"]'))
          const schoolAnnos = SCHOOL_ANNOTATIONS.map((item) =>
            stage.querySelector<HTMLElement>(`[data-anno="${item.id}"]`),
          )
          const beehiveAnnos = BEEHIVE_ANNOTATIONS.map((item) =>
            stage.querySelector<HTMLElement>(`[data-anno="${item.id}"]`),
          )

          let lastProject = 0
          let lastModule = 0

          const applyState = (time: number) => {
            const nextProject = time >= TIMELINE.wipeMid ? 1 : 0
            const nextModule = SCHOOL_MODULE_BOUNDS.reduce(
              (current, bound, index) => (time >= bound ? index + 1 : current),
              0,
            )

            if (nextProject !== lastProject) {
              const outgoing = lastProject
              const focused = document.activeElement
              const focusInOutgoing =
                (copyRefs.current[outgoing]?.contains(focused) ?? false) ||
                (plateRefs.current[outgoing]?.contains(focused) ?? false)
              lastProject = nextProject
              if (focusInOutgoing) {
                // Move focus to the incoming project's switcher before the outgoing sheet is
                // marked inert, so focus never rests on an offscreen, clipped panel.
                tabRefs.current[nextProject]?.focus({ preventScroll: true })
              }
              setActiveProject(nextProject)
            }

            if (nextModule !== lastModule) {
              lastModule = nextModule
              setActiveModule(nextModule)
            }
          }

          // Turn the sticky track on before ScrollTrigger measures it.
          section.dataset.motion = 'on'
          setMotionOn(true)

          // Starting states are created here (inside the motion branch) rather than in CSS.
          gsap.set([plateB, copyB], { xPercent: 105 })
          gsap.set(edges, { opacity: 0 })
          gsap.set(handoff, { yPercent: 101 })
          gsap.set([imgA, annosA], { scale: 1.02, transformOrigin: '42% 45%' })
          schoolAnnos.slice(1).forEach((node) => node && gsap.set(node, { opacity: 0 }))
          beehiveAnnos.slice(1).forEach((node) => node && gsap.set(node, { opacity: 0 }))

          const tl = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: track,
              start: 'top top',
              end: 'bottom bottom',
              scrub: true,
              invalidateOnRefresh: true,
              refreshPriority: 0,
              onUpdate: (self) => applyState(self.progress * TIMELINE.total),
              onRefresh: (self) => applyState(self.progress * TIMELINE.total),
            },
          })

          // Phase A: slow screenshot zoom with counter annotations locked to the image.
          tl.fromTo(
            [imgA, annosA],
            { scale: 1.02 },
            { scale: 1.055, duration: TIMELINE.schoolEnd, ease: 'none' },
            0,
          )

          const addWindow = (node: HTMLElement | null, window: AnnotationWindow) => {
            if (!node) return
            if (window.inAt !== undefined) {
              const duration = window.inDuration ?? 0.12
              tl.fromTo(
                node,
                { opacity: 0 },
                { opacity: 1, duration, ease: 'none', immediateRender: false },
                window.inAt,
              )
              const frames = Array.from(node.querySelectorAll<HTMLElement>('[data-work="frame"]'))
              if (frames.length > 0) {
                tl.fromTo(
                  frames,
                  { scale: 0.96 },
                  { scale: 1, duration, ease: 'none', immediateRender: false },
                  window.inAt,
                )
              }
            }
            if (window.outAt !== undefined) {
              tl.fromTo(
                node,
                { opacity: 1 },
                { opacity: 0, duration: window.outDuration ?? 0.12, ease: 'none', immediateRender: false },
                window.outAt,
              )
            }
          }

          schoolAnnos.forEach((node, index) => addWindow(node, SCHOOL_WINDOWS[index]))
          beehiveAnnos.forEach((node, index) => addWindow(node, BEEHIVE_WINDOWS[index]))

          // Wipe: Beehive copy and plate sheets slide in over School ERP Suite.
          const wipeDuration = TIMELINE.wipeEnd - TIMELINE.wipeStart
          tl.fromTo(
            [plateB, copyB],
            { xPercent: 105 },
            { xPercent: 0, duration: wipeDuration, ease: 'none' },
            TIMELINE.wipeStart,
          )
          tl.fromTo(
            edges,
            { opacity: 0 },
            { opacity: 1, duration: 0.06, ease: 'none', immediateRender: false },
            TIMELINE.wipeStart - 0.04,
          )
          tl.fromTo(
            edges,
            { opacity: 1 },
            { opacity: 0, duration: 0.16, ease: 'none', immediateRender: false },
            TIMELINE.wipeEnd - 0.06,
          )

          // Handoff: navy sheet edge rises from the bottom of the stage.
          tl.fromTo(
            handoff,
            { yPercent: 101 },
            { yPercent: 0, duration: TIMELINE.total - TIMELINE.handoffStart, ease: 'none' },
            TIMELINE.handoffStart,
          )

          applyState((tl.scrollTrigger?.progress ?? 0) * TIMELINE.total)

          return () => {
            delete section.dataset.motion
            setMotionOn(false)
            setActiveProject(0)
            setActiveModule(0)
          }
        },
      )

      return () => mm.revert()
    },
    { scope: sectionRef },
  )

  const panelA11y = (index: number) => {
    const hidden = motionOn && activeProject !== index
    return {
      inert: hidden ? true : undefined,
      'aria-hidden': hidden ? true : undefined,
    }
  }

  const goToProject = (index: number) => {
    const track = trackRef.current
    const stage = stageRef.current
    if (!track) return

    tabRefs.current[index]?.focus({ preventScroll: true })

    const start = TIMELINE.segmentStart[index] ?? 0
    const fraction = start / TIMELINE.total
    const trackTop = track.getBoundingClientRect().top + window.scrollY
    const travel = track.offsetHeight - (stage?.offsetHeight ?? window.innerHeight)
    const bias = index === 0 ? 1 : 2
    const target = Math.round(trackTop + fraction * travel + bias)

    const lenis = lenisRef?.current
    if (lenis) {
      lenis.scrollTo(target, { duration: 0.9 })
    } else {
      window.scrollTo({ top: target })
    }
  }

  const schoolMeta = metaFor(schoolProject)
  const beehiveMeta = metaFor(beehiveProject)
  const progressLabel = `${activeProject + 1} of ${projectList.length}`
  const hintHidden = activeProject === projectList.length - 1

  return (
    <section className="section work" id="work" aria-labelledby="work-title" ref={sectionRef}>
      <div className="container">
        <div className="section-head work__head">
          <h2 className="section-title section-head__title" id="work-title">
            Our work.
          </h2>
          <div className="section-head__aside">
            <p className="lead">
              Two systems we designed and built — one for public junior high schools, one for
              restaurants.
            </p>
          </div>
        </div>
      </div>

      <div className="work__track" ref={trackRef}>
        <div className="work__stage" ref={stageRef}>
          <div className="container work__stage-inner">
            <div className="work__copy">
              <div className="work__top">
                <div className="work__tabs" role="group" aria-label="Choose a project">
                  {projectList.map((project, index) => (
                    <button
                      key={project.id}
                      ref={(node) => {
                        tabRefs.current[index] = node
                      }}
                      type="button"
                      className="work__tab"
                      aria-current={activeProject === index ? 'true' : undefined}
                      onClick={() => goToProject(index)}
                    >
                      <span className="work__tab-mark" aria-hidden="true" />
                      {project.title}
                    </button>
                  ))}
                </div>
                <span className="work__progress" aria-hidden="true">
                  {progressLabel}
                </span>
              </div>

              <div className="work__copy-stack">
                <article
                  ref={(node) => {
                    copyRefs.current[0] = node
                  }}
                  className="work__copy-panel work__copy-panel--school"
                  aria-labelledby="work-stage-school-title"
                  {...panelA11y(0)}
                >
                  <p className="work__kicker">{schoolMeta.kicker}</p>
                  <h3 className="work__title" id="work-stage-school-title">
                    {schoolProject.title}
                  </h3>
                  <p className="work__type">{schoolProject.type}</p>
                  <ProjectDetails project={schoolProject} variant="stage" activeModule={activeModule} />
                </article>

                <article
                  ref={(node) => {
                    copyRefs.current[1] = node
                  }}
                  className="work__copy-panel work__copy-panel--beehive"
                  data-work="copy-b"
                  aria-labelledby="work-stage-beehive-title"
                  {...panelA11y(1)}
                >
                  <span className="work__sheet-edge" aria-hidden="true" data-work="edge" />
                  <p className="work__kicker">{beehiveMeta.kicker}</p>
                  <h3 className="work__title" id="work-stage-beehive-title">
                    {beehiveProject.title}
                  </h3>
                  <p className="work__type">{beehiveProject.type}</p>
                  <ProjectDetails project={beehiveProject} variant="stage" />
                </article>
              </div>

              <div className="work__foot">
                <a className="button button--primary work__cta" href="#contact">
                  Discuss a project
                  <ArrowUpRight />
                </a>
                <span
                  className={`work__hint${hintHidden ? ' is-hidden' : ''}`}
                  aria-hidden={hintHidden ? true : undefined}
                >
                  Scroll for the next project
                  <span className="work__hint-arrow" aria-hidden="true">
                    ↓
                  </span>
                </span>
              </div>
            </div>

            <div className="work__plates">
              <div className="work__plate-stack">
                <div
                  ref={(node) => {
                    plateRefs.current[0] = node
                  }}
                  className="work__plate work__plate--school"
                  {...panelA11y(0)}
                >
                  <PlateFigure project={schoolProject} variant="stage" />
                </div>
                <div
                  ref={(node) => {
                    plateRefs.current[1] = node
                  }}
                  className="work__plate work__plate--beehive"
                  data-work="plate-b"
                  {...panelA11y(1)}
                >
                  <span className="work__sheet-edge" aria-hidden="true" data-work="edge" />
                  <PlateFigure project={beehiveProject} variant="stage" />
                </div>
              </div>
            </div>
          </div>

          <div className="work__handoff" aria-hidden="true" data-work="handoff" />
        </div>
      </div>

      <div className="work__static">
        <div className="container work-archive">
          {projectList.map((project, index) => {
            const meta = metaFor(project)
            const reversed = index % 2 === 1

            return (
              <article
                key={project.id}
                className={`work-entry${reversed ? ' work-entry--reverse' : ''}`}
                aria-labelledby={`project-${project.id}-title`}
              >
                <div className="work-entry__figure">
                  <PlateFigure project={project} variant="archive" />
                </div>

                <div className="work-entry__body">
                  <p className="work__kicker">{meta.kicker}</p>
                  <h3 className="work__title" id={`project-${project.id}-title`}>
                    {project.title}
                  </h3>
                  <p className="work__type">{project.type}</p>
                  <ProjectDetails project={project} variant="archive" />
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
