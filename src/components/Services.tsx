import { useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { services } from '../data/site'
import { ArrowUpRight } from './Icons'
import { ServiceSchematic } from './ServiceSchematic'
import './Services.css'

const pad = (value: number) => String(value).padStart(2, '0')

export function Services() {
  const [activeIndex, setActiveIndex] = useState(0)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const activeService = services[activeIndex]

  const selectTab = (index: number, moveFocus = false) => {
    const nextIndex = (index + services.length) % services.length
    setActiveIndex(nextIndex)
    if (moveFocus) tabRefs.current[nextIndex]?.focus()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number

    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        nextIndex = index + 1
        break
      case 'ArrowUp':
      case 'ArrowLeft':
        nextIndex = index - 1
        break
      case 'Home':
        nextIndex = 0
        break
      case 'End':
        nextIndex = services.length - 1
        break
      default:
        return
    }

    event.preventDefault()
    selectTab(nextIndex, true)
  }

  return (
    <section className="section services" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head services__head">
          <h2 className="section-title section-head__title" id="services-title">
            Systems built around the work you do.
          </h2>
          <div className="section-head__aside services__intro">
            <p className="lead">
              From a first internal tool to a full operations platform, we handle the whole build:
              understanding the problem, designing the system, developing it, and supporting it
              after launch.
            </p>
            <a className="text-link" href="#contact">
              Not sure where to start? Describe the problem
            </a>
          </div>
        </div>

        <div className="services__layout">
          <div
            className="service-tabs"
            role="tablist"
            aria-label="Services"
            aria-orientation="vertical"
          >
            {services.map((service, index) => {
              const isActive = index === activeIndex

              return (
                <button
                  key={service.code}
                  ref={(node) => {
                    tabRefs.current[index] = node
                  }}
                  type="button"
                  role="tab"
                  id={`service-tab-${index}`}
                  className="service-tab"
                  aria-selected={isActive}
                  aria-controls="service-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(event) => handleKeyDown(event, index)}
                >
                  <span className="service-tab__code">{service.code}</span>
                  <span className="service-tab__name">{service.name}</span>
                  <span className="service-tab__marker" aria-hidden="true" />
                </button>
              )
            })}
          </div>

          <div
            key={activeIndex}
            className="service-panel"
            id="service-panel"
            role="tabpanel"
            aria-labelledby={`service-tab-${activeIndex}`}
            tabIndex={0}
          >
            <div className="service-panel__decor" aria-hidden="true">
              <span className="service-panel__crop service-panel__crop--tl" />
              <span className="service-panel__crop service-panel__crop--tr" />
              <span className="service-panel__crop service-panel__crop--bl" />
              <span className="service-panel__crop service-panel__crop--br" />
              <span className="service-panel__ruler" />
              <span className="service-panel__ghost">{activeService.code}</span>
            </div>

            <div className="service-panel__top mono-label">
              <span>Service / {activeService.code}</span>
              <span>
                DWG {activeService.code} / {pad(services.length)}
              </span>
            </div>

            <div className="service-panel__body">
              <div className="service-panel__copy">
                <h3 className="panel-title service-panel__title">{activeService.name}</h3>
                <p className="service-panel__description">{activeService.description}</p>
              </div>

              <ServiceSchematic code={activeService.code} />
            </div>

            <div className="service-panel__details">
              <div>
                <p className="mono-label service-panel__label">Typical deliverables</p>
                <ul className="service-panel__list">
                  {activeService.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="service-panel__fit">
                <p className="mono-label service-panel__label">A good fit when</p>
                <p>{activeService.fit}</p>
              </div>
            </div>

            <div className="service-panel__foot">
              <a className="text-link" href="#contact">
                Talk about this service
                <ArrowUpRight />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
