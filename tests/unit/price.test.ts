import { describe, expect, it } from 'vitest'
import { roomPrice, sampleRooms } from '../../src/data/detail-sample'
import { promoCodes } from '../../src/data/promo-codes'
import { OFFERS } from '../../src/data/offers'
import { hotelCities } from '../../src/data/hotels'
import { places } from '../../src/data/places'
import { cheapestIn, hotelAt, hotels, hotelsIn, kmBetween } from '../../src/lib/hotels'
import { CHEAPEST_FLIGHT, dayFactor, round1000, routeFactor } from '../../src/lib/day-price'
import { roomNight, ticketTotal } from '../../src/lib/price'
import { findPromo, promoOff } from '../../src/lib/promo'
import { freeCancelBy, hotelPeople, tripPeople } from '../../src/lib/trip-rules'

describe('prices', () => {
  it('the cheapest room on the hotel page costs what the results card shows', () => {
    const f = dayFactor(new Date(2027, 1, 11), 'IST')
    for (const h of hotels) {
      const room = round1000(h.price * f)
      const card = room + Math.round((room * h.tax) / 100 / 250) * 250
      expect(Math.min(...sampleRooms.map((r) => roomNight(roomPrice(h, r), f, h.tax)))).toBe(card)
    }
  })
  it('children pay 75% and infants 10% of a ticket', () => {
    expect(ticketTotal(200_000, { adults: 2, children: 1, infants: 1 })).toBe(570_000)
    expect(ticketTotal(298_000, { adults: 1, children: 0, infants: 0 })).toBe(298_000)
  })
})

describe('hotels', () => {
  it('every city with hotel search has eight, numbered in order', () => {
    for (const p of places.filter((p) => p.kind === 'city')) expect(hotelsIn(p.code), p.code).toHaveLength(8)
    hotels.forEach((h, i) => expect(hotelAt(i + 1)).toBe(h))
    expect(new Set(hotels.map((h) => `${h.city} ${h.name.en}`)).size).toBe(hotels.length)
  })
  it('each one is in its own city', () => {
    expect(kmBetween([28.9758, 41.0064], [28.9758, 41.0964])).toBe(10)
    for (const h of hotels) expect(h.km, h.name.en).toBeLessThan(13)
    for (const [code, c] of Object.entries(hotelCities)) expect(kmBetween(c.centre, c.airport), code).toBeLessThan(100)
  })
  it('the city card shows the lowest price of that city, whatever the day', () => {
    for (const code of Object.keys(hotelCities))
      for (const f of [0.84, 0.97, 1, 1.13, 1.31]) {
        const low = cheapestIn(code)
        expect(roomNight(low.price, f, low.tax)).toBe(Math.min(...hotelsIn(code).map((h) => roomNight(h.price, f, h.tax))))
      }
  })
})

describe('promo codes', () => {
  it('every code of a running offer works, and RAHAL', () => {
    for (const c of OFFERS.filter((o) => o.running).flatMap((o) => o.codes)) expect(findPromo(promoCodes, ` ${c.toLowerCase()} `, OFFERS.find((o) => o.codes.includes(c))?.from ?? '2026-12-24')).toBe(c)
    expect(findPromo(promoCodes, 'rahal', '2026-12-24')).toBe('RAHAL')
    expect(findPromo(promoCodes, 'AHLAN٣١', '2026-12-24')).toBe('AHLAN31')
  })
  it('unknown, empty and out-of-date codes do not', () => {
    for (const c of ['', 'NOPE', 'MC50', 'constructor', 'toString']) expect(findPromo(promoCodes, c, '2026-12-24')).toBe(null)
    const codes = { SPRING: { off: 1000, from: '2027-03-01', until: '2027-03-31' } }
    expect(findPromo(codes, 'spring', '2027-02-28')).toBe(null)
    expect(findPromo(codes, 'spring', '2027-03-31')).toBe('SPRING')
    expect(findPromo(codes, 'spring', '2027-04-01')).toBe(null)
  })
  it('never takes off more than the order', () => {
    expect(promoOff(35_000, 13_000)).toBe(13_000)
    expect(promoOff(35_000, 0)).toBe(0)
    expect(promoOff(35_000, 500_000)).toBe(35_000)
  })
})

describe('trip rules', () => {
  it('nine people at most, an adult for every infant', () => {
    expect(tripPeople(null)).toEqual({ adults: 1, children: 0, infants: 0 })
    expect(tripPeople('9-9-9')).toEqual({ adults: 9, children: 0, infants: 0 })
    expect(tripPeople('2-3-4')).toEqual({ adults: 2, children: 3, infants: 2 })
    expect(tripPeople('1-0-3', false)).toEqual({ adults: 1, children: 0, infants: 3 })
    expect(tripPeople('x--y')).toEqual({ adults: 1, children: 0, infants: 0 })
    expect(hotelPeople(null)).toEqual({ adults: 2, children: 0, rooms: 1 })
    expect(hotelPeople('8-4-0')).toEqual({ adults: 8, children: 1, rooms: 1 })
  })
  it('free cancellation ends once its last day has passed', () => {
    const now = new Date(2027, 0, 10, 18)
    expect(freeCancelBy(new Date(2027, 0, 12), 2, now)?.getDate()).toBe(10)
    expect(freeCancelBy(new Date(2027, 0, 11), 2, now)).toBe(null)
  })
})

describe('route prices', () => {
  it('keeps one price level per route, whichever page asks', () => {
    const day = new Date(2027, 0, 14)
    expect(routeFactor('BGW', 'IST') * CHEAPEST_FLIGHT).toBeCloseTo(420_000)
    expect(routeFactor('IST', 'BGW')).toBeCloseTo(routeFactor('BGW', 'IST'))
    expect(dayFactor(day, 'BGW-KUL')).toBeGreaterThan(dayFactor(day, 'BGW-IST'))
  })
})
