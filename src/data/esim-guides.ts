/**
 * eSIM install and help guides (Dec 18 2026), after Airalo's help centre: one page per phone type
 * (/services/esim/install/<slug>) and one page per common problem (/services/esim/help/<slug>).
 * Words: src/i18n/pages/esim-guides.ts (page copy, help topics, FAQ) and, for the install steps of iPhone,
 * Samsung and Pixel, src/i18n/pages/esim-install.ts (`installCopy` names the platform there), so the overview
 * guide and the phone pages never disagree. Other Android has its own steps in esim-guides.ts.
 * - Add a phone guide: one entry in ESIM_GUIDES + its words under `phones`, `faq` (and `other` steps if it has
 *   no platform in esim-install.ts).
 * - Add a help topic: one entry in ESIM_HELP + its words under `help`.
 * - `brands` are ESIM_BRANDS keys (src/data/esim-devices.ts); the phone checker links a phone to its guide.
 * - `shots` is how many placeholder screenshot frames each method shows (one per step for now).
 */
import type { InstallMethod } from './esim-install'
import type { IconName } from '../lib/icons'

export type GuideId = 'iphone' | 'samsung' | 'pixel' | 'android'
export type HelpId = 'data-roaming' | 'switch-lines' | 'not-working'

export interface EsimGuide {
  id: GuideId
  slug: string
  methods: InstallMethod[]
  start: InstallMethod
  brands: string[]
  installCopy: 'iphone' | 'samsung' | 'android' | null
}

export const ESIM_GUIDES: EsimGuide[] = [
  { id: 'iphone', slug: 'iphone', methods: ['direct', 'qr', 'manual'], start: 'direct', brands: ['Apple'], installCopy: 'iphone' },
  { id: 'samsung', slug: 'samsung', methods: ['qr', 'manual'], start: 'qr', brands: ['Samsung'], installCopy: 'samsung' },
  { id: 'pixel', slug: 'google-pixel', methods: ['qr', 'manual'], start: 'qr', brands: ['Google'], installCopy: 'android' },
  { id: 'android', slug: 'android', methods: ['qr', 'manual'], start: 'qr', brands: [], installCopy: null },
]

export const ESIM_HELP: { id: HelpId; slug: string; icon: IconName }[] = [
  { id: 'data-roaming', slug: 'data-roaming', icon: 'globe' },
  { id: 'switch-lines', slug: 'switch-lines', icon: 'swap' },
  { id: 'not-working', slug: 'not-working', icon: 'warning' },
]

export const guidePath = (id: GuideId) => `/services/esim/install/${ESIM_GUIDES.find((g) => g.id === id)!.slug}`
export const helpPath = (id: HelpId) => `/services/esim/help/${ESIM_HELP.find((h) => h.id === id)!.slug}`

/** The guide for a phone brand (ESIM_BRANDS key); brands without their own page get "other Android". */
export const guideForBrand = (brand: string): EsimGuide => ESIM_GUIDES.find((g) => g.brands.includes(brand)) ?? ESIM_GUIDES.find((g) => g.id === 'android')!
