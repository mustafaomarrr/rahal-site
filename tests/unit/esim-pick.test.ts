import { describe, expect, it } from 'vitest'
import { lengthFor, lengthsOf, plansFor, withData } from '../../src/lib/esim-pick'
import { regionalPlans, samplePlans } from '../../src/data/search-sample'

const sets = [samplePlans, ...Object.values(regionalPlans)]

describe('eSIM plans for a trip', () => {
  it('offers one plan per data size, and only plans that last the trip', () => {
    for (const plans of sets)
      for (const need of [1, 7, 8, 15, 30]) {
        const list = plansFor(plans, need)
        expect(list.length).toBeGreaterThan(0)
        expect(new Set(list.map((p) => p.gb)).size).toBe(list.length)
        for (const p of list) {
          expect(p.days).toBeGreaterThanOrEqual(need)
          // Nothing cheaper of this size lasts as long.
          expect(plans.filter((x) => x.gb === p.gb && x.days >= need && x.price < p.price)).toEqual([])
        }
      }
  })
  it('goes from the smallest to unlimited', () => {
    expect(plansFor(samplePlans, 7).map((p) => p.gb)).toEqual([1, 3, 5, 10, 20, 0])
    expect(plansFor(samplePlans, 30).map((p) => p.gb)).toEqual([5, 10, 20, 0])
  })
  it('picks the data asked for, or the next bigger plan', () => {
    const week = plansFor(samplePlans, 7)
    expect(withData(week, 3)?.gb).toBe(3)
    expect(withData(week, 0)?.gb).toBe(0)
    expect(withData(plansFor(samplePlans, 30), 1)?.gb).toBe(5)
    expect(withData(plansFor(regionalPlans.CAU!, 7), 20)?.gb).toBe(10)
  })
  it('has the same lengths everywhere, and a trip gets the shortest that lasts', () => {
    const lengths = lengthsOf(samplePlans)
    for (const plans of sets) expect(lengthsOf(plans)).toEqual(lengths)
    expect(lengthFor(lengths, 5)).toBe(7)
    expect(lengthFor(lengths, 10)).toBe(15)
    expect(lengthFor(lengths, 30)).toBe(30)
  })
})
