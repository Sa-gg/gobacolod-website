import { useRef } from 'react'
import { fieldNotes } from '../data/site'
import { DESKTOP_SCROLL, MOTION_OK } from '../motion/queries'
import { gsap, useGSAP } from '../motion/gsap'
import './FieldNoteRibbon.css'

// Four repeats of the nine phrases keep the track wider than 2560px even after
// the 5% leftward drift, so no gap can open on wide displays.
const groupCount = 4

/**
 * Decorative field-note band between Services and Industries. Scroll only
 * nudges the strip sideways (scrubbed, no loop). Hidden from assistive tech;
 * the same ideas live in the page copy.
 */
export function FieldNoteRibbon() {
  const bandRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const band = bandRef.current
      const track = trackRef.current
      if (!band || !track) return

      const mm = gsap.matchMedia()
      mm.add({ motion: MOTION_OK, desktop: DESKTOP_SCROLL }, (context) => {
        const { motion, desktop } = context.conditions as { motion: boolean; desktop: boolean }
        if (!motion || !desktop) return

        gsap.fromTo(
          track,
          { xPercent: 0 },
          {
            xPercent: -5,
            ease: 'none',
            scrollTrigger: {
              trigger: band,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        )
      })

      return () => mm.revert()
    },
    { scope: bandRef },
  )

  return (
    <div ref={bandRef} className="field-note-ribbon" aria-hidden="true">
      <div ref={trackRef} className="field-note-ribbon__track">
        {Array.from({ length: groupCount }, (_, groupIndex) => (
          <div className="field-note-ribbon__group" key={groupIndex}>
            {fieldNotes.map((phrase) => (
              <span className="field-note-ribbon__item" key={phrase}>
                <span className="field-note-ribbon__mark" />
                {phrase}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
