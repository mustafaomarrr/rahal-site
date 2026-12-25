import { describe, expect, it } from 'vitest'
import { dayName, leadCells, monthDays, weekColumn, weekdayNames, weekStart } from '../../src/lib/calendar'

describe('calendar', () => {
  it('starts the week on Saturday in every language', () => {
    expect(weekStart('ar')).toBe(6)
    expect(weekStart('ckb')).toBe(6)
    expect(weekStart('ku')).toBe(6)
    expect(weekStart('en')).toBe(6)
    expect(weekStart('en-GB')).toBe(6)
  })
  it('puts day 1 in the right column', () => {
    const dec = new Date(2026, 11, 1) // Tuesday
    expect(leadCells(dec, 6)).toBe(3)
    expect(leadCells(dec, 1)).toBe(1)
    expect(weekColumn(new Date(2026, 11, 5), 6)).toBe(0) // Saturday
  })
  it('names the columns in order, Saturday first and Friday last', () => {
    expect(weekdayNames('ar')).toEqual(['سبت', 'أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة'])
    expect(weekdayNames('en-GB')).toEqual(['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'])
    expect(weekdayNames('ku')).toEqual(['شەممە', 'یەک', 'دوو', 'سێ', 'چوار', 'پێنج', 'هەینی'])
    expect(weekdayNames('ckb')).toEqual(weekdayNames('ku'))
  })
  it('puts every day under its own name for two years', () => {
    const real = new Intl.DateTimeFormat('en', { weekday: 'short' })
    for (const lang of ['ar', 'en', 'ku'])
      for (let i = 0; i < 731; i++) {
        const d = new Date(2026, 11, 1 + i)
        const col = weekColumn(d, weekStart(lang))
        expect(weekdayNames('en')[col]).toBe(real.format(d))
        expect(dayName(d, lang).startsWith(weekdayNames(lang)[col])).toBe(true)
      }
  })
  it('counts month days', () => {
    expect(monthDays(new Date(2028, 1, 1))).toBe(29)
  })
})
