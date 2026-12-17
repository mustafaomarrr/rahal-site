import { describe, expect, it } from 'vitest'
import { HEADROOM, HOURS, PLAN_SIZES, PRESETS, TRIP_DAYS, USAGE } from '../../src/data/esim-data-usage'
import { esimDataSteps } from '../../src/data/search-sample'
import { mbPerDay, roundGb, suggestPlan, tripGb } from '../../src/lib/esim-data'

describe('eSIM data helper figures', () => {
  it('suggests the same plan sizes the results page sells', () => {
    expect([...PLAN_SIZES]).toEqual([...esimDataSteps])
  })
  it('presets only use known activities and hour steps', () => {
    for (const p of Object.values(PRESETS)) {
      expect(Object.keys(p).sort()).toEqual(USAGE.map((a) => a.id).sort())
      for (const h of Object.values(p)) expect(HOURS).toContain(h)
    }
  })
  it('presets grow from light to heavy', () => {
    const d = (k: keyof typeof PRESETS) => mbPerDay(USAGE, PRESETS[k])
    expect(d('light')).toBeLessThan(d('normal'))
    expect(d('normal')).toBeLessThan(d('heavy'))
  })
  it('opens on a sensible week', () => {
    const gb = tripGb(USAGE, PRESETS.normal, TRIP_DAYS.start, HEADROOM)
    expect(suggestPlan(gb, PLAN_SIZES)).toBeGreaterThan(1)
  })
})

describe('eSIM data maths', () => {
  const usage = [{ id: 'a', mbPerHour: 100 }, { id: 'b', mbPerHour: 1024 }]
  it('adds hours per activity', () => {
    expect(mbPerDay(usage, { a: 2, b: 0.5 })).toBe(712)
    expect(mbPerDay(usage, {})).toBe(0)
  })
  it('scales by days and headroom', () => {
    expect(tripGb(usage, { b: 1 }, 3, 0)).toBe(3)
    expect(tripGb(usage, { b: 1 }, 2, 0.5)).toBe(3)
  })
  it('picks the smallest plan that covers the estimate', () => {
    expect(suggestPlan(0, [1, 3, 0])).toBe(1)
    expect(suggestPlan(1, [1, 3, 0])).toBe(1)
    expect(suggestPlan(1.01, [1, 3, 0])).toBe(3)
    expect(suggestPlan(50, [1, 3, 0])).toBe(0)
    expect(suggestPlan(50, [1, 3])).toBe(3)
  })
  it('rounds for display', () => {
    expect(roundGb(0)).toBe(0)
    expect(roundGb(0.01)).toBe(0.1)
    expect(roundGb(4.21)).toBe(4.3)
    expect(roundGb(12.2)).toBe(13)
  })
})
