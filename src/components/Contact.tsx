import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { site, socialLinks } from '../data/site'
import { buildMailtoUrl } from '../lib/mailto'
import { gsap, ScrollTrigger, useGSAP } from '../motion/gsap'
import { MOTION_OK } from '../motion/queries'
import { ArrowUpRight } from './Icons'
import './Contact.css'

const startingPoints = [
  'Custom software',
  'Business systems or ERP',
  'Web apps or portals',
  'School systems or LMS',
  'Records or document systems',
  'Automation or integrations',
  'Not sure yet',
]

export function Contact() {
  const [status, setStatus] = useState('')
  const sectionRef = useRef<HTMLElement>(null)

  // Gentle one-shot entrance: content stays visible by default and the start
  // state only exists for the duration of the tween fired on enter. Reduced
  // motion never enters the branch, so the section is fully static there.
  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section) return

      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, (context) => {
        const introItems = section.querySelectorAll<HTMLElement>('.contact__intro > *')
        const panel = section.querySelector<HTMLElement>('.brief-panel')

        const runEntrance = () => {
          context.add(() => {
            if (introItems.length) {
              gsap.fromTo(
                introItems,
                { y: 16, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.6,
                  ease: 'expo.out',
                  stagger: 0.05,
                  overwrite: true,
                  clearProps: 'transform,opacity',
                },
              )
            }

            if (panel) {
              gsap.fromTo(
                panel,
                { y: 18, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.65,
                  ease: 'expo.out',
                  overwrite: true,
                  clearProps: 'transform,opacity',
                },
              )
            }
          })
        }

        const trigger = ScrollTrigger.create({
          trigger: section,
          start: 'top 78%',
          once: true,
          onEnter: runEntrance,
        })

        return () => {
          trigger.kill()
        }
      })

      return () => mm.revert()
    },
    { scope: sectionRef },
  )

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const data = new FormData(event.currentTarget)
    const brief = {
      name: String(data.get('name') ?? ''),
      organization: String(data.get('organization') ?? ''),
      email: String(data.get('email') ?? ''),
      interest: String(data.get('interest') ?? ''),
      message: String(data.get('message') ?? ''),
    }

    setStatus(
      `Your email app should now open with your details filled in. If nothing happens, email ${site.email} directly.`,
    )
    window.location.href = buildMailtoUrl(site.email, brief)
  }

  return (
    <section ref={sectionRef} className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container contact__grid">
        <div className="contact__intro">
          <h2 className="section-title contact__title" id="contact-title">
            Let&apos;s talk about your project.
          </h2>
          <p className="lead contact__lede">
            Tell us what you need built, or what isn&apos;t working. A short message is enough to
            start.
          </p>

          <div className="contact__direct">
            <p className="mono-label contact__label">Email</p>
            <a className="contact__email" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </div>

          <div className="contact__socials">
            <p className="mono-label contact__label">Find us online</p>
            <ul className="contact__social-list">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    className="text-link"
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {social.label}
                    <ArrowUpRight />
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="contact__note">
            <p className="mono-label contact__label">A useful first message</p>
            <p>
              What&apos;s slowing things down, who it affects, and what you&apos;ve already tried.
            </p>
          </div>
        </div>

        <div className="brief-panel">
          <span className="brief-panel__crop" aria-hidden="true" />

          <div className="brief-panel__head">
            <p className="mono-label brief-panel__doc">Project details</p>
            <p className="mono-label brief-panel__meta">* Required</p>
          </div>

          <h3 className="brief-panel__title">Tell us what you&apos;re working on.</h3>

          <form className="brief-form" onSubmit={handleSubmit}>
            <div className="brief-form__row">
              <div className="field">
                <label htmlFor="name" data-index="01">
                  Full name *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="organization" data-index="02">
                  Organization <span>(optional)</span>
                </label>
                <input
                  id="organization"
                  name="organization"
                  type="text"
                  autoComplete="organization"
                  placeholder="Company, school, or NGO"
                />
              </div>
            </div>

            <div className="brief-form__row">
              <div className="field">
                <label htmlFor="email" data-index="03">
                  Email *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder="you@organization.org"
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="interest" data-index="04">
                  What do you need help with? *
                </label>
                <select id="interest" name="interest" defaultValue="" required>
                  <option value="" disabled>
                    Choose a starting point
                  </option>
                  {startingPoints.map((point) => (
                    <option key={point} value={point}>
                      {point}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="field">
              <label htmlFor="message" data-index="05">
                What are you trying to solve? *
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="What's slowing you down, or what do you need built?"
                required
              />
            </div>

            <button
              className="button button--primary button--block brief-form__submit"
              type="submit"
              aria-describedby="brief-form-note"
            >
              Open email app to send
              <ArrowUpRight />
            </button>

            <p className="brief-form__note" id="brief-form-note">
              We&apos;ll fill in your message so you can review and send it from your email app.
              Nothing is sent or stored on this website.
            </p>

            <p className="brief-form__status" role="status" aria-live="polite">
              {status}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
