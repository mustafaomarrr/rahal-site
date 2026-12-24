import { describe, expect, it } from 'vitest'
import { stillAhead, todayIso, usable } from '../../src/lib/recent-searches'

const search = (href: string) => ({ service: 'flights', href, label: 'x', detail: '' })

describe('recent searches', () => {
  it('writes today in the visitor\'s own calendar', () => {
    expect(todayIso(new Date(2026, 0, 5, 0, 30))).toBe('2026-01-05')
  })
  it('hides a search once its first day has passed, and keeps today', () => {
    expect(stillAhead('/search/flights?from=BGW&to=IST&dates=2026-12-24', '2026-12-25')).toBe(false)
    expect(stillAhead('/search/flights?dates=2026-12-24_2027-01-03&from=BGW', '2026-12-25')).toBe(false)
    expect(stillAhead('/search/flights?from=BGW&to=IST&dates=2026-12-25', '2026-12-25')).toBe(true)
  })
  it('keeps searches with no date', () => {
    expect(stillAhead('/search/esim?country=TR&days=7', '2026-12-25')).toBe(true)
  })
  it('drops broken entries and links that leave the site', () => {
    expect(usable([search('/search/esim?country=TR'), search('//evil.example'), search('https://evil.example'), null, { href: 3 }]).map((r) => r.href)).toEqual(['/search/esim?country=TR'])
    expect(usable({ oops: 1 })).toEqual([])
  })
})
