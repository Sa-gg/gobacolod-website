import logoMarkSrc from '../assets/brand/gobacolod-mark.png'
import './Blueprint.css'

type BlueprintNodeProps = {
  position: 'people' | 'records' | 'interfaces' | 'insight'
  code: string
  title: string
  meta: string
}

function BlueprintNode({ position, code, title, meta }: BlueprintNodeProps) {
  return (
    <div className={`blueprint__node blueprint__node--${position}`}>
      <span className="blueprint__node-code">{code}</span>
      <strong className="blueprint__node-title">{title}</strong>
      <span className="blueprint__node-meta">{meta}</span>
    </div>
  )
}

/**
 * Hero illustration: a schematic of how GoBacolod frames an organization's
 * system. Entirely typographic and vector — no fake analytics or mock brand UI.
 */
export function Blueprint() {
  return (
    <figure
      className="blueprint"
      role="img"
      aria-label="System map: people and records feed into workflows, which connect to interfaces and insight. Built around how you work, rooted in Bacolod."
    >
      <div className="blueprint__tile" aria-hidden="true">
        <img
          className="blueprint__mark"
          src={logoMarkSrc}
          alt=""
          width={186}
          height={240}
          draggable={false}
        />
      </div>

      <div className="blueprint__panel" aria-hidden="true">
        <div className="blueprint__bar blueprint__bar--top">
          <span>System map</span>
          <span>ORG / 01</span>
        </div>

        <div className="blueprint__canvas">
          <span className="blueprint__wire blueprint__wire--people-l" aria-hidden="true" />
          <span className="blueprint__wire blueprint__wire--people-s" aria-hidden="true" />
          <span className="blueprint__wire blueprint__wire--records-l" aria-hidden="true" />
          <span className="blueprint__wire blueprint__wire--records-s" aria-hidden="true" />
          <span className="blueprint__wire blueprint__wire--interfaces-l" aria-hidden="true" />
          <span className="blueprint__wire blueprint__wire--interfaces-s" aria-hidden="true" />
          <span className="blueprint__wire blueprint__wire--insight-l" aria-hidden="true" />
          <span className="blueprint__wire blueprint__wire--insight-s" aria-hidden="true" />

          <BlueprintNode position="people" code="01" title="People" meta="roles & access" />
          <BlueprintNode position="records" code="02" title="Records" meta="shared data" />

          <div className="blueprint__core">
            <span className="blueprint__core-label">Workflows</span>
            <strong className="blueprint__core-title">How work moves</strong>
          </div>

          <BlueprintNode
            position="interfaces"
            code="03"
            title="Interfaces"
            meta="web & mobile"
          />
          <BlueprintNode position="insight" code="04" title="Insight" meta="decisions" />
        </div>

        <div className="blueprint__bar blueprint__bar--foot">
          <span>Built around how you work</span>
          <span>GB / 2026</span>
        </div>
      </div>

      <div className="blueprint__coords" aria-hidden="true">
        <span className="blueprint__coords-label">Bacolod, PH</span>
        <span className="blueprint__coords-value">
          10.6765° N
          <br />
          122.9509° E
        </span>
      </div>
    </figure>
  )
}
