/** Which rows a list shows for what was typed, best match first. Pure, so it can be tested without a page. */
import { fold } from './search'

export type Row = { index: number; name: string; value: string; hay: string; group: string; flag?: string; note?: string }

/**
 * Everything when nothing was typed. Otherwise the rows whose name, note or other names hold it: names that begin with it
 * first, then names with a word that begins with it, then the rest. A row listed twice (in "popular" too) comes once.
 */
export function filterRows(rows: Row[], query: string): Row[] {
  const q = fold(query)
  if (!q) return rows
  const seen = new Set<string>()
  const hits: { row: Row; rank: number }[] = []
  for (const row of rows) {
    if (seen.has(row.value)) continue
    const name = fold(row.name)
    // Arabic names are looked up with or without "ال".
    const bare = name.replace(/^ال(?=\S{2})/, '')
    const words = ` ${name} ${fold(row.note ?? '')} ${fold(row.hay)}`
    const rank = name.startsWith(q) || bare.startsWith(q) ? 0 : words.includes(` ${q}`) ? 1 : words.includes(q) ? 2 : -1
    if (rank < 0) continue
    seen.add(row.value)
    hits.push({ row, rank })
  }
  return hits.sort((a, b) => a.rank - b.rank || a.row.index - b.row.index).map((h) => h.row)
}
