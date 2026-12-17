/** One spoken label for a star rating ("4 out of 5 stars"), so screen readers read the rating once. */
import { numberLocale, type Locale } from './i18n'

const words: Record<Locale, string> = { ar: '{n} من {t} نجوم', en: '{n} out of {t} stars', ku: '{n} لە {t} ئەستێرە' }

export function starsLabel(locale: Locale | string, n: number, of = 5): string {
  // Takes a site locale (ar, en, ku) or an html lang / Intl tag (en-GB, ckb-IQ…).
  const tag = String(locale).toLowerCase()
  const l: Locale = tag.startsWith('en') ? 'en' : tag.startsWith('ku') || tag.startsWith('ckb') ? 'ku' : 'ar'
  const nf = new Intl.NumberFormat(numberLocale[l])
  return words[l].replace('{n}', nf.format(n)).replace('{t}', nf.format(of))
}
