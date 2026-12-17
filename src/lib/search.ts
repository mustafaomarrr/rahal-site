/** Search helpers that work for Arabic, Kurdish and Latin input. */
const TASHKEEL = /[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g

/** Folds spelling variants so "اسطنبول" finds "إسطنبول", "عمان" finds "عمّان", "ممبئی" ~ "ممبئي". */
export function fold(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(TASHKEEL, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/[ىی]/g, 'ي')
    .replace(/[ك]/g, 'ک')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
}

/** Scores a candidate: 4 = exact match, 3 = starts with the query, 2 = a word starts with it, 1 = contains it, 0 = no match. */
export function score(query: string, haystacks: string[]): number {
  const q = fold(query)
  if (!q) return 0
  let best = 0
  for (const h of haystacks) {
    const f = fold(h)
    if (!f) continue
    if (f === q) return 4
    if (f.startsWith(q)) best = Math.max(best, 3)
    else if (f.split(' ').some((w) => w.startsWith(q))) best = Math.max(best, 2)
    else if (f.includes(q)) best = Math.max(best, 1)
  }
  return best
}
