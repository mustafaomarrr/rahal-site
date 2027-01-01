import { describe, expect, it } from 'vitest'
import { longDate } from '../../src/lib/date-locale'

describe('longDate', () => {
  it('writes Kurdish months in Kurdish, whatever the browser knows', () => {
    const f = longDate('ckb-IQ-u-nu-latn')
    expect(f(new Date(2027, 0, 1))).toBe('1ی کانوونی دووەمی 2027')
    expect(f(new Date(2027, 11, 31))).toBe('31ی کانوونی یەکەمی 2027')
  })
  it('keeps Iraqi Arabic and English as they were', () => {
    expect(longDate('ar-IQ-u-nu-latn')(new Date(2027, 0, 1))).toBe('1 كانون الثاني 2027')
    expect(longDate('en-GB')(new Date(2027, 0, 1))).toBe('1 January 2027')
  })
})
