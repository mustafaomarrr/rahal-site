import { describe, expect, it } from 'vitest'
import guides from '../../src/data/guides.json'
import { WHERE_TO_GO, picksFor } from '../../src/data/where-to-go'

describe('where to go this month', () => {
  it('only names guides that exist', () => {
    const slugs = new Set(guides.map((g) => g.slug))
    for (const p of WHERE_TO_GO.picks) expect(slugs.has(p.guide), p.guide).toBe(true)
  })
  it('fills the row every month, one card per guide', () => {
    for (let m = 1; m <= 12; m++) {
      const picks = picksFor(m)
      expect(picks.length, `month ${m}`).toBe(WHERE_TO_GO.max)
      expect(new Set(picks.map((p) => p.guide)).size, `month ${m}`).toBe(picks.length)
    }
  })
})
