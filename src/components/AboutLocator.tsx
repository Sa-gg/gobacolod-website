/**
 * Negros Island map for the About "Origin Sheet" poster.
 *
 * Reuses the shared, real geometry in `src/data/negrosMap.ts` (Natural Earth
 * 10m land, public domain; NOAA ETOPO 2022 land contours, CC0): the Negros
 * outline, the land contours, Bacolod's coordinates and the context islands
 * that fit whole inside this portrait crop (Guimaras, its small islet and
 * Siquijor).
 *
 * Crop: x 84–440, y 36–516 of the 520 × 524 frame. Label and callout
 * positions below are in those same map units.
 *
 * Purely decorative: every node is `aria-hidden`; the poster wrapper carries
 * the single accessible description (role="img").
 */
import type { CSSProperties } from 'react'
import {
  BACOLOD,
  CONTEXT_ISLANDS,
  LAND_CONTOURS,
  NEGROS_LAND,
} from '../data/negrosMap'

const VIEW = { x: 84, y: 36, w: 356, h: 480 } as const
const VIEW_BOX = `${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`
const LAND_CLIP_ID = 'about-origin-land-clip'

const CONTOUR_LEVELS = ['500', '1000', '1500', '2000'] as const

function pathBounds(d: string) {
  const nums = (d.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number)
  let minX = Infinity
  let maxX = -Infinity
  let minY = Infinity
  let maxY = -Infinity
  for (let i = 0; i + 1 < nums.length; i += 2) {
    minX = Math.min(minX, nums[i])
    maxX = Math.max(maxX, nums[i])
    minY = Math.min(minY, nums[i + 1])
    maxY = Math.max(maxY, nums[i + 1])
  }
  return { minX, maxX, minY, maxY }
}

// Shared context geometry only uses absolute M/L/Z paths. Keep the neighbours
// that sit whole inside this portrait crop with breathing room — Guimaras, its
// small islet and Siquijor — and leave out Panay and the other surrounding
// coasts, which the crop would slice into stray edge fragments.
const FITTED_ISLANDS = CONTEXT_ISLANDS.filter((d) => {
  const b = pathBounds(d)
  return (
    b.minX >= VIEW.x + 8 &&
    b.maxX <= VIEW.x + VIEW.w - 8 &&
    b.minY >= VIEW.y + 8 &&
    b.maxY <= VIEW.y + VIEW.h - 8
  )
})

const pctX = (x: number) => `${(((x - VIEW.x) / VIEW.w) * 100).toFixed(3)}%`
const pctY = (y: number) => `${(((y - VIEW.y) / VIEW.h) * 100).toFixed(3)}%`
const pctFromRight = (x: number) =>
  `${(((VIEW.x + VIEW.w - x) / VIEW.w) * 100).toFixed(3)}%`
const pctFromBottom = (y: number) =>
  `${(((VIEW.y + VIEW.h - y) / VIEW.h) * 100).toFixed(3)}%`

// Callout: "Bacolod" sits in the open sea above Guimaras; an elbow leader runs
// right along its centre line, then drops onto the crosshair axis and stops
// 3 units clear of the pin's top arm (arms reach 20 units from the centre).
const CALLOUT = {
  rightX: 243.5,
  y: 76,
  leaderStartX: 247.5,
  leaderEndY: BACOLOD.y - 23,
} as const
const LEADER_PATH = `M${CALLOUT.leaderStartX} ${CALLOUT.y}H${BACOLOD.x}V${CALLOUT.leaderEndY.toFixed(2)}`

// "Negros Island" stacked over the widest inland stretch of the island.
const ISLAND_LABEL = { x: 283, y: 232 } as const
// "Philippines" baseline-aligned near the bottom-left of the crop, in open
// sea west of the southern tip and clear of Siquijor.
const COUNTRY_LABEL = { x: 88, y: 513 } as const

const LABEL_STYLE: Record<'bacolod' | 'island' | 'country', CSSProperties> = {
  bacolod: { top: pctY(CALLOUT.y), right: pctFromRight(CALLOUT.rightX) },
  island: { top: pctY(ISLAND_LABEL.y), left: pctX(ISLAND_LABEL.x) },
  country: { bottom: pctFromBottom(COUNTRY_LABEL.y), left: pctX(COUNTRY_LABEL.x) },
}

// Four crosshair arms from the disc edge (12.5) out to 20 map units around
// Bacolod. Drawn in absolute map coordinates so the entrance scale tweens
// pivot on the datum itself (GSAP svgOrigin), never drifting off the coast.
const PIN = BACOLOD
const PIN_ARMS = [
  `M${PIN.x - 20} ${PIN.y}H${PIN.x - 12.5}`,
  `M${PIN.x + 20} ${PIN.y}H${PIN.x + 12.5}`,
  `M${PIN.x} ${PIN.y - 20}V${PIN.y - 12.5}`,
  `M${PIN.x} ${PIN.y + 20}V${PIN.y + 12.5}`,
].join('')

export function AboutLocator() {
  return (
    <div className="about__poster-map" aria-hidden="true">
      <svg
        className="about__map"
        viewBox={VIEW_BOX}
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <clipPath id={LAND_CLIP_ID}>
            <path d={NEGROS_LAND} />
          </clipPath>
        </defs>

        <g className="about__map-islands">
          {FITTED_ISLANDS.map((d, index) => (
            <path
              key={index}
              className="about__map-island"
              d={d}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </g>

        <path className="about__map-land" d={NEGROS_LAND} />

        <g className="about__map-contours" clipPath={`url(#${LAND_CLIP_ID})`}>
          {CONTOUR_LEVELS.map((level) => (
            <path
              key={level}
              d={LAND_CONTOURS[level]}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </g>

        <path className="about__map-coast" d={NEGROS_LAND} />
        <path
          className="about__map-leader"
          d={LEADER_PATH}
          vectorEffect="non-scaling-stroke"
        />

        <g className="about__poster-pin">
          <path
            className="about__pin-halo"
            d={PIN_ARMS}
            vectorEffect="non-scaling-stroke"
          />
          <circle
            className="about__pin-disc"
            cx={PIN.x}
            cy={PIN.y}
            r="12.5"
            vectorEffect="non-scaling-stroke"
          />
          <circle
            className="about__pin-ring"
            cx={PIN.x}
            cy={PIN.y}
            r="8.2"
            vectorEffect="non-scaling-stroke"
          />
          <circle className="about__pin-dot" cx={PIN.x} cy={PIN.y} r="2.9" />
          <path
            className="about__pin-arm"
            d={PIN_ARMS}
            vectorEffect="non-scaling-stroke"
          />
        </g>
      </svg>

      <span
        className="about__map-label about__map-label--city"
        style={LABEL_STYLE.bacolod}
        aria-hidden="true"
      >
        Bacolod
      </span>
      <span
        className="about__map-label about__map-label--island"
        style={LABEL_STYLE.island}
        aria-hidden="true"
      >
        <span>Negros</span>
        <span>Island</span>
      </span>
      <span
        className="about__map-label about__map-label--country"
        style={LABEL_STYLE.country}
        aria-hidden="true"
      >
        Philippines
      </span>
    </div>
  )
}
