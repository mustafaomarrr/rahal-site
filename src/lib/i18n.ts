/**
 * i18n core (V2 §7). Arabic is the default locale with no URL prefix; English lives under /en (LTR);
 * Kurdish Sorani under /ku (RTL, hreflang "ckb"). Copy files export one object per locale; English and
 * Kurdish may be partial — anything missing falls back to Arabic and is recorded so
 * `scripts/i18n-report.ts` can list it in docs/i18n-missing.md (QUESTIONS Q20/Q21).
 */
export const LOCALES = ['ar', 'en', 'ku'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'ar'

export const LOCALE_META: Record<Locale, { dir: 'rtl' | 'ltr'; hreflang: string; htmlLang: string; label: string; prefix: string; og: string }> = {
  ar: { dir: 'rtl', hreflang: 'ar', htmlLang: 'ar', label: 'العربية', prefix: '', og: 'ar_IQ' },
  en: { dir: 'ltr', hreflang: 'en', htmlLang: 'en', label: 'English', prefix: '/en', og: 'en_US' },
  ku: { dir: 'rtl', hreflang: 'ckb', htmlLang: 'ckb', label: 'کوردی', prefix: '/ku', og: 'ckb_IQ' },
}

export const isLocale = (v: unknown): v is Locale => typeof v === 'string' && (LOCALES as readonly string[]).includes(v)

/** `[...lang]` route param → locale (undefined = Arabic). */
export const localeFromParam = (param: string | undefined): Locale => (isLocale(param) ? param : DEFAULT_LOCALE)

/** getStaticPaths helper for pages that exist in every locale. */
export const localeParams = () => LOCALES.map((l) => ({ params: { lang: l === DEFAULT_LOCALE ? undefined : l }, props: { locale: l } }))

/** Path inside the site for a locale. `path` is the Arabic (unprefixed) path, e.g. "/services/esim". */
export function localePath(locale: Locale, path: string): string {
  const clean = path === '/' || path === '' ? '' : path.startsWith('/') ? path : `/${path}`
  const prefixed = `${LOCALE_META[locale].prefix}${clean}`
  return prefixed === '' ? '/' : prefixed
}

/** Strips a locale prefix from a pathname. */
export function stripLocalePath(pathname: string): string {
  for (const l of LOCALES) {
    const pre = LOCALE_META[l].prefix
    if (pre && (pathname === pre || pathname.startsWith(pre + '/'))) return pathname.slice(pre.length) || '/'
  }
  return pathname || '/'
}

export const dirOf = (l: Locale) => LOCALE_META[l].dir
export const isRtl = (l: Locale) => LOCALE_META[l].dir === 'rtl'

// ── Copy with Arabic fallback ─────────────────────────────────────────────
type Plain = string | number | boolean | null | undefined
export type DeepPartial<T> = T extends Plain ? T : T extends readonly (infer U)[] ? readonly DeepPartial<U>[] : { [K in keyof T]?: DeepPartial<T[K]> }
export type Localized<T> = { ar: T; en?: DeepPartial<T>; ku?: DeepPartial<T> }

/** Missing keys seen during this build (consumed by the i18n report). */
export const missingKeys = new Map<string, Set<string>>()

function mergeFallback<T>(base: T, over: unknown, locale: Locale, scope: string, path: string): T {
  if (over === undefined || over === null || over === '') {
    if (locale !== 'ar' && (typeof base === 'string' ? base.length > 0 : base !== undefined && typeof base !== 'object')) {
      const key = `${locale}:${scope}`
      if (!missingKeys.has(key)) missingKeys.set(key, new Set())
      missingKeys.get(key)!.add(path)
    }
    if (Array.isArray(base) || (base && typeof base === 'object')) return mergeFallback(base, {}, locale, scope, path)
    return base
  }
  if (Array.isArray(base)) {
    const arr = Array.isArray(over) ? over : []
    return base.map((b, i) => mergeFallback(b, arr[i], locale, scope, `${path}[${i}]`)) as T
  }
  if (base && typeof base === 'object') {
    const out: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(base)) out[k] = mergeFallback(v, (over as Record<string, unknown>)[k], locale, scope, path ? `${path}.${k}` : k)
    return out as T
  }
  return over as T
}

/** Resolves a localized copy object for a locale, falling back to Arabic key by key. */
export function pick<T>(copy: Localized<T>, locale: Locale, scope = 'copy'): T {
  if (locale === 'ar') return copy.ar
  return mergeFallback(copy.ar, copy[locale], locale, scope, '')
}

/** A {ar, en, ku} string map (as used by the live API) → one string with Arabic fallback. */
export function tr(value: { ar?: string | null; en?: string | null; ku?: string | null } | null | undefined, locale: Locale): string {
  if (!value) return ''
  const v = value[locale]
  return (v && String(v).trim()) || value.ar || value.en || ''
}

/** True when a translation exists for the locale (used to show "Arabic only" notices). */
export const hasLocale = (value: { ar?: string | null; en?: string | null; ku?: string | null } | null | undefined, locale: Locale) =>
  Boolean(value && value[locale] && String(value[locale]).trim())

// ── Formatting ────────────────────────────────────────────────────────────
/** Latin digits in every locale (matches the live site: 24/7, +964, 190). V1 D-09. */
export const numberLocale: Record<Locale, string> = { ar: 'ar-IQ-u-nu-latn', en: 'en-GB', ku: 'ckb-IQ-u-nu-latn' }
export const formatNumber = (n: number, locale: Locale, opts?: Intl.NumberFormatOptions) =>
  new Intl.NumberFormat(numberLocale[locale], opts).format(n)

/** The site locale for an <html lang> value (ar, en, ckb). Safe in browser scripts. */
export const localeOfLang = (lang: string): Locale => (lang.startsWith('en') ? 'en' : lang.startsWith('ckb') || lang.startsWith('ku') ? 'ku' : 'ar')
/** formatNumber for the page the script runs on. */
export const formatPageNumber = (n: number, opts?: Intl.NumberFormatOptions) => formatNumber(n, localeOfLang(document.documentElement.lang || 'ar'), opts)

/** Gregorian dates with the Iraqi month names the live blog uses (كانون الثاني، شباط…). */
export function formatDate(iso: string | Date, locale: Locale, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' }) {
  const d = typeof iso === 'string' ? new Date(iso.length === 10 ? `${iso}T12:00:00` : iso) : iso
  const loc = locale === 'ar' ? 'ar-IQ-u-nu-latn-ca-gregory' : locale === 'ku' ? 'ckb-IQ-u-nu-latn-ca-gregory' : 'en-GB'
  return new Intl.DateTimeFormat(loc, opts).format(d)
}
