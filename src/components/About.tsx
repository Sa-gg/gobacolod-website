import logoMarkSrc from '../assets/brand/gobacolod-mark.png'
import { principles } from '../data/site'
import './About.css'

function BrandPoster() {
  return (
    <div
      className="about__poster"
      role="img"
      aria-label="GoBacolod logo mark on a sage blueprint panel with coordinates for Bacolod, Philippines: 10.6765 degrees north, 122.9509 degrees east."
    >
      <div className="about__poster-coords" aria-hidden="true">
        <span>10.6765° N</span>
        <span>122.9509° E</span>
      </div>

      <img
        className="about__poster-mark"
        src={logoMarkSrc}
        alt=""
        width={186}
        height={240}
        draggable={false}
        aria-hidden="true"
      />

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
