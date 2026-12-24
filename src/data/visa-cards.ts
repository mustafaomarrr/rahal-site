/**
 * The visa cards, in order: used by the homepage row and /visa. Each opens its country's guide (src/data/visa.json).
 * `kind` is the short answer on the card for an Iraqi passport, taken from that guide:
 *   free = visa-free · voa = visa on arrival · evisa = apply online · advance = apply before you travel.
 * Rules change: when a guide in visa.json changes, check its `kind` here too.
 */
import { guidePhoto, type SitePhoto } from './photos'
import { tr, type Locale } from '../lib/i18n'
import guides from './guides.json'

export type VisaCardKind = 'free' | 'voa' | 'evisa' | 'advance'
interface VisaCard { slug: string; kind: VisaCardKind; guide?: string; name?: { ar: string; en: string; ku: string }; photo?: SitePhoto }

const CARDS: VisaCard[] = [
  { slug: '2026-vfs', kind: 'advance', guide: 'turkiye' },
  { slug: 'uae-visa-from-iraq', kind: 'evisa', guide: 'united-arab-emirates' },
  { slug: 'lebanon-visa-from-iraq', kind: 'voa', guide: 'lebanon' },
  { slug: 'tunisia-visa-from-iraq', kind: 'free', name: { ar: 'تونس', en: 'Tunisia', ku: 'تونس' }, photo: { src: 'live/visa/tunisia.webp', alt: { ar: 'سيدي بوسعيد بأبوابها الزرقاء', en: 'Sidi Bou Said with its blue doors', ku: 'سیدی بوسەعید بە دەرگا شینەکانی' } } },
  { slug: 'qatar-visa-from-iraq', kind: 'evisa', guide: 'qatar' },
  { slug: 'jordan-visa-from-iraq', kind: 'advance', guide: 'jordan' },
  { slug: 'bali-visa-iraq', kind: 'evisa', guide: 'indonesia' },
  { slug: 'uk-visa-from-iraq', kind: 'advance', guide: 'united-kingdom' },
  { slug: 'usa-visa-from-iraq', kind: 'advance', guide: 'usa' },
]

export const visaCards = (locale: Locale) =>
  CARDS.map((c) => {
    const g = guides.find((x) => x.slug === c.guide)
    return { slug: c.slug, kind: c.kind, name: tr(c.name ?? g!.country, locale), photo: c.photo ?? guidePhoto(c.guide!) }
  })
