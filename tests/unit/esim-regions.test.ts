import { describe, expect, it } from 'vitest'
import { esimPlanId, esimPlans, regionalPlans, samplePlans } from '../../src/data/search-sample'
import { GLOBAL, REGIONS } from '../../src/data/esim-destinations'
import { regionCounts, regionCovers } from '../../src/lib/esim-regions'

describe('regional eSIM plans', () => {
  it('every region on the site has plans', () => {
    expect(Object.keys(regionalPlans)).toEqual([...REGIONS, GLOBAL].map((r) => r.code))
  })
  it('keeps the single-country plans first, so their addresses never move', () => {
    expect(esimPlans.slice(0, samplePlans.length)).toEqual(samplePlans.map((p) => ({ ...p, region: '' })))
  })
  it('a regional plan has its own address, with its own price', () => {
    const id = esimPlanId('EU', 5, 15)
    expect(esimPlans[id - 1]).toEqual({ region: 'EU', gb: 5, days: 15, price: 25000 })
    expect(id).not.toBe(esimPlanId('', 5, 15))
    expect(() => esimPlanId('EU', 7, 7)).toThrow()
  })
  it('a region costs more than one country, for the same size', () => {
    for (const p of esimPlans.filter((x) => x.region)) {
      const one = samplePlans.find((s) => s.gb === p.gb && s.days === p.days)
      if (one) expect(p.price).toBeGreaterThan(one.price)
    }
  })
  it('says how many countries a region covers', () => {
    expect(regionCovers('GCC', 'ar')).toMatchObject({ count: '6 دول' })
    expect(regionCovers('EU', 'en')?.names).toContain('France')
    expect(regionCovers('GLOBAL', 'en')?.names).toEqual([])
    expect(regionCovers('', 'ar')).toBeNull()
    expect(Object.values(regionCounts('ku')).every(Boolean)).toBe(true)
  })
})
