/**
 * Travel guide geography (Dec 17 2026, build time only): region of each guide, distance from Baghdad and
 * reading time. Nothing here is content: regions are plain geography, distances are great-circle kilometres from
 * Baghdad computed from each guide's own lat/lon (src/data/guides.json).
 */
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
