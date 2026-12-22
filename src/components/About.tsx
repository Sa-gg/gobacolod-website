import logoMarkSrc from '../assets/brand/gobacolod-mark.png'
import { principles, site } from '../data/site'
import { AboutLocator } from './AboutLocator'
import './About.css'

function BrandPoster() {
  const { lat, lng } = site.coordinates

  return (
    <div
      className="about__poster"
      role="img"
      aria-label={`Survey sheet poster: the GoBacolod logo mark beside a locator map of Negros Island, Philippines, with a crosshair at Bacolod, ${lat}, ${lng}.`}
    >
      <span className="about__poster-crops" aria-hidden="true" />

      <div className="about__poster-coords" aria-hidden="true">
        <span>{lat}</span>
        <span>{lng}</span>
      </div>

      <div className="about__poster-plate" aria-hidden="true">
        <span className="about__poster-sheet">Survey sheet</span>
        <span className="about__poster-code">
          GB–A / 01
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
        </span>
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

      <p className="about__poster-note" aria-hidden="true">
        Locator — not for navigation
      </p>
      <p className="about__poster-caption mono-label" aria-hidden="true">
        Bacolod, Philippines
      </p>
    </div>
  )
}

export function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__lead">
          <h2 className="about__title" id="about-title">
            <span>Local roots.</span>
            <span>Digital reach.</span>
          </h2>
          <BrandPoster />
        </div>

        <div className="about__content">
          <h3 className="panel-title about__statement">Technology should solve real problems.</h3>

          <p className="about__copy">
            GoBacolod is a software solutions studio based in Bacolod, Philippines. Every
            organization has a different rhythm — how students are enrolled, how stock moves, how
            projects are approved, how services reach citizens. We design and build digital systems
            around that rhythm instead of asking people to squeeze their work into a template.
          </p>

          <p className="about__copy">
            Our name reflects how we work: rooted here, useful anywhere. Whether a client is a few
            streets away or in another region, the goal is the same — software that makes the
            organization clearer, faster, and easier to run.
          </p>

          <ul className="about__principles">
            {principles.map((principle) => (
              <li key={principle.title}>
                <h4>{principle.title}</h4>
                <p>{principle.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
