import { describe, expect, it } from 'vitest'
import { airports, airlineHubs } from '../../src/data/airports'
import { places } from '../../src/data/places'
import { sampleFlights } from '../../src/data/search-sample'
import { airKm, clockAt, flies, planFlight, planLeg } from '../../src/lib/route-legs'

const jan = new Date(2027, 0, 14)
const jul = new Date(2027, 6, 14)
const by = (air: string) => sampleFlights.find((x) => x.air === air)!

describe('flight times from real distances', () => {
  it('knows every place people fly from or to, and every hub', () => {
    for (const p of places) if (p.kind !== 'esim') expect(airports[p.code], p.code).toBeTruthy()
    for (const h of Object.values(airlineHubs)) expect(airports[h], h).toBeTruthy()
  })
  it('measures Baghdad to Istanbul and London', () => {
    expect(airKm('BGW', 'IST')).toBeGreaterThan(1550)
    expect(airKm('BGW', 'IST')).toBeLessThan(1700)
    expect(airKm('BGW', 'LHR')).toBeGreaterThan(4000)
    expect(airKm('BGW', 'LHR')).toBeLessThan(4200)
  })
  it("reads each city's clock, summer time included", () => {
    expect(clockAt('BGW', jan)).toBe(180)
    expect(clockAt('DXB', jan)).toBe(240)
    expect(clockAt('KUL', jan)).toBe(480)
    expect(clockAt('LHR', jan)).toBe(0)
    expect(clockAt('LHR', jul)).toBe(60)
    expect(clockAt('IKA', jan)).toBe(210)
  })
  it('lands on the local clock: Dubai is an hour ahead', () => {
    const p = planLeg('iraqi-airways', by('iraqi-airways').out, 'BGW', 'DXB', jan)
    expect(p.stops).toBe(0)
    expect(p.arr).toBe(7 * 60 + 40 + p.dur + 60)
  })
  it('connects through the airline’s own hub, and never through either end', () => {
    expect(planLeg('turkish-airlines', by('turkish-airlines').out, 'BGW', 'IST', jan).stops).toBe(0)
    expect(planLeg('turkish-airlines', by('turkish-airlines').out, 'BGW', 'LHR', jan).via).toBe('IST')
    expect(planLeg('pegasus', by('pegasus').out, 'BGW', 'IST', jan).stops).toBe(0)
    expect(planLeg('flydubai', by('flydubai').back, 'DXB', 'BGW', jan).stops).toBe(0)
  })
  it('leaves Iraqi airlines off routes they have no direct flight on', () => {
    expect(flies('iraqi-airways', 'BGW', 'IST')).toBe(true)
    expect(flies('iraqi-airways', 'BGW', 'KUL')).toBe(false)
    expect(flies('emirates', 'BGW', 'KUL')).toBe(true)
  })
  it('adds up on every route: segments, waits and clocks', () => {
    for (const to of places.filter((p) => p.kind === 'city'))
      for (const x of sampleFlights) {
        const { out } = planFlight(x, 'BGW', to.code, jan, jul)
        expect(out.segs.reduce((n, s) => n + s.len, 0) + out.wait).toBe(out.dur)
        expect(out.segs.at(-1)!.b).toBe(out.arr)
        expect(out.dur).toBeLessThan(24 * 60)
      }
  })
})
