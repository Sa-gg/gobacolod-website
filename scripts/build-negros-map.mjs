#!/usr/bin/env node
/**
 * Regenerate src/data/negrosMap.ts from the extracted Negros Island geometry.
 *
 * The heavy cartography extraction is intentionally kept out of the build:
 *   1. Natural Earth 10m land + admin-1 boundary lines (public domain)
 *      https://github.com/nvkelso/natural-earth-vector (tag 5.1.2)
 *   2. NOAA ETOPO 2022 15 arc-second relief subset (public domain / CC0)
 *      https://coastwatch.pfeg.noaa.gov/erddap/griddap/ETOPO_2022_v1_15s.csv
 *      doi:10.25921/fd45-gt74
 * The offline contour/simplification pass writes negros-data.json:
 *   { levels: {'500'..}, bathy: {'-100'..}, land: [{negros, ring:[x,y][]}], adminBoundary, bacolod }
 * in map coordinates (520 x 524, equirectangular about 10.025 N).
 *
 * Usage:
 *   node scripts/build-negros-map.mjs [path/to/negros-data.json]
 *   NEGROS_DATA_JSON=... node scripts/build-negros-map.mjs
 */
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(__dirname, '..')
const input =
  process.argv[2] ||
  process.env.NEGROS_DATA_JSON ||
  path.join(os.tmpdir(), 'opencode', 'negros-hero', 'negros-data.json')

if (!fs.existsSync(input)) {
  console.error(`Missing geometry input: ${input}`)
  process.exit(1)
}

const data = JSON.parse(fs.readFileSync(input, 'utf8'))
const fmt = (n) => (Math.round(n * 10) / 10).toString()
const ringD = (ring, close = true) =>
  'M' + ring.map(([x, y]) => `${fmt(x)} ${fmt(y)}`).join('L') + (close ? 'Z' : '')
const linesD = (lines) => lines.map((line) => ringD(line, false)).join('')
const negros = data.land.find((land) => land.negros)
if (!negros) throw new Error('Negros polygon not found in input')

const others = data.land.filter((land) => !land.negros)
const landContours = Object.fromEntries(
  Object.entries(data.levels).map(([k, lines]) => [k, linesD(lines)]),
)
const bathy = Object.fromEntries(
  Object.entries(data.bathy).map(([k, lines]) => [k, linesD(lines)]),
)

const ts = `/**
 * Negros Island survey-map geometry for the GoBacolod hero.
 *
 * DO NOT hand-edit coordinates. Generated offline from:
 *  - Natural Earth 10m land (public domain) — Negros main island, context islands,
 *    and the Negros Occidental / Negros Oriental administrative boundary line.
 *    Source: nvkelso/natural-earth-vector v5.1.2 geojson/ne_10m_land.geojson +
 *    ne_10m_admin_1_states_provinces_lines.geojson. Credit: Made with Natural Earth.
 *  - NOAA ETOPO 2022 15 arc-second Global Relief Model (public domain / CC0) —
 *    land contours (500/1000/1500/2000 m) and bathymetric contours (-100..-3000 m).
 *    NOAA National Centers for Environmental Information (2022), doi:10.25921/fd45-gt74.
 *
 * Projection: equirectangular about 10.025 N. Map viewBox 520 x 524
 *   x = (lon - 121.82) * 228.5714285714 * cos(10.025 deg)
 *   y = (11.25 - lat) * 228.5714285714
 * Bacolod (122.9509 E, 10.6765 N) -> (254.54, 131.09), inside the Negros polygon.
 * Locator illustration only — contours are generalized and not for navigation.
 */

export const NEGROS_FRAME = {
  lon0: 121.82,
  lat1: 11.25,
  scale: 228.57142857142856,
  kx: 0.9847318909568554,
  viewW: 520,
  viewH: 524,
} as const

export const NEGROS_SHEET = {
  width: 520,
  height: 600,
  bar: 38,
} as const

export const BACOLOD = {
  lon: 122.9509,
  lat: 10.6765,
  x: 254.54,
  y: 131.09,
} as const

export const NEGROS_LAND =
  '${ringD(negros.ring)}'

export const CONTEXT_ISLANDS: readonly string[] = [
${others.map((land) => `  '${ringD(land.ring)}',`).join('\n')}
]

export const ADMIN_BOUNDARY =
  '${linesD(data.adminBoundary)}'

export const LAND_CONTOURS: Readonly<Record<'500' | '1000' | '1500' | '2000', string>> = {
${Object.entries(landContours)
  .map(([k, d]) => `  '${k}':\n    '${d}',`)
  .join('\n')}
}

export const BATHYMETRY: Readonly<Record<'-100' | '-500' | '-1000' | '-2000' | '-3000', string>> = {
${Object.entries(bathy)
  .map(([k, d]) => `  '${k}':\n    '${d}',`)
  .join('\n')}
}
`

const out = path.join(repoRoot, 'src', 'data', 'negrosMap.ts')
fs.mkdirSync(path.dirname(out), { recursive: true })
fs.writeFileSync(out, ts, 'utf8')
console.log(
  `Wrote ${path.relative(repoRoot, out)} (${fs.statSync(out).size} bytes, ${others.length} context islands)`,
)
