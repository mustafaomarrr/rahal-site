import { describe, expect, it } from 'vitest'
import { dayFactor, stayFactor } from '../../src/lib/day-price'

describe('stayFactor', () => {
  it('averages every night from check-in to the night before check-out', () => {
    const a = new Date(2027, 2, 1)
    const b = new Date(2027, 2, 4)
    const want = (dayFactor(new Date(2027, 2, 1), 'IST') + dayFactor(new Date(2027, 2, 2), 'IST') + dayFactor(new Date(2027, 2, 3), 'IST')) / 3
    expect(stayFactor(a, b, 'IST')).toBeCloseTo(want, 10)
  })
  it('treats a same-day or reversed stay as one night', () => {
    const a = new Date(2027, 2, 1)
    expect(stayFactor(a, a, 'IST')).toBeCloseTo(dayFactor(a, 'IST'), 10)
  })
})
