/**
 * Checks the home promo banners list before it ships (assets/banners/README.md).
 *   node scripts/banners-check.mjs [list=design/kit/src/data/banners.json]
 * Errors (exit 1): a missing field, a bad or reversed date, a link that isn't SuperQi's, a duplicate id, an unknown
 * locale. Warnings: an image file that isn't in assets/banners/ yet (the board shows a labelled slot meanwhile).
 */
import { existsSync, readFileSync } from 'node:fs'

const file = process.argv[2] ?? 'design/kit/src/data/banners.json'
const list = JSON.parse(readFileSync(file, 'utf8'))
const errors = []
const warnings = []
const isDay = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(`${s}T00:00:00Z`)) && new Date(`${s}T00:00:00Z`).toISOString().startsWith(s)
const ids = new Set()

if (!Array.isArray(list)) errors.push('the list must be a JSON array of banners')
for (const [i, b] of (Array.isArray(list) ? list : []).entries()) {
  const at = `#${i + 1} ${b?.id ?? '(no id)'}`
  for (const k of ['id', 'image', 'alt', 'link', 'utm_campaign', 'startDate', 'endDate', 'locale']) {
    if (typeof b[k] !== 'string' || !b[k].trim()) errors.push(`${at}: "${k}" is missing`)
  }
  if (b.id && !/^[a-z0-9-]+$/.test(b.id)) errors.push(`${at}: "id" may use lowercase letters, numbers and dashes only`)
  if (b.id && ids.has(b.id)) errors.push(`${at}: the id is used twice`)
  ids.add(b.id)
  if (b.startDate && !isDay(b.startDate)) errors.push(`${at}: "startDate" must be a real date, YYYY-MM-DD`)
  if (b.endDate && !isDay(b.endDate)) errors.push(`${at}: "endDate" must be a real date, YYYY-MM-DD`)
  if (isDay(b.startDate) && isDay(b.endDate) && b.endDate < b.startDate) errors.push(`${at}: "endDate" is before "startDate"`)
  if (b.locale && !['ar', 'en', 'ku'].includes(b.locale)) errors.push(`${at}: "locale" must be ar, en or ku`)
  if (b.link && !/^https:\/\/link\.qi\.iq\/app\/\d+\//.test(b.link)) errors.push(`${at}: "link" must be a SuperQi link (https://link.qi.iq/app/…)`)
  for (const k of ['image', 'mobileImage']) {
    if (b[k] && !existsSync(`assets/banners/${b[k]}`)) warnings.push(`${at}: assets/banners/${b[k]} isn't there yet`)
  }
  // On a phone the 3:1 image shows ~300px wide: its text must be ~90px tall in an 1800×600 file (README).
  if (b.image && !b.mobileImage) warnings.push(`${at}: no 2:1 phone crop ("mobileImage"); phones show the 3:1 image about 300px wide`)
}

for (const w of warnings) console.warn(`! ${w}`)
for (const e of errors) console.error(`✗ ${e}`)
console.log(errors.length ? `✗ ${errors.length} problem(s) in ${file}` : `✓ ${list.length} banner(s) in ${file}`)
process.exitCode = errors.length ? 1 : 0
