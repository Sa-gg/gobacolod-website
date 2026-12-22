import type { ReactNode } from 'react'
import { featuredProject, secondaryProjects } from '../data/site'
import type { Project } from '../data/site'
import { ArrowUpRight } from './Icons'
import { MobilitySchematic } from './MobilitySchematic'
import './Work.css'

function ProjectVisual({ project }: { project: Project }) {
  return (
    <figure className={`project-visual project-visual--${project.id}`}>
      <div className="project-visual__mat">
        {project.illustration === 'mobility' ? (
          <MobilitySchematic />
        ) : (
          <img
            src={project.image}
            alt={project.imageAlt ?? ''}
            width={1440}
            height={900}
            loading="lazy"
            decoding="async"
          />
        )}
      </div>
      <figcaption className="project-visual__caption">
        <span>{project.caption}</span>
        <span>{project.index} / 03</span>
      </figcaption>
    </figure>
  )
}

type ExternalLinkProps = {
  href: string
  children: ReactNode
  withIcon?: boolean
}

function ExternalLink({ href, children, withIcon = false }: ExternalLinkProps) {
  return (
    <a className="text-link" href={href} target="_blank" rel="noopener noreferrer">
      {children}
      {withIcon && <ArrowUpRight />}
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  )
}

function ProjectDetails({ project }: { project: Project }) {
  return (
    <>
      <p className="work__description">{project.description}</p>

      <ul className="work__highlights" aria-label={`${project.title} highlights`}>
        {project.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>

      <div className="work__meta">
        <span className="mono-label">Built with</span>
        <p className="work__tech">{project.tech.join(' / ')}</p>
      </div>

      <div className="work__actions">
        <ExternalLink href={project.liveUrl} withIcon>
          Open live {project.id === 'gobacolod' ? 'platform' : 'app'}
        </ExternalLink>
        <ExternalLink href={project.sourceUrl}>View source</ExternalLink>
      </div>
    </>
  )
}

export function Work() {
  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="container">
        <div className="section-head work__head">
          <h2 className="section-title section-head__title" id="work-title">
            Selected work.
          </h2>
          <div className="section-head__aside">
            <p className="lead">
              Three real systems built under the GoBacolod name — for restaurant operations,
              courier logistics, and getting around Bacolod.
            </p>
          </div>
        </div>

        <article className="work-feature" aria-labelledby="project-beehive-title">
          <div className="work-feature__visual">
            <ProjectVisual project={featuredProject} />
          </div>

          <div className="work-feature__content">
            <p className="mono-label work__kicker">Featured build / {featuredProject.index}</p>
            <h3 className="work-feature__title" id="project-beehive-title">
              {featuredProject.title}
            </h3>
            <p className="work-feature__type">{featuredProject.type}</p>
            <ProjectDetails project={featuredProject} />
          </div>
        </article>

        <div className="work-grid">
          {secondaryProjects.map((project) => (
            <article
              className="work-item"
              key={project.id}
              aria-labelledby={`project-${project.id}-title`}
            >
              <ProjectVisual project={project} />

              <div className="work-item__content">
                <div>
                  <p className="mono-label work__kicker">Selected build / {project.index}</p>
                  <h3 className="work-item__title" id={`project-${project.id}-title`}>
                    {project.title}
                  </h3>
                  <p className="work-item__type">{project.type}</p>
                </div>
                <ProjectDetails project={project} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
