/**
 * Travel guide geography (Dec 17 2026, build time only): region of each guide, distance from Baghdad,
 * reading time, the dotted land grid the globe on /travel-guide draws, and the dotted world map
 * (/maps/world.svg) behind the route map on each guide page.
 *
 * Nothing here is content: regions are plain geography, distances are great-circle kilometres from Baghdad
 * computed from each guide's own lat/lon (src/data/guides.json), and land comes from world-atlas (Natural Earth
 * 110m, public domain). d3-geo and topojson-client run at build time only; nothing ships to the browser.
 */
import { geoContains, geoInterpolate } from 'd3-geo'
import { feature } from 'topojson-client'
import type { Topology, GeometryCollection } from 'topojson-specification'
import land110 from 'world-atlas/land-110m.json'
import type { Guide, BodyItem, BodySection } from './editorial'

export const BAGHDAD = { lat: 33.3152, lon: 44.3661 }

export const REGIONS = ['mideast', 'europe', 'asia', 'africa', 'americas'] as const
export type Region = (typeof REGIONS)[number]

const regionOf: Record<string, Region> = {
  bahrain: 'mideast', lebanon: 'mideast', jordan: 'mideast', 'saudi-arabia': 'mideast', 'united-arab-emirates': 'mideast',
  qatar: 'mideast', syria: 'mideast', iran: 'mideast', turkiye: 'mideast',
  netherlands: 'europe', greece: 'europe', sweden: 'europe', portugal: 'europe', russia: 'europe', germany: 'europe',
  spain: 'europe', 'united-kingdom': 'europe', france: 'europe', italy: 'europe', georgia: 'europe', azerbaijan: 'europe',
  india: 'asia', japan: 'asia', maldives: 'asia', malaysia: 'asia', thailand: 'asia', indonesia: 'asia',
  egypt: 'africa', morocco: 'africa', 'cape-verde': 'africa',
  usa: 'americas', argentina: 'americas', canada: 'americas', mexico: 'americas',
}

/** Region of a guide; a new guide without an entry falls back by longitude. */
export function guideRegion(g: Pick<Guide, 'slug' | 'lat' | 'lon'>): Region {
  const r = regionOf[g.slug]
  if (r) return r
  if (g.lon < -30) return 'americas'
  if (g.lon > 60) return 'asia'
  if (g.lat > 36) return 'europe'
  return g.lat < 30 && g.lon < 35 ? 'africa' : 'mideast'
}

/** Where the globe turns to for each region (lon, lat of the view centre). */
export const REGION_VIEW: Record<Region, { lon: number; lat: number }> = {
  mideast: { lon: 44, lat: 29 },
  europe: { lon: 18, lat: 45 },
  asia: { lon: 100, lat: 14 },
  africa: { lon: 4, lat: 22 },
  americas: { lon: -80, lat: 14 },
}

const rad = Math.PI / 180

/** Great-circle distance in km (haversine, Earth radius 6371 km). */
export function distanceKm(a: { lat: number; lon: number }, b: { lat: number; lon: number }): number {
  const dLat = (b.lat - a.lat) * rad
  const dLon = (b.lon - a.lon) * rad
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2
  return 2 * 6371 * Math.asin(Math.sqrt(h))
}

/** Distance from Baghdad, rounded to the nearest 50 km (it is a straight line, not a flight route). */
export const kmFromBaghdad = (g: { lat: number; lon: number }) => Math.max(50, Math.round(distanceKm(BAGHDAD, g) / 50) * 50)

/** Minutes to read a guide body at about 200 words a minute. */
export function readingMinutes(intro: BodyItem[], sections: BodySection[]): number {
  const words = (s: string | null | undefined) => (s ? s.split(/\s+/).filter(Boolean).length : 0)
  let n = 0
  const count = (it: BodyItem) => {
    n += words(it.text) + words(it.label) + words(it.q) + words(it.a) + words(it.title)
    for (const li of it.items ?? []) n += words(li)
  }
  intro.forEach(count)
  for (const s of sections) {
    n += words(s.title)
    s.items.forEach(count)
  }
  return Math.max(1, Math.round(n / 200))
}

// ── Land ────────────────────────────────────────────────────────────────
const topo = land110 as unknown as Topology<{ land: GeometryCollection }>
const land = feature(topo, topo.objects.land)

let dotsCache: number[] | null = null
/**
 * Points on land, about every 2 degrees, spaced evenly on the sphere (the longitude step widens toward the
 * poles). Antarctica is left out. Returned flat: [lat, lon, lat, lon, …] with one decimal.
 */
export function landDots(step = 2): number[] {
  if (dotsCache) return dotsCache
  const out: number[] = []
  for (let lat = -58; lat <= 82; lat += step) {
    const lonStep = step / Math.max(0.2, Math.cos(lat * rad))
    for (let lon = -180; lon < 180; lon += lonStep) {
      if (geoContains(land, [lon, lat])) out.push(Math.round(lat * 10) / 10, Math.round(lon * 10) / 10)
    }
  }
  dotsCache = out
  return out
}

// ── Flat dotted world map (equirectangular) ────────────────────────────
/** Map frame: 1 unit per degree of longitude, latitudes 84°N to 58°S. */
export const MAP = { w: 360, h: 142, top: 84 }
export const mapX = (lon: number) => lon + 180
export const mapY = (lat: number) => MAP.top - lat

let mapCache: string | null = null
/** The whole dotted world as one SVG (round dots drawn as zero-length strokes, so it stays small). */
export function worldSvg(): string {
  if (mapCache) return mapCache
  const parts: string[] = []
  for (let lat = MAP.top - 1; lat > MAP.top - MAP.h; lat -= 1.6) {
    for (let lon = -179; lon < 180; lon += 1.6) {
      if (geoContains(land, [lon, lat])) parts.push(`M${mapX(lon).toFixed(1)} ${mapY(lat).toFixed(1)}h0`)
    }
  }
  mapCache = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${MAP.w} ${MAP.h}"><path d="${parts.join('')}" stroke="#E5FFE4" stroke-opacity="0.4" stroke-width="0.9" stroke-linecap="round"/></svg>`
  return mapCache
}

/** Great-circle route from Baghdad to a point, as an SVG path in map units (split if it crosses the date line). */
export function routePath(to: { lat: number; lon: number }, steps = 48): string {
  const f = geoInterpolate([BAGHDAD.lon, BAGHDAD.lat], [to.lon, to.lat])
  let d = ''
  let prev: [number, number] | null = null
  for (let i = 0; i <= steps; i++) {
    const [lon, lat] = f(i / steps)
    const move = !prev || Math.abs(lon - prev[0]) > 180
    d += `${move ? 'M' : 'L'}${mapX(lon).toFixed(2)} ${mapY(lat).toFixed(2)}`
    prev = [lon, lat]
  }
  return d
}

/** A viewBox around Baghdad and the destination, at a fixed ratio, with room around both. */
export function routeView(to: { lat: number; lon: number }, ratio = 16 / 10): string {
  const xs = [mapX(BAGHDAD.lon), mapX(to.lon)]
  const ys = [mapY(BAGHDAD.lat), mapY(to.lat)]
  // Pull the arc's own bulge in (great circles bow toward the pole).
  const f = geoInterpolate([BAGHDAD.lon, BAGHDAD.lat], [to.lon, to.lat])
  const [mlon, mlat] = f(0.5)
  if (Math.abs(mlon - to.lon) < 180 && Math.abs(mlon - BAGHDAD.lon) < 180) {
    xs.push(mapX(mlon))
    ys.push(mapY(mlat))
  }
  let x0 = Math.min(...xs)
  let x1 = Math.max(...xs)
  let y0 = Math.min(...ys)
  let y1 = Math.max(...ys)
  const pad = Math.max(8, (x1 - x0) * 0.18, (y1 - y0) * 0.25)
  x0 -= pad
  x1 += pad
  y0 -= pad
  y1 += pad
  // At least a regional view (about 100° wide), so near routes don't blow the dots up.
  let w = Math.max(x1 - x0, 100)
  let h = Math.max(y1 - y0, 100 / ratio)
  if (w / h > ratio) h = w / ratio
  else w = h * ratio
  const cx = (x0 + x1) / 2
  const cy = (y0 + y1) / 2
  let vx = cx - w / 2
  let vy = cy - h / 2
  if (h > MAP.h) {
    h = MAP.h
    w = h * ratio
    vx = cx - w / 2
    vy = 0
  }
  if (w > MAP.w) {
    w = MAP.w
    h = w / ratio
    vx = 0
  }
  vx = Math.min(Math.max(vx, 0), MAP.w - w)
  vy = Math.min(Math.max(vy, 0), MAP.h - h)
  return `${vx.toFixed(1)} ${vy.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`
}
