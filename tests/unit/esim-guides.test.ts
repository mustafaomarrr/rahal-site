import { describe, expect, it } from 'vitest'
import { ESIM_GUIDES, ESIM_HELP, guideForBrand, guidePath, helpPath } from '../../src/data/esim-guides'
import { ESIM_BRANDS } from '../../src/data/esim-devices'
import { esimGuides } from '../../src/i18n/pages/esim-guides'
import { esimInstall } from '../../src/i18n/pages/esim-install'
import { LOCALES, pick } from '../../src/lib/i18n'

describe('eSIM guides', () => {
  it('has unique plain slugs', () => {
    for (const list of [ESIM_GUIDES, ESIM_HELP]) {
      const slugs = list.map((g) => g.slug)
      expect(new Set(slugs).size).toBe(slugs.length)
      for (const s of slugs) expect(s).toMatch(/^[a-z0-9-]+$/)
    }
  })
  it('maps phone brands to guides', () => {
    expect(guideForBrand('Apple').id).toBe('iphone')
    expect(guideForBrand('Google').id).toBe('pixel')
    expect(guideForBrand('Xiaomi').id).toBe('android')
    for (const g of ESIM_GUIDES) for (const b of g.brands) expect(b in ESIM_BRANDS).toBe(true)
    expect(guidePath('pixel')).toBe('/services/esim/install/google-pixel')
    expect(helpPath('not-working')).toBe('/services/esim/help/not-working')
  })
  it('has steps for every method in every language', () => {
    for (const l of LOCALES) {
      const c = pick(esimGuides, l)
      const ins = pick(esimInstall, l)
      for (const g of ESIM_GUIDES) {
        const p = g.installCopy ? ins.platforms[g.installCopy] : c.other
        for (const m of g.methods) expect(p.methods[m]?.steps.length ?? 0).toBeGreaterThan(0)
        expect(c.phones[g.id]).toBeTruthy()
        expect(c.faq[g.id].length).toBeGreaterThanOrEqual(3)
      }
      for (const h of ESIM_HELP) expect(c.help[h.id].title).toBeTruthy()
      for (const id of ['data-roaming', 'switch-lines'] as const) for (const g of ESIM_GUIDES) expect(c.help[id].steps[g.id].length).toBeGreaterThan(0)
    }
  })
})
