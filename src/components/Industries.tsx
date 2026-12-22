import { sectors, site } from '../data/site'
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
          {sectors.map((sector, index) => (
            <li className="sector" key={sector.code}>
              <p className="mono-label sector__station" aria-hidden="true">
                ST. {String(index + 1).padStart(2, '0')}
              </p>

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

        <div className="industries__ruler" aria-hidden="true">
          <span className="industries__ruler-label">
            {site.coordinates.lat}, {site.coordinates.lng}
          </span>
          <span className="industries__ruler-label">Bacolod, Philippines</span>
        </div>
      </div>
    </section>
  )
}
