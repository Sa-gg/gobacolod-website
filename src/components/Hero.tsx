import { site } from '../data/site'
import { useBacolodTime } from '../hooks/useBacolodTime'
import { Blueprint } from './Blueprint'
import { ArrowUpRight } from './Icons'
import './Hero.css'

export function Hero() {
  const time = useBacolodTime()

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="hero__meta">
            <span className="hero__meta-place">Bacolod, Philippines</span>
            <span>
              Local time <time>{time}</time>
            </span>
          </p>

          <h1 className="hero__title" id="hero-title">
            <span className="hero__line">
              <span>Technology</span>
            </span>
            <span className="hero__line hero__line--indent-one">
              <span>built around</span>
            </span>
            <span className="hero__line">
              <span>the way</span>
            </span>
            <span className="hero__line hero__line--indent-two">
              <span>you work.</span>
            </span>
          </h1>

          <p className="lead hero__lede">
            We design and develop digital systems that help businesses, schools, NGOs, and public
            institutions simplify operations, manage information, and move forward.
          </p>

          <div className="hero__actions">
            <a className="button button--primary" href="#contact">
              Discuss a project
              <ArrowUpRight />
            </a>
            <a className="button button--outline" href="#services">
              Explore our services
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <Blueprint />
        </div>
      </div>
      <span className="visually-hidden">{site.tagline}</span>
    </section>
  )
}
