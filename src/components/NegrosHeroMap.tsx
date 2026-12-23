import logoMarkSrc from '../assets/brand/gobacolod-mark.png'
import {
  ADMIN_BOUNDARY,
  BACOLOD,
  BATHYMETRY,
  CONTEXT_ISLANDS,
  LAND_CONTOURS,
  NEGROS_FRAME,
  NEGROS_LAND,
} from '../data/negrosMap'
import { site } from '../data/site'
import './NegrosHeroMap.css'

const MAP_LABEL =
  'Map of Negros Island in the Philippines, with a pin on Bacolod, where GoBacolod is based.'

const round = (value: number) => Number(value.toFixed(2))

/** Same equirectangular projection the geometry was generated with. */
const projectX = (lon: number) =>
  (lon - NEGROS_FRAME.lon0) * NEGROS_FRAME.scale * NEGROS_FRAME.kx
const projectY = (lat: number) => (NEGROS_FRAME.lat1 - lat) * NEGROS_FRAME.scale

// Half-degree graticule: 122°E–124°E and 9°N–11°N.
const LON_LINES = [122, 122.5, 123, 123.5, 124].map((lon) => ({
  lon,
  x: round(projectX(lon)),
}))
const LAT_LINES = [11, 10.5, 10, 9.5, 9].map((lat) => ({
  lat,
  y: round(projectY(lat)),
}))

// Micro labels only for the lines named in the copy deck (10.5°N, 10°N,
// 9.5°N, 9°N, 123°E, 123.5°E). Lat labels sit just above their parallel.
const LAT_LABELS = LAT_LINES.filter(({ lat }) => lat <= 10.5).map(({ lat, y }) => ({
  text: `${lat}°N`,
  y: round(y - 3.4),
}))
const LON_LABELS = LON_LINES.filter(({ lon }) => lon === 123 || lon === 123.5).map(
  ({ lon, x }) => ({
    text: `${lon}°E`,
    x,
  }),
)

// Deepest first; the opaque land fill drawn afterwards covers any overlap.
const BATHY_ORDER = ['-3000', '-2000', '-1000', '-500', '-100'] as const
const CONTOUR_ORDER = ['500', '1000', '1500', '2000'] as const

// Kanlaon peak (10.4117°N, 123.1317°E) projected onto the sheet.
const KANLAON = { x: round(projectX(123.1317)), y: round(projectY(10.4117)) }

/**
 * Bacolod datum pin (254.54, 131.09). The callout card is an HTML layer at
 * left 55.77% / top 17.176% (≈ x 290, y 90 in map units); the leader runs from
 * the pin centre to (310, 113), sliding under the card's orange rule so its
 * tail is always covered, including the stacked-coordinate card at narrow widths.
 */
const LEADER_DX = round(310 - BACOLOD.x)
const LEADER_DY = round(113 - BACOLOD.y)

// The camera zoom pivots on Bacolod: 254.54 / 520 = 48.95%, 131.09 / 524 = 25.02%
// (set on .negromap__map in NegrosHeroMap.css).

const LAND_LABELS = [
  { name: 'PANAY', x: 126, y: 90 },
  { name: 'GUIMARAS', x: 184, y: 162, tight: true },
  { name: 'CEBU', x: 464, y: 166 },
  { name: 'BOHOL', x: 475, y: 324 },
  { name: 'SIQUIJOR', x: 397, y: 507 },
]

const WATER_LABELS = [
  { name: 'VISAYAN SEA', x: 346, y: 42 },
  { name: 'PANAY GULF', x: 100, y: 250 },
  { name: 'SULU SEA', x: 88, y: 408 },
  { name: 'BOHOL SEA', x: 475, y: 511 },
]

/**
 * Survey Sheet GB–M–01 "Ink Island": Negros Island built from the generated
 * Natural Earth / NOAA ETOPO geometry in src/data/negrosMap.ts.
 *
 * Pure inline SVG + HTML bars/callout. All copy inside is decorative
 * (aria-hidden); the figure exposes one role="img" label. CSS owns the final
 * static design; Hero.tsx adds the GSAP intro and camera hooks.
 */
export function NegrosHeroMap() {
  return (
    <figure className="negromap" role="img" aria-label={MAP_LABEL}>
      <div className="negromap__sheet" aria-hidden="true">
        <div className="negromap__bar negromap__bar--top">
          <span className="negromap__bar-label">NEGROS ISLAND · VISAYAS</span>
          <span className="negromap__bar-side">PHILIPPINES</span>
        </div>

        <div className="negromap__body">
          <div className="negromap__grid" />

          <div className="negromap__map">
            <svg
              className="negromap__svg"
              viewBox={`0 0 ${NEGROS_FRAME.viewW} ${NEGROS_FRAME.viewH}`}
              preserveAspectRatio="xMidYMid meet"
              aria-hidden="true"
              focusable="false"
            >
              <defs>
                <clipPath id="negros-land-clip">
                  <path d={NEGROS_LAND} />
                </clipPath>
              </defs>

              {/* Half-degree graticule */}
              <g className="negromap__graticule">
                {LON_LINES.map(({ lon, x }) => (
                  <line key={`lon-${lon}`} x1={x} y1="0" x2={x} y2={NEGROS_FRAME.viewH} />
                ))}
                {LAT_LINES.map(({ lat, y }) => (
                  <line key={`lat-${lat}`} x1="0" y1={y} x2={NEGROS_FRAME.viewW} y2={y} />
                ))}
              </g>

              {/* ETOPO 2022 bathymetry (−100 / −500 dashed, deeper levels solid) */}
              <g className="negromap__bathy">
                {BATHY_ORDER.map((level) => (
                  <path
                    key={level}
                    className={`negromap__bathy-line negromap__bathy-line--${level.slice(1)}`}
                    d={BATHYMETRY[level]}
                  />
                ))}
              </g>

              {/* Neighbouring Visayan islands */}
              <g className="negromap__context">
                {CONTEXT_ISLANDS.map((d, index) => (
                  <path key={index} className="negromap__context-island" d={d} />
                ))}
              </g>

              {/* Negros: solid ink fill */}
              <path className="negromap__land" d={NEGROS_LAND} />

              {/* Paper contour engraving + provincial boundary, clipped to the coast */}
              <g clipPath="url(#negros-land-clip)">
                {CONTOUR_ORDER.map((level) => (
                  <path
                    key={level}
                    className={`negromap__contour negromap__contour--${level}`}
                    d={LAND_CONTOURS[level]}
                  />
                ))}
                <path className="negromap__admin" d={ADMIN_BOUNDARY} />
              </g>

              {/* Duplicate stroke-only coast: drawn on load with DrawSVG */}
              <path className="negromap__coast-draw" d={NEGROS_LAND} />

              {/* Labels */}
              <g className="negromap__labels">
                <text className="negromap__label-island" x="230" y="382" textAnchor="middle">
                  NEGROS
                </text>
                <text className="negromap__label-sub" x="230" y="402" textAnchor="middle">
                  ISLAND
                </text>

                {LAND_LABELS.map(({ name, x, y, tight }) => (
                  <text
                    key={name}
                    className={`negromap__label negromap__label--${name.toLowerCase()}${tight ? ' negromap__label--tight' : ''}`}
                    x={x}
                    y={y}
                    textAnchor="middle"
                  >
                    {name}
                  </text>
                ))}

                {WATER_LABELS.map(({ name, x, y }) => (
                  <text
                    key={name}
                    className="negromap__label negromap__label--water"
                    x={x}
                    y={y}
                    textAnchor="middle"
                  >
                    {name}
                  </text>
                ))}

                <text
                  className="negromap__label negromap__label--water"
                  textAnchor="middle"
                  transform="translate(338.7 298) rotate(105.57)"
                >
                  TAÑON STRAIT
                </text>

                {/* Kanlaon peak marker (no elevation figure) */}
                <path
                  className="negromap__peak"
                  d={`M${KANLAON.x} ${round(KANLAON.y - 4.2)} L${round(KANLAON.x + 4.6)} ${round(KANLAON.y + 2.6)} H${round(KANLAON.x - 4.6)} Z`}
                />
                <path
                  className="negromap__peak-core"
                  d={`M${KANLAON.x} ${round(KANLAON.y - 1.6)} L${round(KANLAON.x + 2)} ${round(KANLAON.y + 1.7)} H${round(KANLAON.x - 2)} Z`}
                />
                <text
                  className="negromap__label negromap__label--peak"
                  x={round(KANLAON.x - 8)}
                  y={round(KANLAON.y + 3)}
                  textAnchor="end"
                >
                  KANLAON
                </text>

                {/* Graticule degree micro labels */}
                {LAT_LABELS.map(({ text, y }) => (
                  <text key={text} className="negromap__grat-label" x="7" y={y}>
                    {text}
                  </text>
                ))}
                {LON_LABELS.map(({ text, x }) => (
                  <text
                    key={text}
                    className="negromap__grat-label"
                    x={x}
                    y="12.5"
                    textAnchor="middle"
                  >
                    {text}
                  </text>
                ))}
              </g>

              {/* Bacolod datum pin: leader, concentric rings, datum arm, orange core */}
              <g className="negromap__datum" transform={`translate(${BACOLOD.x} ${BACOLOD.y})`}>
                <path
                  className="negromap__leader"
                  d={`M0 0 L${LEADER_DX} ${LEADER_DY}`}
                />

                <g className="negromap__datum-rings">
                  <circle className="negromap__ring negromap__ring--outer" r="34" />
                  <circle className="negromap__ring negromap__ring--mid" r="24" />
                  <circle className="negromap__ring negromap__ring--inner" r="15" />
                  <path className="negromap__arm" d="M-72 0 H-35" />
                  <path className="negromap__arm-tick" d="M-72 -4.8 V4.8" />
                  <path className="negromap__arm-arrow" d="M-56 -3.8 L-52.2 0 L-56 3.8" />
                </g>

                <g className="negromap__datum-core">
                  <circle className="negromap__pin-knockout" r="9.6" />
                  <circle className="negromap__pin-core" r="5.5" />
                </g>
              </g>
            </svg>

            {/* Paper callout card: crisp HTML type at every sheet width */}
            <div className="negromap__callout">
              <span className="negromap__callout-title">BACOLOD</span>
              <span className="negromap__callout-coords">
                <span>{site.coordinates.lat}</span>
                <span className="negromap__callout-sep"> · </span>
                <span>{site.coordinates.lng}</span>
              </span>
            </div>
          </div>
        </div>

        <div className="negromap__bar negromap__bar--bottom">
          <span className="negromap__bar-label">BACOLOD · NEGROS OCCIDENTAL</span>
          <span className="negromap__bar-credit">NATURAL EARTH · NOAA ETOPO 2022</span>
        </div>
      </div>

      <span className="negromap__crops" aria-hidden="true" />

      <div className="negromap__tile" aria-hidden="true">
        <img
          className="negromap__mark"
          src={logoMarkSrc}
          alt=""
          aria-hidden="true"
          width={186}
          height={240}
          draggable={false}
        />
      </div>
    </figure>
  )
}
