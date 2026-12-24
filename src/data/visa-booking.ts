/**
 * Booking a visa on the site (design, Dec 24 2026). Set `on` to false and the visa pages go back to information only:
 * no Visas tab in the search box, no choices and no booking button.
 * `rows` are the bookable lines of each guide's price table (src/data/visa.json, counted from 0 under the header);
 * names and stays come from that table in every language.
 * Tunisia and Lebanon aren't here on purpose: Iraqis enter free, so those pages stay information only.
 * `price` is a SAMPLE per traveller in dinars, like every other price in this design (about the table's lowest cost).
 * The real price, with Rahal's fee, comes from the team before launch.
 */
import visa from './visa.json'
import { visaCards } from './visa-cards'
import type { Locale } from '../lib/i18n'

export const VISA_BOOKING = { on: true, maxTravellers: 9 }

const BOOKABLE: Record<string, { rows: number[]; price: number[] }> = {
  '2026-vfs': { rows: [0, 1, 2], price: [257000, 284000, 469000] },
  'uae-visa-from-iraq': { rows: [0, 1, 2, 3, 4, 6, 7], price: [126000, 198000, 281000, 234000, 324000, 54000, 72000] },
  'qatar-visa-from-iraq': { rows: [0, 1, 2], price: [36000, 36000, 36000] },
  'jordan-visa-from-iraq': { rows: [1, 2], price: [74000, 106000] },
  'bali-visa-iraq': { rows: [0, 1, 2], price: [99000, 119000, 158000] },
  'uk-visa-from-iraq': { rows: [0, 3, 4, 5], price: [235000, 880000, 1570000, 1960000] },
  'usa-visa-from-iraq': { rows: [0], price: [245000] },
}
/** Column of the stay; the others keep it last (or have none). */
const STAY_COL: Record<string, number> = { '2026-vfs': 1, 'qatar-visa-from-iraq': 1, 'uae-visa-from-iraq': 3, 'usa-visa-from-iraq': -1, 'bali-visa-iraq': -1 }

export interface VisaOption { label: string; stay: string; price: number }
export interface VisaOffer { slug: string; name: string; heading: string; options: VisaOption[] }

export function visaOffer(slug: string, locale: Locale): VisaOffer | null {
  const b = BOOKABLE[slug]
  const guide = visa.find((v) => v.slug === slug)
  if (!VISA_BOOKING.on || !b || !guide) return null
  const tables = (guide.body[locale].sections as unknown as { items: { t: string; rows?: string[][] }[] }[]).flatMap((s) => s.items.flatMap((i) => (i.t === 'table' && i.rows ? [i.rows] : [])))
  // Türkiye's page opens with an age table; the price table is always the last one.
  const table = tables[tables.length - 1]
  if (!table) return null
  const stay = STAY_COL[slug] ?? table[0].length - 1
  return {
    slug,
    name: visaCards(locale).find((c) => c.slug === slug)!.name,
    heading: table[0][0],
    options: b.rows.map((r, i) => {
      const row = table[r + 1]
      // The UAE table has the entry (single, multiple) in its own column, and names the days already.
      const uae = slug === 'uae-visa-from-iraq'
      const time = stay < 0 ? '' : row[stay]
      return { label: uae ? `${row[0]} · ${row[1]}` : row[0], stay: uae && !time.includes(' ', time.indexOf(' ') + 1) ? '' : time, price: b.price[i] }
    }),
  }
}
export const visaOffers = (locale: Locale) => visaCards(locale).flatMap((c) => visaOffer(c.slug, locale) ?? [])
