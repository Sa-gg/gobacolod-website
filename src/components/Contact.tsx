import { useState } from 'react'
import type { FormEvent } from 'react'
import { site, socialLinks } from '../data/site'
import { buildMailtoUrl } from '../lib/mailto'
import { ArrowUpRight } from './Icons'
import './Contact.css'

const startingPoints = [
  'Custom software',
  'Business system or ERP',
  'Web application',
  'Education technology or LMS',
  'Information management system',
  'Automation or integration',
  'Not sure yet',
]

export function Contact() {
  const [status, setStatus] = useState('')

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
      `Your email app should now open with the project brief filled in. If nothing happens, email ${site.email} directly.`,
    )
    window.location.href = buildMailtoUrl(site.email, brief)
  }

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container contact__grid">
        <div className="contact__intro">
          <h2 className="section-title contact__title" id="contact-title">
            Have a problem worth solving?
          </h2>
          <p className="lead contact__lede">
            Let&apos;s discuss how the right digital solution can help your organization.
          </p>

          <div className="contact__direct">
            <p className="mono-label contact__label">Email</p>
            <a className="contact__email" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </div>

          <div className="contact__socials">
            <p className="mono-label contact__label">Elsewhere</p>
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
              Tell us what is slowing things down, who it affects, and what you have already tried.
              A paragraph is enough to start.
            </p>
          </div>
        </div>

        <div className="brief-panel">
          <span className="brief-panel__crop" aria-hidden="true" />

          <div className="brief-panel__head">
            <p className="mono-label brief-panel__doc">Project brief</p>
            <p className="mono-label brief-panel__plate" aria-hidden="true">
              GB–C–01
            </p>
            <p className="mono-label brief-panel__meta">* Required</p>
          </div>

          <h3 className="brief-panel__title">Tell us what you&apos;re working on.</h3>

          <form className="brief-form" onSubmit={handleSubmit}>
            <div className="brief-form__row">
              <div className="field">
                <label htmlFor="name">
                  <span className="field__index" aria-hidden="true">
                    01
                  </span>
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
                <label htmlFor="organization">
                  <span className="field__index" aria-hidden="true">
                    02
                  </span>
                  Organization <span>(optional)</span>
                </label>
                <input
                  id="organization"
                  name="organization"
                  type="text"
                  autoComplete="organization"
                  placeholder="Company, school, NGO, agency"
                />
              </div>
            </div>

            <div className="brief-form__row">
              <div className="field">
                <label htmlFor="email">
                  <span className="field__index" aria-hidden="true">
                    03
                  </span>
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
                <label htmlFor="interest">
                  <span className="field__index" aria-hidden="true">
                    04
                  </span>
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
              <label htmlFor="message">
                <span className="field__index" aria-hidden="true">
                  05
                </span>
                What are you trying to solve? *
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="The process that is slowing you down, the system that no longer fits, or the outcome you need."
                required
              />
            </div>

            <button
              className="button button--primary button--block brief-form__submit"
              type="submit"
              aria-describedby="brief-form-note"
            >
              Send project brief
              <ArrowUpRight />
            </button>

            <p className="brief-form__note" id="brief-form-note">
              This form opens your email app with the details filled in. Nothing is sent or stored
              on this website.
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
