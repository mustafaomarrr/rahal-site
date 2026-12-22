import { describe, expect, it } from 'vitest'
import { leadCells, monthDays, weekColumn, weekdayNames, weekStart } from '../../src/lib/calendar'

describe('calendar', () => {
  it('starts the week on Saturday in Arabic and Kurdish, Monday in English', () => {
    expect(weekStart('ar')).toBe(6)
    expect(weekStart('ckb')).toBe(6)
    expect(weekStart('ku')).toBe(6)
    expect(weekStart('en')).toBe(1)
    expect(weekStart('en-GB')).toBe(1)
  })
  it('puts day 1 in the right column', () => {
    const dec = new Date(2026, 11, 1) // Tuesday
    expect(leadCells(dec, 6)).toBe(3)
    expect(leadCells(dec, 1)).toBe(1)
    expect(weekColumn(new Date(2026, 11, 5), 6)).toBe(0) // Saturday
  })
  it('names the columns in order', () => {
    const f = new Intl.DateTimeFormat('en', { weekday: 'short' })
    expect(weekdayNames(f, 6)).toEqual(['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'])
    expect(weekdayNames(f, 1)[0]).toBe('Mon')
  })
  it('counts month days', () => {
    expect(monthDays(new Date(2028, 1, 1))).toBe(29)
  })
})
