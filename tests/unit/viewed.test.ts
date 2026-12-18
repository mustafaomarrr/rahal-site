import { describe, expect, it } from 'vitest'
import { cityFromSearches, clearViewed, readHomeCity, readViewed, recordViewed, saveHomeCity, type Viewed } from '../../src/lib/viewed'
import { HOME_PERSONAL } from '../../src/data/home-personal'

const mem = () => {
  const m = new Map<string, string>()
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) }
}
const item = (href: string, kind: Viewed['kind'] = 'hotel'): Viewed => ({ kind, href, title: 'T', place: 'P', at: 1 })

describe('viewed pages', () => {
  it('keeps newest first, one entry per page, up to the max', () => {
    const s = mem()
    recordViewed(s, 'ar', item('/hotel/1?dates=a'))
    recordViewed(s, 'ar', item('/esim/plan/2', 'esim'))
    recordViewed(s, 'ar', item('/hotel/1?dates=b'))
    const list = readViewed(s, 'ar')
    expect(list.map((v) => v.href)).toEqual(['/hotel/1?dates=b', '/esim/plan/2'])
    for (let i = 0; i < 20; i++) recordViewed(s, 'ar', item(`/hotel/${i}`))
    expect(readViewed(s, 'ar')).toHaveLength(HOME_PERSONAL.viewedMax)
  })
  it('keeps one list per language and drops bad entries', () => {
    const s = mem()
    recordViewed(s, 'en', item('/en/hotel/1'))
    expect(readViewed(s, 'ar')).toEqual([])
    s.setItem(`${HOME_PERSONAL.viewedKey}:ar`, JSON.stringify([item('//evil.example/x'), { kind: 'flight', href: '/x', title: 'x' }, item('/hotel/2')]))
    expect(readViewed(s, 'ar').map((v) => v.href)).toEqual(['/hotel/2'])
    s.setItem(`${HOME_PERSONAL.viewedKey}:ar`, '{oops')
    expect(readViewed(s, 'ar')).toEqual([])
    clearViewed(s, 'en')
    expect(readViewed(s, 'en')).toEqual([])
  })
})

describe('home city', () => {
  const codes = ['BGW', 'EBL', 'BSR', 'NJF']
  it('reads only a known city', () => {
    const s = mem()
    expect(readHomeCity(s, codes)).toBeNull()
    saveHomeCity(s, 'EBL')
    expect(readHomeCity(s, codes)).toBe('EBL')
    saveHomeCity(s, 'XXX')
    expect(readHomeCity(s, codes)).toBeNull()
  })
  it('takes the newest flight search departure', () => {
    expect(cityFromSearches(['/search/hotels?dest=IST', '/en/search/flights?from=BSR&to=IST', '/search/flights?from=BGW'], codes)).toBe('BSR')
    expect(cityFromSearches(['/search/flights?from=IST&to=BGW'], codes)).toBeNull()
  })
})
