/** Shared helpers for the live-site importer stages (crawl, docs, build). */
import { existsSync, mkdirSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
export const CACHE = join(ROOT, '.cache', 'live')
export const ORIGIN = 'https://www.rahal.net'

export const LOCALES = [
  { id: 'ar', prefix: '', hreflang: 'ar', dir: 'rtl' },
  { id: 'en', prefix: '/en', hreflang: 'en', dir: 'ltr' },
  { id: 'ku', prefix: '/ku', hreflang: 'ckb', dir: 'rtl' },
] as const
export type LocaleId = (typeof LOCALES)[number]['id']

export type Block = {
  t: string
  text?: string
  src?: string
  alt?: string
  w?: number
  h?: number
  rows?: string[][]
  title?: string
  id?: string
  href?: string
  region: string
  section?: string
  hidden?: boolean
}

export type Capture = {
  path: string
  locale: LocaleId
  url: string
  finalUrl: string
  status: number
  apis: { url: string; status: number; size: number }[]
  capturedAt: string
  title: string
  lang: string
  dir: string
  meta: Record<string, string | null>
  linkTags: { rel: string | null; hreflang: string | null; href: string }[]
  jsonld: (string | null)[]
  anchors: { text: string; href: string; region: string }[]
  images: { src: string; alt: string; w: number; h: number }[]
  blocks: Block[]
  text: string
}

export const slugOf = (path: string) =>
  path === '/' || path === '' ? 'home' : path.replace(/^\/+|\/+$/g, '').replace(/[^a-z0-9؀-ۿ-]+/gi, '__')

export const pathOfSlug = (slug: string) => (slug === 'home' ? '/' : '/' + slug.replace(/__/g, '/'))

export function stripLocale(path: string) {
  for (const l of LOCALES) if (l.prefix && (path === l.prefix || path.startsWith(l.prefix + '/'))) return path.slice(l.prefix.length) || '/'
  return path
}

export function ensureDir(p: string) {
  mkdirSync(p, { recursive: true })
}

export function readCapture(locale: LocaleId, path: string): Capture | null {
  const f = join(CACHE, 'pages', locale, slugOf(path) + '.json')
  return existsSync(f) ? (JSON.parse(readFileSync(f, 'utf8')) as Capture) : null
}

export function listCaptures(locale: LocaleId): Capture[] {
  const dir = join(CACHE, 'pages', locale)
  if (!existsSync(dir)) return []
  return readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .map((f) => JSON.parse(readFileSync(join(dir, f), 'utf8')) as Capture)
}

export function readApi<T = unknown>(name: string): T | null {
  const f = join(CACHE, 'api', name + '.json')
  if (!existsSync(f)) return null
  const raw = JSON.parse(readFileSync(f, 'utf8'))
  return (raw && typeof raw === 'object' && 'body' in raw ? raw.body : raw) as T
}
