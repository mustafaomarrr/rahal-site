/**
 * One question before something is removed, the same box on every page: `if (!(await sure('flight', …))) return`.
 *
 * It is only for things that take work to put back: a flight, hotel, eSIM or visa in a booking, a saved traveller, a list
 * of picked countries, the visitor's data. A question on every small press teaches people to press yes without reading, so
 * filters, compare and hearts act at once, and a saved place gets Undo. From Klook, Tripadvisor, Airbnb and Google Maps:
 * a small box in the middle that names the thing, says what goes with it, and has two buttons that say what they do.
 * Neither button is chosen beforehand, and Back, Escape or a press outside keeps the thing.
 */
import '../styles/sure.css'
import { sureCopy, type SureKind } from '../i18n/pages/sure'
import { localeOfLang, pick } from '../lib/i18n'

type Thing = {
  /** What is being removed, as the page shows it: its icon or photo, name, details and price. */
  icon?: Element | null
  name?: string | null
  sub?: string | null
  price?: string | null
  /** In a booking: is this the only thing left in it? */
  last?: boolean
  /** Fills {name} and {n} in the words. */
  fill?: Record<string, string>
}

/** The box closes itself on a press outside; the second press of a quick double tap must not count as one. */
const SETTLE = 350

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls: string, text?: string) => {
  const n = document.createElement(tag)
  n.className = cls
  if (text !== undefined) n.textContent = text
  return n
}

export function sure(kind: SureKind, thing: Thing = {}): Promise<boolean> {
  const t = pick(sureCopy, localeOfLang(document.documentElement.lang || 'ar'), 'sure')
  const w: { title: string; line?: string; yes: string; no: string } = t[kind]
  const say = (s: string) => Object.entries(thing.fill ?? {}).reduce((x, [k, v]) => x.replace(`{${k}}`, `\u2068${v}\u2069`), s)

  const box = el('dialog', 'sure')
  box.setAttribute('role', 'alertdialog')
  const card = el('div', 'sure-in')
  card.tabIndex = -1
  const title = el('h2', 'sure-t', say(w.title))
  title.id = 'sure-t'
  const line = el('p', 'sure-l', w.line ? say(w.line) : thing.last ? t.last : t.rest)
  line.id = 'sure-l'
  box.setAttribute('aria-labelledby', title.id)
  box.setAttribute('aria-describedby', line.id)
  card.append(title, line)

  if (thing.name) {
    const row = el('div', 'sure-row')
    if (thing.icon) {
      const i = el('span', 'sure-i')
      const copy = thing.icon.cloneNode(true) as Element
      copy.removeAttribute('id')
      i.setAttribute('aria-hidden', 'true')
      i.append(copy)
      row.append(i)
    }
    const text = el('div', 'sure-n')
    text.append(el('p', 'sure-name', thing.name.trim()))
    if (thing.sub?.trim()) text.append(el('p', 'sure-sub', thing.sub.trim()))
    row.append(text)
    if (thing.price?.trim()) row.append(el('p', 'sure-price', thing.price.trim()))
    card.append(row)
  }

  const foot = el('div', 'sure-foot')
  const no = el('button', 'btn btn-grey', w.no)
  const yes = el('button', 'btn sure-yes', w.yes)
  no.type = yes.type = 'button'
  foot.append(no, yes)
  card.append(foot)
  box.append(card)
  document.body.append(box)

  return new Promise((done) => {
    const from = performance.now()
    const ready = () => performance.now() - from > SETTLE
    let answer = false
    yes.addEventListener('click', () => { if (ready()) { answer = true; box.close() } })
    no.addEventListener('click', () => box.close())
    box.addEventListener('click', (e) => { if (e.target === box && ready()) box.close() })
    box.addEventListener('close', () => {
      done(answer)
      setTimeout(() => box.remove(), 250)
    }, { once: true })
    box.showModal()
    card.focus({ preventScroll: true })
  })
}
