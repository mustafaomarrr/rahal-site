import { describe, expect, it } from 'vitest'
import { pageNumbers } from '../../src/scripts/pager'

describe('page numbers under a long list', () => {
  it('prints every number while they fit', () => {
    expect(pageNumbers(1, 2)).toEqual([1, 2])
    expect(pageNumbers(4, 7)).toEqual([1, 2, 3, 4, 5, 6, 7])
  })
  it('keeps the ends and the open page, with a gap (0) for the rest', () => {
    expect(pageNumbers(1, 20)).toEqual([1, 2, 3, 4, 5, 0, 20])
    expect(pageNumbers(10, 20)).toEqual([1, 0, 9, 10, 11, 0, 20])
    expect(pageNumbers(20, 20)).toEqual([1, 0, 16, 17, 18, 19, 20])
  })
  it('always holds the open page and never changes its length', () => {
    for (const slots of [5, 7]) for (let pages = slots + 1; pages < 15; pages++) for (let page = 1; page <= pages; page++) {
      const n = pageNumbers(page, pages, slots)
      expect(n).toHaveLength(slots)
      expect(n).toContain(page)
      const real = n.filter(Boolean)
      expect(real).toEqual([...new Set(real)].sort((a, b) => a - b))
    }
  })
})
