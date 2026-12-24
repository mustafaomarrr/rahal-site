import { describe, expect, it } from 'vitest'
import { ageOn, fieldProblem, validCardExpiry, validEmail, validPassport, validPhone, type TravellerType } from '../../src/lib/checks'
import { checkoutReturn } from '../../src/lib/return-path'
import { sampleTraveller } from '../../src/lib/sample-traveller'

const now = new Date(2026, 11, 24)
const trip = { type: 'adult' as TravellerType, travel: new Date(2027, 0, 14), last: new Date(2027, 0, 18), now }

describe('checkout fields', () => {
  it('phones', () => {
    for (const p of ['+964 770 123 4567', '009647701234567', '0770 123 4567', '7701234567', '٠٧٧٠ ١٢٣ ٤٥٦٧', '+964 (0) 770-123-4567', '+90 532 123 45 67']) expect(validPhone(p)).toBe(true)
    for (const p of ['123', '+964 770 123', '0660 123 4567', 'abc', '+964 660 123 4567', '5321234567']) expect(validPhone(p)).toBe(false)
  })
  it('emails and passports', () => {
    for (const e of ['ali@example.com', ' a.b+c@mail.co.uk ']) expect(validEmail(e)).toBe(true)
    for (const e of ['ali', 'ali@', 'ali@mail', 'a b@mail.com', 'ali@mail.']) expect(validEmail(e)).toBe(false)
    for (const p of ['A12345678', 'a123456', 'A١٢٣٤٥٦٧٨', '123456789']) expect(validPassport(p)).toBe(true)
    for (const p of ['A1234', 'A123456789', 'ABCDEFGH', 'أ12345678', 'A-1234567']) expect(validPassport(p)).toBe(false)
  })
  it('names in English letters', () => {
    expect(fieldProblem('first', "Al-Hassan o'neil", trip)).toBe(null)
    expect(fieldProblem('first', 'علي', trip)).toBe('name')
    expect(fieldProblem('last', '  ', trip)).toBe('required')
  })
  it('the passport outlives the trip', () => {
    expect(fieldProblem('expiry', '2027-01-18', trip)).toBe('expiry')
    expect(fieldProblem('expiry', '2027-01-19', trip)).toBe(null)
  })
  it('ages on the travel day', () => {
    expect(ageOn(new Date(2015, 0, 14), trip.travel)).toBe(12)
    expect(ageOn(new Date(2015, 0, 15), trip.travel)).toBe(11)
    const age = (type: TravellerType, dob: string) => fieldProblem('dob', dob, { ...trip, type })
    expect(age('adult', '2015-01-14')).toBe(null)
    expect(age('adult', '2015-01-15')).toBe('age')
    expect(age('child', '2015-01-15')).toBe(null)
    expect(age('child', '2025-01-15')).toBe('age')
    expect(age('infant', '2025-01-15')).toBe(null)
    expect(age('infant', '2025-01-14')).toBe('age')
    expect(age('infant', '2026-12-24')).toBe('age')
  })
  it('sample travellers pass for any type, place and trip date', () => {
    for (const ahead of [0, 7, 21, 200, 360, 700]) {
      const travel = new Date(2026, 11, 24 + ahead)
      for (const type of ['adult', 'child', 'infant'] as const) for (let n = 0; n < 9; n++) {
        const days = { type, travel, last: new Date(2026, 11, 31 + ahead), now }
        const s = sampleTraveller(n, days)
        for (const k of ['first', 'last', 'dob', 'passport', 'expiry'] as const) expect(fieldProblem(k, s[k], days)).toBe(null)
      }
    }
  })
  it('card expiry', () => {
    for (const x of ['12/26', '01/27', '12/40']) expect(validCardExpiry(x, now)).toBe(true)
    for (const x of ['99/99', '13/28', '00/28', '11/26', '12/99', '1228', '']) expect(validCardExpiry(x, now)).toBe(false)
  })
})

describe('back to checkout after signing in', () => {
  const at = 'https://rahal.test'
  it('keeps the trip', () => {
    for (const p of ['/checkout?kind=hotel&hotel=1&dest=IST', '/en/checkout?kind=esim&plan=2', '/ku/checkout']) expect(checkoutReturn(p, at)).toBe(p)
  })
  it('goes nowhere else', () => {
    for (const p of [null, '', 'checkout', 'account', '/account', '/checkout/../account', '//evil.test/checkout', '/\\evil.test/checkout', '/\t/evil.test/checkout', 'https://evil.test/checkout', 'javascript:alert(1)', '/fr/checkout']) expect(checkoutReturn(p, at)).toBe(null)
  })
})
