import { describe, expect, it } from 'vitest'
import { calm, countLabel, leadPosts, leadingPlace, minutesFor, offerState, postTopics, postsFor, relatedPosts } from '../../src/lib/blog'
import { BLOG } from '../../src/data/blog'
import { renderMarkdown } from '../../src/lib/editorial'
import { editorial } from '../../src/i18n/pages/editorial'

const find = (slug: string) => postsFor('ar').find((p) => p.slug === slug)!

describe('blog text', () => {
  it('drops emoji and flags but keeps line breaks and signs', () => {
    expect(calm('1. لبنان 🇱🇧 (فيزا)\n- ✈️ رحلة')).toBe('1. لبنان (فيزا)\n- رحلة')
    expect(calm('Rahal™ ©')).toBe('Rahal™ ©')
  })
  it('counts minutes with the right Arabic plural', () => {
    const forms = editorial.ar.blog.minutes
    expect(minutesFor(20)).toBe(1)
    expect(countLabel(2, forms, 'ar')).toBe('دقيقتين قراءة')
    expect(countLabel(5, forms, 'ar')).toBe('5 دقائق قراءة')
    expect(countLabel(12, forms, 'ar')).toBe('12 دقيقة قراءة')
  })
})

describe('blog lists', () => {
  it('leads with posts written in the page language and puts ended offers last', () => {
    for (const p of leadPosts(postsFor('en'), 'en')) expect(p.body.en).toBeTruthy()
    const states = postsFor('ar').map(offerState)
    expect(states.lastIndexOf('active')).toBeLessThan(states.indexOf('ended'))
  })
  it('relates posts by country first and never to an ended offer', () => {
    expect(relatedPosts(find('giza-pyramids-secrets'), 'ar')[0]?.slug).toBe('cairo-tourist-places')
    for (const p of postsFor('ar')) {
      const next = relatedPosts(p, 'ar')
      expect(next).toHaveLength(BLOG.related)
      expect(next.some((x) => x.slug === p.slug || offerState(x) === 'ended')).toBe(false)
    }
  })
  it('gives a post about one country the places topic', () => {
    expect(postTopics(find('istanbul-tourist-places'))).toContain('places')
  })
})

describe('places in a post', () => {
  it('finds the place a heading starts with', () => {
    expect(leadingPlace('2. تركيا — إسطنبول، طرابزون')?.iso).toBe('TR')
    expect(leadingPlace('1. Lebanon 🇱🇧 (visa on arrival)')?.iso).toBe('LB')
    expect(leadingPlace('شنو أرخص دولة تسافر لها؟')).toBeNull()
  })
  it('draws pictures only when the page asks for them, neighbours in one block', () => {
    const md = 'أ\n\n<div>\n<img src="/a.webp" alt="1">\n<img src="/b.webp" alt="2">\n</div>\n\nب'
    expect(renderMarkdown(md, 'ar').html).not.toContain('img')
    const { html } = renderMarkdown(md, 'ar', { image: (src, alt) => `<img src="${src}" alt="${alt}">` })
    expect(html).toContain('data-n="2"')
    expect(html.match(/md-photos/g)).toHaveLength(1)
  })
})
