import { describe, expect, it } from 'vitest'
import { MY_ESIMS } from '../../src/data/my-esims'
import { dataAmount, gbLeft, isLow, shareLeft } from '../../src/lib/my-esims'

describe('my eSIMs', () => {
  it('counts what is left', () => {
    expect(gbLeft({ gb: 3, usedGb: 2.55 })).toBeCloseTo(0.45)
    expect(gbLeft({ gb: 3, usedGb: 4 })).toBe(0)
    expect(gbLeft({ gb: 0, usedGb: 9 })).toBe(Infinity)
    expect(shareLeft({ gb: 0, usedGb: 9 })).toBe(1)
    expect(shareLeft({ gb: 10, usedGb: 7.4 })).toBeCloseTo(0.26)
  })
  it('flags low data only on active limited plans', () => {
    expect(isLow({ gb: 3, usedGb: 2.55, status: 'active' })).toBe(true)
    expect(isLow({ gb: 3, usedGb: 2.55, status: 'expired' })).toBe(false)
    expect(isLow({ gb: 0, usedGb: 50, status: 'active' })).toBe(false)
    expect(isLow({ gb: 5, usedGb: 1, status: 'active' })).toBe(false)
  })
  it('shows small amounts in MB', () => {
    expect(dataAmount(0.45)).toEqual({ value: 460, unit: 'MB' })
    expect(dataAmount(2.6)).toEqual({ value: 2.6, unit: 'GB' })
    expect(dataAmount(5)).toEqual({ value: 5, unit: 'GB' })
  })
  it('has unique ids and refs, and sample codes only', () => {
    expect(new Set(MY_ESIMS.map((e) => e.id)).size).toBe(MY_ESIMS.length)
    expect(new Set(MY_ESIMS.map((e) => e.ref)).size).toBe(MY_ESIMS.length)
    for (const e of MY_ESIMS) expect(e.code.startsWith('SAMPLE-')).toBe(true)
  })
})
