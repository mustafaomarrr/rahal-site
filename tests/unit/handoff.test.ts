import { describe, expect, it } from 'vitest'
import { isAppLink, storeLink, superQiLink, utmSource, utmToken } from '../../src/lib/handoff'

describe('utm tokens', () => {
  it('produces lowercase ASCII with underscores', () => {
    expect(utmToken('Hero Planner')).toBe('hero_planner')
    expect(utmToken('AHLAN31')).toBe('ahlan31')
    expect(utmToken('  --guide/Turkey--  ')).toBe('guide_turkey')
  })
  it('follows the live convention website_<placement>_<page>[_<detail>]_<locale>', () => {
    expect(utmSource({ page: 'home', placement: 'hero_planner', locale: 'ar' })).toBe('website_hero_planner_home_ar')
    expect(utmSource({ page: 'offers', placement: 'offer_card', detail: 'AHLAN31', locale: 'ku' })).toBe('website_offer_card_offers_ahlan31_ku')
  })
})

describe('superQiLink', () => {
  it('matches the live link.qi.iq pattern exactly', () => {
    const link = superQiLink({ page: 'blog', placement: 'esim_guide', locale: 'ar' })
    expect(link).toBe('https://link.qi.iq/app/3488020199034012/h5/%2Findex.html%3Futm_source%3Dwebsite_esim_guide_blog_ar')
  })
  it('never carries anything but the utm (no unconfirmed intent parameters)', () => {
    const decoded = decodeURIComponent(superQiLink({ page: 'flights', placement: 'trip_card', locale: 'en' }).split('/h5/')[1])
    expect(decoded).toBe('/index.html?utm_source=website_trip_card_flights_en')
  })
})

describe('store links', () => {
  it('tags App Store and Google Play like /openapp/rahal does', () => {
    expect(storeLink('appstore', { page: 'app', placement: 'handoff', locale: 'ar' })).toBe(
      'https://apps.apple.com/iq/app/superqi/id6450545056?utm_source=website_handoff_app_appstore_ar',
    )
    const play = storeLink('playstore', { page: 'app', placement: 'handoff', locale: 'ar' })
    expect(play).toContain('id=iq.qicard.qipay.prod&utm_source=website_handoff_app_playstore_ar')
    expect(play).toContain('referrer=utm_source%3Dwebsite_handoff_app_playstore_ar')
  })
})

describe('isAppLink', () => {
  it('recognises link.qi.iq and /openapp/rahal links from live content', () => {
    expect(isAppLink('https://link.qi.iq/app/3488020199034012/h5/%2Findex.html%3Futm_source%3Dwebsite_aqsati_blog_ar')).toBe(true)
    expect(isAppLink('https://www.rahal.net/openapp/rahal?utm_source=website')).toBe(true)
    expect(isAppLink('/openapp/rahal')).toBe(true)
    expect(isAppLink('https://www.rahal.net/blog')).toBe(false)
  })
})
