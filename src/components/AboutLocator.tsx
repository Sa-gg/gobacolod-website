/**
 * Negros Island locator for the About survey sheet.
 *
 * Outline derived from Natural Earth (public domain) — ne_10m_land, the
 * Negros Island land polygon (bbox 122.40–123.58°E, 9.04–11.00°N), simplified
 * with Douglas–Peucker (ε = 0.003°) from 200 to 123 vertices. Made with
 * Natural Earth.
 *
 * Projection: equirectangular about 10°N, 123°E, at 121 viewBox units per
 * degree of latitude:
 *   x = 150 + (lon − 123) · cos(10°) · 121
 *   y = 148 − (lat − 10) · 121
 * Bacolod (122.9509°E, 10.6765°N) projects to (144.1, 66.1), inside the
 * outline on the northwest coast. The SVG is a 300 × 300 viewBox and purely
 * decorative — the poster's role="img" label carries the description.
 */

const KX = Math.cos((10 * Math.PI) / 180)
const SCALE = 121
const X0 = 150
const Y0 = 148

const projectX = (lon: number) => Number((X0 + (lon - 123) * KX * SCALE).toFixed(1))
const projectY = (lat: number) => Number((Y0 - (lat - 10) * SCALE).toFixed(1))

const BACOLOD_X = projectX(122.9509)
const BACOLOD_Y = projectY(10.6765)

const NEGROS_PATH =
  'M154 264.7L148.9 263.1L145 259.2L142.1 254.3L137.2 242.3L136.5 234.2L135.8 232L131.5 227L127.5 225L117.2 224.1L111.9 221.3L109.2 220.4L106.6 217.5L102.3 216.6L101.2 214.4L96.6 209.6L94 203.9L90 201L85.3 191.8L86.2 190.7L85.8 189.7L83.7 187.6L81.3 189.3L82.1 182.6L78.8 184.4L79.7 171.2L77.9 167L79.2 165.7L83.8 157.5L85.8 152.1L87.4 151.1L94.9 149.6L97.6 149.5L105.4 151.1L107.4 152L109.1 150.9L115.2 149.6L117.7 148.3L124.1 141.6L127 139.6L129.4 141L131.5 139.9L134.8 135.9L135.6 133.7L135.2 130.7L132.8 120.4L134.4 105.6L133.2 100.3L128.8 90.8L127.9 85.7L129 83.5L133.4 81.9L139.3 75.7L142.2 68.3L146.6 60.7L147.1 58.2L146.6 50.5L144.1 47.9L144.6 44.5L146 42L150.3 37.5L155.7 37.3L160.5 36L170.3 29.8L175.4 27.4L181 27.6L182.1 29.7L185.8 30.1L190.7 33.5L196.5 31.8L198.1 32.7L197.1 34.7L197.2 36L198.3 36.7L201.4 34.3L203.1 34L212.2 36.7L213.8 38.5L215.1 44.4L216.8 46.7L218.5 47.5L218 53.7L213.6 60.7L211.6 65.6L207.9 81.6L206.4 84.3L196.4 95.1L191.1 105.9L190.6 116.5L190 118.9L186.3 126.4L185.3 134.5L184.6 136.7L179.1 144.8L178.1 147.8L176 149.9L174.4 155.4L169.3 161.3L168.7 164L170.3 184.8L169.1 190.7L167.2 190.4L166.2 191L166.1 194.2L171.1 197.6L170.3 200.9L169.2 198.4L167.1 199.6L166.1 202.1L168.3 203.5L171.6 204L172.6 205.3L173.5 210.1L180 215.3L181.8 220.8L188.3 227.5L189.1 232.4L187.9 237.9L185.6 243L179 252.5L177.4 256L169.2 261.1L161.9 261.7Z'

// Quarter-degree ticks around the neatline; full hairlines on 123°E and on
// the 10.5°N / 9.5°N parallels.
const LON_TICKS = [122.25, 122.5, 122.75, 123, 123.25, 123.5, 123.75, 124].map(projectX)
const LAT_TICKS = [9, 9.25, 9.5, 9.75, 10, 10.25, 10.5, 10.75, 11].map(projectY)
const MERIDIAN_X = projectX(123)
const PARALLEL_YS = [projectY(10.5), projectY(9.5)]

const PIN_TICKS = 'M0-12.6V-7.4M0 7.4V12.6M-12.6 0H-7.4M7.4 0H12.6'

export function AboutLocator() {
  return (
    <div className="about__locator" aria-hidden="true">
      <svg
        className="about__locator-map"
        viewBox="0 0 300 300"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
        focusable="false"
      >
        <g className="about__locator-graticule">
          <line
            x1={MERIDIAN_X}
            y1="0"
            x2={MERIDIAN_X}
            y2="300"
            vectorEffect="non-scaling-stroke"
          />
          {PARALLEL_YS.map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="300"
              y2={y}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </g>

        <g className="about__locator-ticks">
          {LON_TICKS.map((x) => (
            <g key={x}>
              <line x1={x} y1="0" x2={x} y2="3.6" vectorEffect="non-scaling-stroke" />
              <line x1={x} y1="296.4" x2={x} y2="300" vectorEffect="non-scaling-stroke" />
            </g>
          ))}
          {LAT_TICKS.map((y) => (
            <g key={y}>
              <line x1="0" y1={y} x2="3.6" y2={y} vectorEffect="non-scaling-stroke" />
              <line x1="296.4" y1={y} x2="300" y2={y} vectorEffect="non-scaling-stroke" />
            </g>
          ))}
        </g>

        <path
          className="about__locator-land"
          d={NEGROS_PATH}
          vectorEffect="non-scaling-stroke"
        />

        <g transform={`translate(${BACOLOD_X} ${BACOLOD_Y})`}>
          <line
            className="about__locator-leader"
            x1="-31.5"
            y1="0"
            x2="-12.5"
            y2="0"
            vectorEffect="non-scaling-stroke"
          />
          <g className="about__locator-pin-halo">
            <circle r="5.2" vectorEffect="non-scaling-stroke" />
            <path d={PIN_TICKS} vectorEffect="non-scaling-stroke" />
          </g>
          <g className="about__locator-pin">
            <circle r="5.2" vectorEffect="non-scaling-stroke" />
            <path d={PIN_TICKS} vectorEffect="non-scaling-stroke" />
          </g>
          <circle className="about__locator-pin-dot" r="1.7" />
        </g>
      </svg>

      <span className="about__locator-label about__locator-label--city">Bacolod</span>
      <span className="about__locator-label about__locator-label--island">
        <span>Negros</span>
        <span>Island</span>
      </span>
      <span className="about__locator-label about__locator-label--country">Philippines</span>
      <span className="about__locator-label about__locator-label--lon">123°E</span>
      <span className="about__locator-label about__locator-label--lat about__locator-label--lat-n">
        10.5°N
      </span>
      <span className="about__locator-label about__locator-label--lat about__locator-label--lat-s">
        9.5°N
      </span>
    </div>
  )
}
