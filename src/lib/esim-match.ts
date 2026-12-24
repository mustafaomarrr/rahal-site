/**
 * Search for the eSIM phone checker (Dec 17 2026). Pure functions, shared by the page script and the tests.
 * - Typo tolerant: "iphnoe 15", "galxy s24", "a54", "iphone15promax", "S24U" all find the right phone.
 * - Arabic and Kurdish words map to the Latin model words ("ايفون ١٥ برو ماكس", "سامسونج اي 54").
 * - Numbers never fuzz: "iphone 15" never returns an iPhone 16.
 */
export type SearchItem = { brand: string; model: string; aliases: readonly string[]; year: number }

const ARABIC_DIGITS = /[٠-٩۰-۹]/g
const digit = (c: string) => String((c.charCodeAt(0) - (c >= '۰' ? 0x06f0 : 0x0660)) % 10)

/** Arabic / Kurdish letters folded to one plain form, so dictionary keys and typed text meet. */
function foldArabic(s: string): string {
  return s
    .replace(/[\u064B-\u0652\u0640]/g, '')
    .replace(/ئا/g, 'ا')
    .replace(/[أإآٱئ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ە/g, 'ه')
    .replace(/[ىیێ]/g, 'ي')
    .replace(/[کگ]/g, 'ك')
    .replace(/ۆ/g, 'و')
    .replace(/ڕ/g, 'ر')
    .replace(/ڵ/g, 'ل')
    .replace(/[ڤ]/g, 'ف')
    .replace(/پ/g, 'ب')
    .replace(/[غق]/g, 'ك')
    .replace(/ج/g, 'ك')
}

/** Spoken / written Arabic and Kurdish words people use for phone names → the Latin word in model names. */
const WORDS_RAW: Record<string, string[]> = {
  iphone: ['ايفون', 'ايفن', 'افون', 'ايفوون'],
  ipad: ['ايباد', 'ايبد', 'ايباض'],
  apple: ['ابل', 'ابول'],
  watch: ['ساعه', 'واتش', 'واچ'],
  samsung: ['سامسونج', 'سامسونك', 'سامسونغ', 'سامسنك', 'سمسونك', 'سامسونق'],
  galaxy: ['جالكسي', 'كالكسي', 'جالاكسي', 'كلكسي', 'غالاكسي', 'كالاكسي', 'كلاكسي'],
  note: ['نوت'],
  pro: ['برو'],
  max: ['ماكس'],
  plus: ['بلس', 'پلس'],
  ultra: ['الترا', 'التره', 'الترى', 'التر'],
  mini: ['ميني'],
  lite: ['لايت'],
  fold: ['فولد'],
  flip: ['فليب', 'فلب'],
  air: ['اير', 'ير'],
  edge: ['ايدج', 'اج'],
  pixel: ['بكسل', 'بيكسل'],
  google: ['جوجل', 'كوكل', 'قوقل', 'غوغل'],
  huawei: ['هواوي', 'هواواي'],
  mate: ['ميت', 'مات'],
  pura: ['بورا'],
  xiaomi: ['شاومي', 'شياومي', 'شاومى'],
  redmi: ['ريدمي', 'ردمي'],
  poco: ['بوكو'],
  oppo: ['اوبو'],
  find: ['فايند'],
  reno: ['رينو'],
  honor: ['هونر', 'هونور'],
  magic: ['ماجك', 'ماجيك'],
  one: ['ون', 'وان'],
  oneplus: ['ونبلس', 'وانبلس'],
  motorola: ['موتورولا', 'موترولا'],
  moto: ['موتو'],
  razr: ['ريزر', 'رازر'],
  vivo: ['فيفو'],
  realme: ['ريلمي', 'ريالمي'],
  sony: ['سوني'],
  xperia: ['اكسبيريا', 'اكسبريا'],
  nothing: ['نثنغ', 'نوثينغ', 'ناثنك', 'ناثينك', 'نثنك'],
  phone: ['فون'],
  nokia: ['نوكيا'],
  tecno: ['تكنو', 'تيكنو'],
  spark: ['سبارك'],
  camon: ['كامون'],
  infinix: ['انفنكس', 'انفينكس'],
  hot: ['هوت'],
  itel: ['ايتل'],
}
const WORDS = new Map<string, string>()
for (const [latin, list] of Object.entries(WORDS_RAW)) for (const w of list) WORDS.set(foldArabic(w), latin)

/** Lower case, Latin digits, folded Arabic; "+" reads as "plus"; 4G / 5G are dropped (they don't tell models apart). */
export function normalize(s: string): string {
  let out = s.normalize('NFKC').toLowerCase().replace(ARABIC_DIGITS, digit)
  out = foldArabic(out)
  out = out.replace(/\+/g, ' plus ')
  out = out.replace(/(^|[^a-z0-9])[45]g(?![a-z0-9])/g, '$1 ')
  return out
}

/** Words of a name, Arabic and Kurdish phone words mapped to Latin ("ايفون" → "iphone"). */
export function words(s: string): string[] {
  return normalize(s)
    .split(/[^a-z0-9\u0621-\u064a]+/)
    .filter(Boolean)
    .map((w) => WORDS.get(w) ?? w)
}

/** A letter-digit run split up: "s24" → ["s", "24"], "iphone15" → ["iphone", "15"]. */
const parts = (w: string) => w.match(/[a-z]+|[0-9]+|[\u0621-\u064a]+/g) ?? [w]

/** Name words plus their split parts, for the names being searched. */
export function tokens(s: string): string[] {
  const out: string[] = []
  for (const w of words(s)) {
    out.push(w)
    const p = parts(w)
    if (p.length > 1) out.push(...p)
  }
  return out
}

/** The whole name with no spaces ("iphone15promax"), for people who type it in one go. */
export const collapse = (s: string) => words(s).join('')

/** Damerau–Levenshtein distance, stopping early above `max`. */
export function editDistance(a: string, b: string, max = 2): number {
  if (Math.abs(a.length - b.length) > max) return max + 1
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i, ...new Array(b.length).fill(0)])
  for (let j = 1; j <= b.length; j++) d[0][j] = j
  for (let i = 1; i <= a.length; i++) {
    let rowMin = Infinity
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost)
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1)
      rowMin = Math.min(rowMin, d[i][j])
    }
    if (rowMin > max) return max + 1
  }
  return d[a.length][b.length]
}

const hasDigit = (s: string) => /[0-9]/.test(s)

/** How well one typed word fits one name word: 3 exact, 2 start of the word, 1 one or two typos, 0 no. */
function wordScore(q: string, c: string): number {
  if (q === c) return 3
  if (c.startsWith(q)) return 2
  if (hasDigit(q) || hasDigit(c)) return 0
  if (q.length < 4) return 0
  const allowed = q.length >= 8 ? 2 : 1
  const cut = c.slice(0, Math.max(q.length, Math.min(c.length, q.length + 1)))
  return Math.min(editDistance(q, c, allowed), editDistance(q, cut, allowed)) <= allowed ? 1 : 0
}

/** Tablets and watches: they come after phones unless the person typed one. */
export const NOT_PHONE = /watch|ipad|\btab\b/i

type Prepared<T> = { item: T; words: string[]; joined: string[]; modelWords: number }

export function prepare<T extends SearchItem>(items: readonly T[], brandNames: Record<string, readonly string[]> = {}): Prepared<T>[] {
  return items.map((item) => {
    const names = (brandNames[item.brand] ?? []).filter((n) => /[a-z]/i.test(n))
    const ws = [...new Set([...tokens(item.brand), ...tokens(item.model), ...item.aliases.flatMap(tokens), ...names.flatMap(tokens)])]
    const joined = [collapse(`${item.brand} ${item.model}`), collapse(item.model), ...item.aliases.map(collapse)]
    return { item, words: ws, joined, modelWords: words(item.model).length }
  })
}

/** Ranked matches for what the person typed. Empty query → empty list. */
export function search<T extends SearchItem>(list: Prepared<T>[], query: string, limit = 8): T[] {
  const q = words(query)
  if (!q.length) return []
  const qJoined = collapse(query)
  const best = (p: Prepared<T>, qt: string) => {
    let top = 0
    for (const w of p.words) {
      const s = wordScore(qt, w)
      if (s > top) top = s
      if (top === 3) break
    }
    return top
  }
  const scored: { item: T; score: number }[] = []
  for (const p of list) {
    let score = 0
    let ok = true
    for (const qt of q) {
      let s = best(p, qt)
      // "iphone15" typed as one word: every part has to fit.
      if (!s && parts(qt).length > 1) {
        const ps = parts(qt).map((x) => best(p, x))
        s = ps.every(Boolean) ? Math.min(...ps) : 0
      }
      if (!s) { ok = false; break }
      score += s
    }
    // One-go typing ("iphone15promax", "s24ultra") or a model code ("SM-S918B").
    let joinedBonus = 0
    if (qJoined.length >= 3) {
      for (const j of p.joined) {
        const b = j === qJoined ? 6 : j.startsWith(qJoined) || (j.length >= 5 && qJoined.startsWith(j)) ? 3 : qJoined.length >= 4 && /[0-9]/.test(qJoined) && j.includes(qJoined) ? 2 : 0
        if (b > joinedBonus) joinedBonus = b
      }
    }
    const joinedHit = joinedBonus > 0
    score += joinedBonus
    if (!ok && !joinedHit) continue
    // Prefer the name that is all the person typed (iPhone 15 before iPhone 15 Pro Max), then newer models.
    score -= Math.max(0, p.modelWords - q.length) * 0.4
    score += (p.item.year - 2000) / 100
    if (NOT_PHONE.test(p.item.model) && !NOT_PHONE.test(q.join(' '))) score -= 1.5
    scored.push({ item: p.item, score })
  }
  return scored.sort((a, b) => b.score - a.score).slice(0, limit).map((s) => s.item)
}

/** Which brand the typed text names, if any ("سامسونج" → Samsung), for the not-listed answer. */
export function brandFromQuery(query: string, brandNames: Record<string, readonly string[]>): string | undefined {
  const q = tokens(query)
  if (!q.length) return undefined
  for (const [brand, names] of Object.entries(brandNames)) {
    const ws = new Set([...tokens(brand), ...names.flatMap(tokens)])
    if (q.some((t) => ws.has(t))) return brand
  }
  return undefined
}
