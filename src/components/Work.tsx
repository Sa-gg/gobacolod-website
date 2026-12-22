import type { ReactNode } from 'react'
import { featuredProject, projects, secondaryProjects } from '../data/site'
import type { Project } from '../data/site'
import { ArrowUpRight } from './Icons'
import './Work.css'

const totalProjects = String(projects.length).padStart(2, '0')

function ProjectVisual({ project, plateRole }: { project: Project; plateRole: string }) {
  return (
    <figure className={`project-visual project-visual--${project.id}`}>
      <div className="project-visual__plate-header">
        <span>
          Plate {project.index} / {plateRole}
        </span>
        <span>GB–W–{project.index}</span>
      </div>
      <div className="project-visual__mat">
        <div className="project-visual__viewport">
          <img
            src={project.image}
            alt={project.imageAlt}
            width={1440}
            height={900}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
      <figcaption className="project-visual__caption">
        <span>{project.caption}</span>
        <span>
          {project.index} / {totalProjects}
        </span>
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
  const hasActions = Boolean(project.liveUrl || project.sourceUrl)

  return (
    <>
      <p className="work__description">{project.description}</p>

      {project.modules && project.modules.length > 0 ? (
        <ul className="work__modules" aria-label={`${project.title} modules`}>
          {project.modules.map((module, index) => (
            <li key={module.name}>
              <span className="work__module-index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="work__module-name">{module.name}</span>
              <span className="work__module-role">{module.role}</span>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="work__highlights" aria-label={`${project.title} highlights`}>
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      )}

      <div className="work__meta">
        <span className="mono-label">Built with</span>
        <p className="work__tech">{project.tech.join(' / ')}</p>
      </div>

      {project.status && (
        <div className="work__status">
          <div className="work__status-head">
            <span className="work__status-mark" aria-hidden="true" />
            <span className="mono-label work__status-label">Status</span>
          </div>
          <p className="work__status-text">{project.status}</p>
        </div>
      )}

      {hasActions && (
        <div className="work__actions">
          {project.liveUrl && (
            <ExternalLink href={project.liveUrl} withIcon>
              {project.liveLabel ?? 'Open live app'}
            </ExternalLink>
          )}
          {project.sourceUrl && (
            <ExternalLink href={project.sourceUrl}>View source</ExternalLink>
          )}
        </div>
      )}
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
              Two real systems built by GoBacolod — a school ERP suite for public junior high
              schools and a restaurant operations platform.
            </p>
          </div>
        </div>

        <article className="work-feature" aria-labelledby="project-school-erp-title">
          <div className="work-feature__visual">
            <ProjectVisual project={featuredProject} plateRole="Featured build" />
          </div>

          <div className="work-feature__content">
            <p className="mono-label work__kicker">Featured build / {featuredProject.index}</p>
            <h3 className="work-feature__title" id="project-school-erp-title">
              {featuredProject.title}
            </h3>
            <p className="work-feature__type">{featuredProject.type}</p>
            <ProjectDetails project={featuredProject} />
          </div>
        </article>

        <div className="work-list">
          {secondaryProjects.map((project, index) => (
            <article
              className={`work-item${index % 2 === 0 ? ' work-item--reverse' : ''}`}
              key={project.id}
              aria-labelledby={`project-${project.id}-title`}
            >
              <div className="work-item__visual">
                <ProjectVisual project={project} plateRole="Selected build" />
              </div>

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
