import { sectors } from '../data/site'
import './Industries.css'

export function Industries() {
  return (
    <section className="section industries" id="industries" aria-labelledby="industries-title">
      <div className="container">
        <div className="industries__head">
          <h2 className="section-title industries__title" id="industries-title">
            Built for organizations with real operations.
          </h2>
          <p className="industries__intro">
            We work with organizations where the work is real: customers to serve, students to
            support, communities to reach, and services to deliver.
          </p>
        </div>

        <ul className="sector-grid">
          {sectors.map((sector) => (
            <li className="sector" key={sector.code}>
              <div className="sector__top">
                <span className="mono-label sector__code">{sector.code}</span>
                <span className="mono-label sector__short">{sector.shortLabel}</span>
              </div>

              <h3 className="sector__title">{sector.title}</h3>
              <p className="sector__description">{sector.description}</p>

              <p className="mono-label sector__label">Common systems</p>
              <ul className="sector__systems">
                {sector.systems.map((system) => (
                  <li key={system}>{system}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
