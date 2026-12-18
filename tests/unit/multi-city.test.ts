import { describe, expect, it } from 'vitest'
import { checkLegs, formatLegs, legFare, legMinutes, parseLegs } from '../../src/lib/multi-city'

describe('multi-city', () => {
  it('reads and writes legs in the URL', () => {
    const s = 'BGW.IST.2027-01-10~IST.DXB.2027-01-14'
    expect(parseLegs(s)).toEqual([
      { from: 'BGW', to: 'IST', date: '2027-01-10' },
      { from: 'IST', to: 'DXB', date: '2027-01-14' },
    ])
    expect(formatLegs(parseLegs(s))).toBe(s)
  })
  it('drops broken legs and keeps at most four', () => {
    expect(parseLegs('BGW.BGW.2027-01-10~x.IST.2027-01-10~BGW.IST.nope')).toEqual([])
    expect(parseLegs(Array(6).fill('BGW.IST.2027-01-10').join('~'))).toHaveLength(4)
  })
  it('gives longer flights more time and a higher fare', () => {
    expect(legMinutes('BGW', 'LHR', 0)).toBeGreaterThan(legMinutes('BGW', 'AMM', 0))
    expect(legMinutes('BGW', 'IST', 1)).toBeGreaterThan(legMinutes('BGW', 'IST', 0))
    const d = new Date(2027, 0, 12)
    expect(legFare(300000, 'BGW', 'KUL', d)).toBeGreaterThan(legFare(300000, 'BGW', 'AMM', d))
    expect(legMinutes('BGW', 'IST', 0)).toBeGreaterThan(150)
    expect(legMinutes('BGW', 'IST', 0)).toBeLessThan(240)
  })
  it('flags a missing place, the same place, a bad date and dates out of order', () => {
    const legs = [
      { from: 'BGW', to: 'IST', date: '2027-01-10' },
      { from: 'IST', to: '', date: '2027-01-12' },
      { from: 'DXB', to: 'DXB', date: '2027-01-12' },
      { from: 'DXB', to: 'BGW', date: '2027-01-01' },
    ]
    expect(checkLegs(legs, '2027-01-01', '2027-12-01')).toEqual([null, 'to', 'same', 'order'])
    expect(checkLegs([{ from: 'BGW', to: 'IST', date: '2026-01-01' }], '2027-01-01', '2027-12-01')).toEqual(['date'])
  })
})
