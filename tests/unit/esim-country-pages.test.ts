import { describe, expect, it } from 'vitest'
import { esimCountryPages, esimCountryPath, slugify } from '../../src/lib/esim-country-pages'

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
    expect(esimCountryPath('TR')).toBe('/services/esim/turkiye')
    expect(esimCountryPath('AE')).toBe('/services/esim/united-arab-emirates')
    expect(pages.find((p) => p.code === 'TR')?.guide).toBe('turkiye')
    expect(pages.find((p) => p.code === 'TR')?.routes.map((r) => r.to)).toEqual(['IST'])
    expect(esimCountryPath('EU')).toBeNull()
  })

  it('makes ASCII slugs', () => {
    expect(slugify('Côte d’Ivoire')).toBe('cote-divoire')
    expect(slugify('Bosnia & Herzegovina')).toBe('bosnia-and-herzegovina')
  })
})
