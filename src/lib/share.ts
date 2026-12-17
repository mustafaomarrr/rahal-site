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
import { pick, type Locale } from './i18n'

/** What the page is, so the right picture can be found. `place` is the city or country name in the page's language. */
export type ShareFor =
  | { kind: 'home' }
  | { kind: 'esim' }
  | { kind: 'guide'; guide: string; place: string }
  | { kind: 'route'; guide: string; place: string }
  | { kind: 'esim-country'; guide?: string | null; place: string }

export type ShareImage = { src: string; width: number; height: number; alt: string }

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${SHARE.width}&h=${SHARE.height}&q=${SHARE.quality}&fm=jpg`

/** A local photo resized to the card width (JPEG, the format every platform reads). */
async function local(path: string, alt: string): Promise<ShareImage | null> {
  const file = liveImage(path)
  if (!file) return null
  const width = Math.min(file.width, SHARE.width)
  const img = await getImage({ src: file, width, format: 'jpg', quality: SHARE.quality })
  return { src: img.src, width, height: Math.round((file.height * width) / file.width), alt }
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
      return local(SHARE.esim, t.esim)
    case 'esim-country':
      return (await guidePhoto(page.guide, t.place.replace('{place}', page.place))) ?? local(SHARE.esim, t.esim)
    default:
      return guidePhoto(page.guide, t.place.replace('{place}', page.place))
  }
}
