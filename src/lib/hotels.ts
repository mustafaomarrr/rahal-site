/**
 * Hotels for every page: results, hotel page, map, "Complete your trip" and checkout all read them from here.
 * Today the facts come from src/data/hotels.ts and the prices and offers are samples. When a supplier is connected,
 * only this file changes: return the same `Hotel` and the pages stay as they are.
 */
import { hotelCities, hotelFacts, type HotelFacts, type LngLat } from '../data/hotels'
import { sampleOffers, samplePerks } from '../data/search-sample'
import { formatNumber, type Locale } from './i18n'

export type Hotel = HotelFacts & {
  /** Its number in links: /hotel/12, hotel=12 at checkout. */
  n: number
  /** Its place among its city's hotels, from 0. Picks the sample photos. */
  slot: number
  /** Sample offer: one night in IQD before taxes, taxes and fees in %, free cancellation, breakfast. */
  price: number
  tax: number
  free: boolean
  bf: boolean
  /** Straight line to the city centre, in km. */
  km: number
}

/** Straight-line distance in km, to 0.1. */
export function kmBetween([lng1, lat1]: LngLat, [lng2, lat2]: LngLat): number {
  const rad = Math.PI / 180
  const a = Math.sin(((lat2 - lat1) * rad) / 2) ** 2 + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(((lng2 - lng1) * rad) / 2) ** 2
  return Math.max(0.1, Math.round(2 * 6371 * Math.asin(Math.sqrt(a)) * 10) / 10)
}

const cityCount: Record<string, number> = {}
const classCount: Record<string, number> = {}
export const hotels: Hotel[] = hotelFacts.map((h, i) => {
  const slot = (cityCount[h.city] = (cityCount[h.city] ?? -1) + 1)
  const cls = `${h.city}${h.stars ?? 0}`
  const nth = (classCount[cls] = (classCount[cls] ?? -1) + 1)
  const { prices, tax } = sampleOffers[h.stars ?? 0]
  return { ...h, ...samplePerks[slot % samplePerks.length], n: i + 1, slot, price: prices[nth % prices.length], tax, km: kmBetween(h.at, hotelCities[h.city].centre) }
})

export const hotelAt = (n: number): Hotel | undefined => hotels[n - 1]
export const hotelsIn = (city: string) => hotels.filter((h) => h.city === city)
export const cheapestIn = (city: string) => hotelsIn(city).reduce((a, b) => (b.price < a.price ? b : a))

/** Hotels go by their Latin name outside Arabic; Sorani shares the Arabic script for areas and stations. */
export const hotelName = (h: HotelFacts, locale: Locale) => (locale === 'ar' ? h.name.ar : h.name.en)
export const placeName = (p: { en: string; ar: string }, locale: Locale) => (locale === 'en' ? p.en : p.ar)

/** What is near a hotel, in km: city centre, airport, and the nearest metro station where the city has one. */
export const nearby = (h: Hotel) => ({ centre: h.km, airport: Math.round(kmBetween(h.at, hotelCities[h.city].airport)), metro: h.metro && Math.max(0.1, Math.round(h.metro.km * 10) / 10) })

/** Words a results card needs, in the page language. */
export type HotelWords = {
  /** "km from centre", "km" */
  fromCentre: string
  km: string
  nearestMetro: string
  rows: { stars: string; distance: string; cancel: string; cancelFree: string; cancelFee: string; breakfast: string; yes: string; no: string }
}

/** One hotel as the results page shows it. Built once for Istanbul, and again in the browser for any other city. */
export function hotelCard(h: Hotel, locale: Locale, w: HotelWords) {
  const num = (n: number) => formatNumber(n, locale)
  const metro = h.metro && `${placeName(h.metro, locale)} · ${num(nearby(h).metro!)}\u00a0${w.km}`
  const distance = `${num(h.km)}\u00a0${w.fromCentre}`
  const r = w.rows
  return {
    h,
    name: hotelName(h, locale),
    place: h.area ? `${placeName(h.area, locale)} · ${distance}` : distance,
    metro: metro ? `${w.nearestMetro}: ${metro}` : '',
    opts: [h.free && 'free', h.bf && 'bf'].filter(Boolean).join(' '),
    // Recommended: a fair price for its class, close to the centre.
    rec: Math.round((h.price / (h.stars ?? 3.5)) * (1 + h.km / 8)),
    cmp: [
      ...(h.stars ? [[r.stars, num(h.stars)]] : []),
      [r.distance, `${num(h.km)} ${w.km}`],
      ...(metro ? [[w.nearestMetro, metro]] : []),
      [r.cancel, h.free ? r.cancelFree : r.cancelFee],
      [r.breakfast, h.bf ? r.yes : r.no],
    ],
  }
}
export type HotelCard = ReturnType<typeof hotelCard>

/** Where each hotel sits on the flat stand-in map (shown only when the live map can't load), in % from the left and top. */
export function flatSpots(list: HotelFacts[]): { x: number; y: number }[] {
  const span = (k: 0 | 1) => {
    const all = list.map((h) => h.at[k])
    const min = Math.min(...all)
    return { min, size: Math.max(...all) - min || 1 }
  }
  const [lng, lat] = [span(0), span(1)]
  return list.map((h) => ({ x: Math.round(14 + ((h.at[0] - lng.min) / lng.size) * 72), y: Math.round(80 - ((h.at[1] - lat.min) / lat.size) * 62) }))
}
