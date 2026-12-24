import { describe, expect, it } from 'vitest'
import { bannerFile, bannerRow, sameShape, type BannerPictures, type BannerScreen, type BannerSize } from '../../src/lib/banners'

// The rules, tested on fixed shapes, so choosing other sizes in home-banners.ts doesn't touch them.
const BANNER_SIZES: Record<BannerScreen, BannerSize> = { phone: { width: 1600, height: 800 }, tablet: { width: 1600, height: 800 }, laptop: { width: 2400, height: 800 } }

const wide: BannerPictures = { image: 'a.webp', byLocale: { en: 'a-en.webp' } }
const full: BannerPictures = { ...wide, phone: { image: 'a-phone.webp', byLocale: { en: 'a-phone-en.webp' } } }

describe('homepage banner pictures', () => {
  it('uses the language version, else the main picture', () => {
    expect(bannerFile(wide, 'laptop', BANNER_SIZES, 'en')).toBe('a-en.webp')
    expect(bannerFile(wide, 'laptop', BANNER_SIZES, 'ku')).toBe('a.webp')
  })
  it('shares the phone picture with tablets, which have the same shape', () => {
    expect(bannerFile(full, 'tablet', BANNER_SIZES, 'en')).toBe('a-phone-en.webp')
  })
  it('never puts the wide picture in a phone slot of another shape', () => {
    expect(bannerFile(wide, 'phone', BANNER_SIZES, 'ar')).toBeNull()
  })
  it("'placeholder' keeps the phone shape; 'wide' moves the whole row to the laptop shape", () => {
    expect(bannerRow([full, wide], 'phone', BANNER_SIZES, 'ar', 'placeholder')).toEqual({ size: BANNER_SIZES.phone, files: ['a-phone.webp', null] })
    expect(bannerRow([full, wide], 'phone', BANNER_SIZES, 'ar', 'wide')).toEqual({ size: BANNER_SIZES.laptop, files: ['a.webp', 'a.webp'] })
    expect(bannerRow([full, full], 'phone', BANNER_SIZES, 'ar', 'wide').size).toEqual(BANNER_SIZES.phone)
  })
  it('knows shapes, not pixels: the SuperQi banner fits the laptop slot', () => {
    expect(sameShape({ width: 2997, height: 999 }, BANNER_SIZES.laptop)).toBe(true)
    expect(sameShape({ width: 1200, height: 490 }, BANNER_SIZES.laptop)).toBe(false)
    expect(sameShape({ width: 1280, height: 640 }, BANNER_SIZES.phone)).toBe(true)
  })
})
