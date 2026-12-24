/**
 * Share picture for a page (Open Graph + Twitter/X card), chosen from data by page type. Settings:
 * src/data/share.ts; alt text: src/i18n/pages/share.ts. Returns null when the type has no picture (the default
 * card is used then).
 */
import { getImage } from 'astro:assets'
import { SHARE } from '../data/share'
import { EXTRAS } from '../data/guide-local'
import guides from '../data/guides.json'
import { share } from '../i18n/pages/share'
import { liveImage } from './images'
import { pick, tr, type Locale } from './i18n'
import type { SitePhoto } from '../data/photos'

/** What the page is, so the right picture can be found. `place` is the city or country name in the page's language. */
export type ShareFor =
  | { kind: 'home' }
  | { kind: 'esim' }
  | { kind: 'guide'; guide: string; place: string }
  | { kind: 'route'; guide: string; place: string }
  | { kind: 'esim-country'; guide?: string | null; place: string }
  /** A blog post: Rahal's designed cover (`cover`, Arabic words on it, so Arabic posts only), else the post's photo. */
  | { kind: 'post'; cover?: string | null; coverAlt?: string; photo: SitePhoto }

export type ShareImage = { src: string; width: number; height: number; alt: string }

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${SHARE.width}&h=${SHARE.height}&q=${SHARE.quality}&fm=jpg`

/** A local photo cropped to the card size (JPEG, the format every platform reads). Null when it is too small. */
async function local(path: string | null | undefined, alt: string): Promise<ShareImage | null> {
  const file = liveImage(path)
  if (!file || file.width < SHARE.width || file.height < SHARE.height) return null
  const { width, height } = SHARE
  const img = await getImage({ src: file, width, height, fit: 'cover', position: 'center', format: 'jpg', quality: SHARE.quality })
  return { src: img.src, width, height, alt }
}

/** The destination's travel guide photo: the free Unsplash photo when the guide has one, else the guide's own photo. */
async function guidePhoto(slug: string | null | undefined, alt: string): Promise<ShareImage | null> {
  if (!slug) return null
  const extra = EXTRAS[slug]
  if (extra?.photo) return { src: unsplash(extra.photo), width: SHARE.width, height: SHARE.height, alt }
  const g = (guides as { slug: string; photo?: string | null }[]).find((x) => x.slug === slug)
  return g?.photo ? local(g.photo, alt) : null
}

export async function shareImage(page: ShareFor | undefined, locale: Locale): Promise<ShareImage | null> {
  if (!SHARE.on || !page) return null
  const t = pick(share, locale, 'share')
  switch (page.kind) {
    case 'home':
      return local(SHARE.home, t.home)
    case 'esim':
      return local(SHARE.esim[locale], t.esim)
    case 'esim-country':
      return (await guidePhoto(page.guide, t.place.replace('{place}', page.place))) ?? local(SHARE.esim[locale], t.esim)
    case 'post': {
      const alt = tr(page.photo.alt, locale)
      const cover = await local(page.cover, page.coverAlt ?? alt)
      if (cover) return cover
      return page.photo.id ? { src: unsplash(page.photo.id), width: SHARE.width, height: SHARE.height, alt } : local(page.photo.src, alt)
    }
    default:
      return guidePhoto(page.guide, t.place.replace('{place}', page.place))
  }
}
