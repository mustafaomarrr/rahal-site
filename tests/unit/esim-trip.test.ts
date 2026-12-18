import { describe, expect, it } from 'vitest'
import { bestLocal, bestRegional, cheapest, compareTrip, type TripData } from '../../src/lib/esim-trip'
import { localPriceFactor, regionalPlans, samplePlans } from '../../src/data/search-sample'
import { GLOBAL, REGIONS, countriesOf } from '../../src/data/esim-destinations'

const data: TripData = {
  local: samplePlans,
  regional: regionalPlans,
  factors: localPriceFactor,
  regions: [...REGIONS, GLOBAL].filter((r) => regionalPlans[r.code]).map((r) => ({ code: r.code, countries: countriesOf(r) })),
}

describe('eSIM trip picker', () => {
  it('every regional plan belongs to a known region', () => {
    for (const code of Object.keys(regionalPlans)) expect([...REGIONS, GLOBAL].some((r) => r.code === code)).toBe(true)
    expect(data.regions.at(-1)?.code).toBe('GLOBAL')
  })
  it('picks the cheapest plan that lasts and has the data', () => {
    expect(cheapest(samplePlans, 10, 4)?.plan).toEqual({ gb: 5, days: 15, price: 16000 })
    expect(cheapest(samplePlans, 7, 0)?.plan.gb).toBe(0)
    expect(cheapest(samplePlans, 31, 1)).toBeNull()
  })
  it('one country: a local plan is cheaper than the region', () => {
    const opts = compareTrip({ countries: ['FR'], days: 15, gb: 5 }, data)
    expect(opts[0]?.kind).toBe('local')
    expect(opts[1]).toMatchObject({ kind: 'region', region: 'EU' })
  })
  it('several European countries: the Europe plan comes first', () => {
    const opts = compareTrip({ countries: ['FR', 'IT', 'DE'], days: 15, gb: 5 }, data)
    expect(opts[0]).toMatchObject({ kind: 'region', region: 'EU' })
    expect(opts[1]?.kind).toBe('local')
    expect(opts[0]!.price).toBeLessThan(opts[1]!.price)
  })
  it('countries in different regions fall back to the global plan', () => {
    expect(bestRegional({ countries: ['FR', 'AE'], days: 7, gb: 3 }, data)?.region).toBe('GLOBAL')
  })
  it('splits days and data evenly for local plans', () => {
    const l = bestLocal({ countries: ['AE', 'QA'], days: 14, gb: 6 }, data)
    expect(l?.picks.map((p) => [p.plan.days >= 7, p.plan.gb >= 3])).toEqual([[true, true], [true, true]])
    expect(l?.price).toBe(l!.picks.reduce((s, p) => s + p.price, 0))
  })
  it('no countries, no options', () => {
    expect(compareTrip({ countries: [], days: 7, gb: 1 }, data)).toEqual([])
  })
})
