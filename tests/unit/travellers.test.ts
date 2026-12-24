import { describe, expect, it } from 'vitest'
import { MAX_SAVED, SAMPLE_TRAVELLERS, type SavedTraveller } from '../../src/data/account'
import { ageOn, savedProblem, typeOf } from '../../src/lib/checks'
import { parseDay } from '../../src/lib/day-price'
import { putTraveller, readTraveller } from '../../src/scripts/account-store'
import { travellerMeta } from '../../src/scripts/traveller-meta'

const now = new Date(2026, 11, 24)
const whole = { first: 'ALI', last: 'HASSAN', dob: '1990-04-12', passport: 'A00000001', expiry: '2031-04-12' }
const words = { nat: { IQ: 'Iraq' }, types: { adult: 'Adult', child: 'Child', infant: 'Infant' }, w: { passport: 'Passport {n}', noPassport: 'No passport', expired: 'Expired' } }

describe('saving a traveller', () => {
  it('accepts a whole traveller, and one whose passport comes later', () => {
    for (const k of ['first', 'last', 'dob', 'passport', 'expiry'] as const) {
      expect(savedProblem(k, whole, now)).toBeNull()
      expect(savedProblem(k, { ...whole, passport: '', expiry: '' }, now)).toBeNull()
    }
  })
  it('never keeps half a passport', () => {
    expect(savedProblem('expiry', { ...whole, expiry: '' }, now)).toBe('required')
    expect(savedProblem('passport', { ...whole, passport: ' ' }, now)).toBe('required')
  })
  it('names each problem', () => {
    expect(savedProblem('first', { ...whole, first: '' }, now)).toBe('required')
    expect(savedProblem('last', { ...whole, last: 'حسن' }, now)).toBe('name')
    expect(savedProblem('dob', { ...whole, dob: '2026-12-24' }, now)).toBe('age')
    expect(savedProblem('passport', { ...whole, passport: '12' }, now)).toBe('passport')
    expect(savedProblem('expiry', { ...whole, expiry: '2026-12-24' }, now)).toBe('expiry')
  })
})

describe('the saved list', () => {
  it('reads its own samples back unchanged', () => {
    for (const t of SAMPLE_TRAVELLERS) expect(readTraveller({ ...t })).toEqual(t)
  })
  it('drops broken entries and half passports', () => {
    expect(readTraveller({ first: 'ALI', last: '', dob: '1990-04-12' })).toBeNull()
    expect(readTraveller({ first: 'ALI', last: 'HASSAN' })).toBeNull()
    expect(readTraveller({ ...whole, id: 'x', expiry: '' })).toEqual({ id: 'x', title: 'mr', first: 'ALI', last: 'HASSAN', dob: '1990-04-12', nat: 'IQ' })
  })
  it('updates the same person instead of adding them twice, and stops at the limit', () => {
    const t = readTraveller({ ...whole, id: 'new', title: 'mr' }) as SavedTraveller
    const next = putTraveller(SAMPLE_TRAVELLERS, t)!
    expect(next).toHaveLength(SAMPLE_TRAVELLERS.length)
    expect(next[0].id).toBe('sample-1')
    const full = Array.from({ length: MAX_SAVED }, (_, i) => ({ ...t, id: String(i), first: `ALI ${'ABCDEFGHI'[i]}` }))
    expect(putTraveller(full, t)).toBeNull()
  })
  it('says who they are today', () => {
    expect(travellerMeta(SAMPLE_TRAVELLERS[0], words, now)).toBe('Adult · Iraq · Passport \u2066•••001\u2069')
    expect(travellerMeta({ ...SAMPLE_TRAVELLERS[2], passport: undefined, expiry: undefined }, words, now)).toBe('Child · Iraq · No passport')
    expect(travellerMeta({ ...SAMPLE_TRAVELLERS[0], expiry: '2026-01-01' }, words, now)).toContain('Expired')
  })
  it('sorts ages into airline types', () => {
    expect([1, 2, 11, 12].map(typeOf)).toEqual(['infant', 'child', 'child', 'adult'])
    expect(ageOn(parseDay('2018-03-21')!, now)).toBe(8)
  })
})
