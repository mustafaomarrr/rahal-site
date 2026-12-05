/**
 * Pre-projects the flat world map for the route map (V2 §5.4) at build time, so the browser
 * ships no map library: land outline (Natural Earth 110m via world-atlas, Antarctica removed),
 * Equal Earth projection rotated so Iraq and the Americas both fit, Iraqi airports, guide cities
 * (lat/lon from the live /api/travel-guides) and great-circle arcs from Baghdad.
 *   node scripts/build-map.ts  →  src/data/world-map.json
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'
import { geoEqualEarth, geoPath, geoInterpolate } from 'd3-geo'
import { merge } from 'topojson-client'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const require = createRequire(import.meta.url)
const topo = JSON.parse(readFileSync(require.resolve('world-atlas/countries-110m.json'), 'utf8'))
const guides = JSON.parse(readFileSync(join(ROOT, 'src/data/guides.json'), 'utf8')) as { slug: string; lat: number; lon: number }[]

// Iraqi departure airports (public IATA facts).
export const AIRPORTS = {
  BGW: [44.2346, 33.2625], EBL: [43.9632, 36.2376], BSR: [47.6621, 30.5491], NJF: [44.4045, 31.9899], ISU: [45.3167, 35.5617],
} as const

const geoms = topo.objects.countries.geometries.filter((g: { id?: string; properties?: { name?: string } }) => g.properties?.name !== 'Antarctica')
const land = merge(topo, geoms)
const W = 1000
const projection = geoEqualEarth().rotate([-25, 0])
projection.fitWidth(W, land as never)
const path = geoPath(projection)
const [[, y0], [, y1]] = path.bounds(land as never)
const H = Math.ceil(y1 - y0)
projection.translate([projection.translate()[0], projection.translate()[1] - y0])
const round = (s: string | null) => (s ?? '').replace(/(\d+\.\d{1})\d+/g, '$1')
const pt = (lonlat: readonly [number, number] | [number, number]) => {
  const p = projection(lonlat as [number, number])
  return p ? [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10] : null
}
const arc = (from: readonly [number, number], to: [number, number]) => {
  const interp = geoInterpolate(from as [number, number], to)
  const coords = Array.from({ length: 48 }, (_, i) => interp(i / 47))
  return round(path({ type: 'LineString', coordinates: coords } as never))
}

const out = {
  width: W,
  height: H,
  land: round(path(land as never)),
  airports: Object.fromEntries(Object.entries(AIRPORTS).map(([k, v]) => [k, pt(v)])),
  guides: Object.fromEntries(guides.map((g) => [g.slug, pt([g.lon, g.lat])])),
  arcs: Object.fromEntries(guides.map((g) => [g.slug, arc(AIRPORTS.BGW, [g.lon, g.lat])])),
}
writeFileSync(join(ROOT, 'src/data/world-map.json'), JSON.stringify({ ...out, land: undefined }))
// The land is a static, cacheable image (keeps ~50 KB of path data out of every page's HTML).
// Flat dot pattern in brand mint; the page draws arcs and pins on top in the same viewBox.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs><pattern id="d" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="1.5" fill="#E5FFE4" fill-opacity="0.5"/></pattern></defs><path d="${out.land}" fill="url(#d)"/></svg>`
mkdirSync(join(ROOT, 'public/images'), { recursive: true })
writeFileSync(join(ROOT, 'public/images/world-land.svg'), svg)
console.log(`world-map.json: ${W}×${H}, land ${(out.land.length / 1024).toFixed(1)} KB, ${guides.length} guides, ${Object.keys(out.arcs).length} arcs`)
