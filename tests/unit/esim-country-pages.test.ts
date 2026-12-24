import { describe, expect, it } from 'vitest'
import { countryPlans, esimCountryPages, esimCountryPath, planPath, slugify, switchPath } from '../../src/lib/esim-country-pages'
import { samplePlans } from '../../src/data/search-sample'

describe('eSIM country pages', () => {
  const pages = esimCountryPages()

  it('gives every country one unique, plain URL word', () => {
    const slugs = pages.map((p) => p.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
    expect(slugs).not.toContain('check')
    expect(pages.find((p) => p.code === 'IL')).toBeUndefined()
  })

  it('uses the travel guide slug and links routes', () => {
    expect(esimCountryPath('TR', 'en')).toBe('/services/esim/turkiye')
    expect(esimCountryPath('AE', 'ku')).toBe('/services/esim/united-arab-emirates')
    expect(pages.find((p) => p.code === 'TR')?.guide).toBe('turkiye')
    expect(pages.find((p) => p.code === 'TR')?.routes.map((r) => r.to)).toEqual(['IST'])
    expect(esimCountryPath('EU', 'ar')).toBeNull()
  })

  it('builds English and Kurdish only for popular countries, and sends the rest to that country\'s plans', () => {
    expect(pages.every((p) => p.locales.includes('ar'))).toBe(true)
    expect(esimCountryPath('TD', 'ar')).toBe('/services/esim/chad')
    expect(esimCountryPath('TD', 'en')).toBeNull()
    expect(switchPath('en', '/services/esim/chad')).toBe('/search/esim?country=TD')
    expect(switchPath('en', '/services/esim/turkiye')).toBe('/services/esim/turkiye')
    expect(switchPath('ku', '/services/esim/check')).toBe('/services/esim/check')
  })

  it('shows the same plans and prices as the plan page', () => {
    for (const { id, ...plan } of countryPlans) expect(samplePlans[id - 1]).toEqual(plan)
    expect(planPath(3, 'TR')).toBe('/esim/plan/3?country=TR')
  })

  it('makes ASCII slugs', () => {
    expect(slugify('Côte d’Ivoire')).toBe('cote-divoire')
    expect(slugify('Bosnia & Herzegovina')).toBe('bosnia-and-herzegovina')
  })
})
