import { describe, expect, it } from 'vitest'
import { instalments, monthlyPart, roundUp, SHOWN_MONTHS } from '../../src/lib/aqsati'
import { INSTALMENT_MONTHS } from '../../src/data/payments'

describe('aqsati', () => {
  it('the card figure is the first instalment at checkout', () => {
    for (const total of [99_000, 250_000, 1_234_567, 3_000_000]) {
      for (const n of INSTALMENT_MONTHS) expect(monthlyPart(total, n)).toBe(instalments(total, n)[0])
    }
  })
  it('parts add up to the total', () => {
    for (const total of [99_000, 1_234_567]) for (const n of INSTALMENT_MONTHS) expect(instalments(total, n).reduce((a, b) => a + b, 0)).toBe(total)
  })
  it('cards show the first plan, rounded up', () => {
    expect(SHOWN_MONTHS).toBe(INSTALMENT_MONTHS[0])
    expect(monthlyPart(1_000_000)).toBe(roundUp(1_000_000 / SHOWN_MONTHS))
  })
})
