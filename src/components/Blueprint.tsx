import logoMarkSrc from '../assets/brand/gobacolod-mark.png'
import { site } from '../data/site'
import './Blueprint.css'

type NodePosition = 'people' | 'records' | 'interfaces' | 'insight'

type AtlasNode = {
  position: NodePosition
  code: string
  title: string
  meta: string
  x: number
  y: number
}

/** The atlas canvas is a fixed 420 x 300 drawing; CSS scales it uniformly. */
const NODE_WIDTH = 156
const NODE_HEIGHT = 72

const NODES: AtlasNode[] = [
  { position: 'people', code: '01', title: 'People', meta: 'roles & access', x: 6, y: 4 },
  { position: 'records', code: '02', title: 'Records', meta: 'shared data', x: 258, y: 4 },
  { position: 'interfaces', code: '03', title: 'Interfaces', meta: 'web & mobile', x: 6, y: 224 },
  { position: 'insight', code: '04', title: 'Insight', meta: 'decisions', x: 258, y: 224 },
]

/** Radius ticks along the vertical construction axis, centred on the core. */
const AXIS_TICKS = [6, 18, 30, 42, 54, 66, 78, 90, 102, 198, 210, 222, 234, 246, 258, 270, 282, 294]

/** Divisions for the coords-plate ruler strip (viewBox 0 0 120 7). */
const RULER_TICKS = Array.from({ length: 25 }, (_, index) => index * 5)

const ZONE_COLUMNS = ['a', 'b', 'c', 'd'] as const
const ZONE_ROWS = ['z1', 'z2', 'z3', 'z4'] as const

function AtlasNodeBlock({ position, code, title, meta, x, y }: AtlasNode) {
  return (
    <g className={`blueprint__node blueprint__node--${position}`}>
      <rect
        className="blueprint__node-bg"
        x={x}
        y={y}
        width={NODE_WIDTH}
        height={NODE_HEIGHT}
        rx="4"
      />
      <path className="blueprint__node-tick" d={`M${x + 142} ${y + 8}h5v5`} />
      <text className="blueprint__node-code" x={x + 15} y={y + 20}>
        {code}
      </text>
      <text className="blueprint__node-title" x={x + 15} y={y + 43}>
        {title}
      </text>
      <text className="blueprint__node-meta" x={x + 15} y={y + 61}>
        {meta}
      </text>
    </g>
  )
}

/**
 * Hero illustration — the "System Atlas": an engraved ink sheet with an inline
 * SVG schematic of how GoBacolod frames an organization's system. No fake
 * analytics, invented metrics, or mock product UI.
 *
 * The direct children `.blueprint__tile`, `.blueprint__panel`, and
 * `.blueprint__coords` are hooks for Hero.css and src/styles/parallax.css.
 */
export function Blueprint() {
  return (
    <figure
      className="blueprint"
      role="img"
      aria-label="System map: people and records feed into workflows, which connect to interfaces and insight; review loops back into workflows. Built around how you work, rooted in Bacolod."
    >
      <div className="blueprint__tile" aria-hidden="true">
        <img
          className="blueprint__mark"
          src={logoMarkSrc}
          alt=""
          aria-hidden="true"
          width={186}
          height={240}
          draggable={false}
        />
      </div>

      <div className="blueprint__panel" aria-hidden="true">
        <div className="blueprint__bar blueprint__bar--top">
          <span>System map</span>
          <span className="blueprint__bar-group">
            <span>ORG / 01</span>
            <svg
              className="blueprint__reg"
              viewBox="0 0 16 16"
              aria-hidden="true"
              focusable="false"
            >
              <circle className="blueprint__reg-ring" cx="8" cy="8" r="5.25" />
              <path className="blueprint__reg-cross" d="M8 0.5v3.5M8 12v3.5M0.5 8H4M12 8h3.5" />
              <circle className="blueprint__reg-dot" cx="8" cy="8" r="1.5" />
            </svg>
          </span>
        </div>

        <div className="blueprint__canvas">
          <svg
            className="blueprint__svg"
            viewBox="0 0 420 300"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
            focusable="false"
          >
            {/* Compass sweep and radius axis centred on the workflows core */}
            <g className="blueprint__construction">
              <circle cx="210" cy="150" r="192" />
              <circle cx="210" cy="150" r="146" />
              <circle cx="210" cy="150" r="100" />
              <path className="blueprint__construction-axis" d="M210 0V300" />
              <path
                className="blueprint__construction-ticks"
                d={AXIS_TICKS.map((tick) => `M206.5 ${tick}h7`).join(' ')}
              />
            </g>

            {/* Orthogonal signal wires: rounded elbows, mid-run arrowheads */}
            <g className="blueprint__wire blueprint__wire--people">
              <path
                className="blueprint__wire-line"
                d="M 162 40 H 174 A 6 6 0 0 1 180 46 V 114"
              />
              <path className="blueprint__wire-tick" d="M 180 92 L 175.5 82 H 184.5 Z" />
              <circle className="blueprint__port" cx="162" cy="40" r="2.6" />
            </g>

            <g className="blueprint__wire blueprint__wire--records">
              <path
                className="blueprint__wire-line"
                d="M 258 40 H 246 A 6 6 0 0 0 240 46 V 114"
              />
              <path className="blueprint__wire-tick" d="M 240 92 L 235.5 82 H 244.5 Z" />
              <circle className="blueprint__port" cx="258" cy="40" r="2.6" />
            </g>

            <g className="blueprint__wire blueprint__wire--interfaces">
              <path
                className="blueprint__wire-line"
                d="M 180 186 V 254 A 6 6 0 0 1 174 260 H 162"
              />
              <path className="blueprint__wire-tick" d="M 180 232 L 175.5 222 H 184.5 Z" />
              <circle className="blueprint__port" cx="162" cy="260" r="2.6" />
            </g>

            <g className="blueprint__wire blueprint__wire--insight">
              <path
                className="blueprint__wire-line"
                d="M 240 186 V 254 A 6 6 0 0 0 246 260 H 258"
              />
              <path className="blueprint__wire-tick" d="M 240 232 L 235.5 222 H 244.5 Z" />
              <circle className="blueprint__port" cx="258" cy="260" r="2.6" />
            </g>

            {/* Dashed feedback loop: Insight returns to the workflows core */}
            <g className="blueprint__wire blueprint__wire--feedback">
              <path
                className="blueprint__wire-line"
                d="M 372 224 V 156 A 6 6 0 0 0 366 150 H 324"
              />
              <path className="blueprint__wire-tick" d="M 372 172 L 367.5 182 H 376.5 Z" />
              <circle className="blueprint__port" cx="372" cy="224" r="2.6" />
              <text className="blueprint__loop-label" x="362" y="205" textAnchor="end">
                REVIEW
              </text>
            </g>

            {/* Engraved node blocks */}
            {NODES.map((node) => (
              <AtlasNodeBlock key={node.position} {...node} />
            ))}

            {/* Orange workflows core */}
            <g className="blueprint__core">
              <rect className="blueprint__core-bg" x="96" y="114" width="228" height="72" rx="4" />
              <path className="blueprint__core-tick" d="M303 130h10M308 125v10" />
              <text className="blueprint__core-label" x="118" y="139">
                WORKFLOWS
              </text>
              <text className="blueprint__core-title" x="118" y="166">
                How work moves
              </text>
            </g>
          </svg>
        </div>

        <div className="blueprint__bar blueprint__bar--foot">
          <span>Built around how you work</span>
          <span>GB / 2026</span>
        </div>

        {ZONE_COLUMNS.map((key) => (
          <span key={key} className={`blueprint__zone blueprint__zone--${key}`}>
            {key.toUpperCase()}
          </span>
        ))}
        {ZONE_ROWS.map((key, index) => (
          <span key={key} className={`blueprint__zone blueprint__zone--${key}`}>
            {index + 1}
          </span>
        ))}

        <span className="blueprint__note">Diagrammatic — not to scale</span>
      </div>

      <div className="blueprint__coords" aria-hidden="true">
        <div className="blueprint__coords-head">
          <span className="blueprint__coords-label">Bacolod, PH</span>
          <svg
            className="blueprint__coords-locator"
            viewBox="0 0 16 16"
            aria-hidden="true"
            focusable="false"
          >
            <circle className="blueprint__locator-ring" cx="8" cy="8" r="4.25" />
            <path
              className="blueprint__locator-cross"
              d="M8 0.75V3.75M8 12.25V15.25M0.75 8H3.75M12.25 8H15.25"
            />
            <circle className="blueprint__locator-dot" cx="8" cy="8" r="1.15" />
          </svg>
        </div>

        <span className="blueprint__coords-value">
          {site.coordinates.lat}
          <br />
          {site.coordinates.lng}
        </span>

        <svg
          className="blueprint__coords-ruler"
          viewBox="0 0 120 7"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M 0 6.5 H 120" />
          <path
            d={RULER_TICKS.map((x) => `M ${x} 6.5 V ${x % 25 === 0 ? 0.5 : 3.5}`).join(' ')}
          />
        </svg>
      </div>
    </figure>
  )
}
