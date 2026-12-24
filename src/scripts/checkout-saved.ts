/**
 * Checkout: pick saved travellers (/travellers) instead of typing them, after Trip.com's passenger list. A tap fills
 * the first form the person fits by age on the travel day; when everything passes, the form folds to one line with an
 * Edit button. Another tap empties it again. A traveller typed here can be saved for next time.
 */
import type { SavedTraveller } from '../data/account'
import { ageFits, ageOn, fieldProblem, type TravellerType, type TripDays } from '../lib/checks'
import { parseDay } from '../lib/day-price'
import { cleanPassport } from '../lib/names'
import { loadTravellers, newId, putTraveller, readTraveller, saveTravellers } from './account-store'
import { travellerMeta } from './traveller-meta'

type Cfg = {
  intl: string
  nat: Record<string, string>
  types: Record<TravellerType, string>
  w: { passport: string; noPassport: string; expired: string }
  count: string
  ageOff: string
  save: string
  update: string
}
const KEYS = ['first', 'last', 'dob', 'passport', 'expiry'] as const

export function initSavedTravellers(root: HTMLElement, tripDays: (set: Element) => TripDays) {
  const box = root.querySelector<HTMLElement>('[data-saved]')
  if (!box) return null
  const cfg = JSON.parse(box.dataset.saved!) as Cfg
  const nf = new Intl.NumberFormat(cfg.intl)
  const list = box.querySelector<HTMLElement>('[data-saved-list]')!
  const tpl = box.querySelector<HTMLTemplateElement>('template')!
  const all = [...root.querySelectorAll<HTMLFieldSetElement>('[data-trav-set]')]
  const sets = () => all.filter((s) => !s.hidden)
  let people = loadTravellers()
  /** Which form each picked person is in. */
  const picked = new Map<string, HTMLFieldSetElement>()

  const input = (set: Element, k: string) => set.querySelector<HTMLInputElement>(`[data-k="${k}"]`)!
  const valueOf = (set: Element, k: string) => { const i = input(set, k); return i.dataset.iso ?? i.value }
  const put = (set: Element, k: string, v: string) => {
    const i = input(set, k)
    if (i.hasAttribute('data-date-input')) i.dispatchEvent(new CustomEvent('date:set', { detail: v }))
    else { i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })) }
  }
  const nat = (set: Element) => set.querySelector<HTMLSelectElement>('[data-nat]')!
  const natHidden = (set: Element) => !!nat(set).closest<HTMLElement>('[data-doc]')?.hidden

  /** A form with everything right folds to its summary; anything left to fix keeps it open. */
  const fold = (set: HTMLFieldSetElement, t: SavedTraveller) => {
    const nameOnly = natHidden(set)
    const ok = (nameOnly ? (['first', 'last'] as const) : KEYS).every((k) => !fieldProblem(k, valueOf(set, k), tripDays(set)))
    set.classList.toggle('is-folded', ok)
    set.querySelector('[data-fold-name]')!.textContent = `${t.first} ${t.last}`
    set.querySelector('[data-fold-meta]')!.textContent = nameOnly ? '' : `${input(set, 'dob').value} · ${cfg.nat[t.nat]}`
    set.querySelector('[data-fold-doc]')!.textContent = nameOnly ? '' : cfg.w.passport.replace('{n}', `\u2066${valueOf(set, 'passport')}\u2069`)
  }
  const saveBox = (set: Element) => set.querySelector<HTMLInputElement>('[data-save]')!
  const saveLabel = (set: Element, text: string) => { set.querySelector('[data-save-text]')!.textContent = text }

  const fill = (set: HTMLFieldSetElement, t: SavedTraveller | null) => {
    set.querySelectorAll<HTMLInputElement>('input[type="radio"]').forEach((r) => (r.checked = r.value === (t?.title ?? 'mr')))
    for (const k of KEYS) put(set, k, t?.[k] ?? '')
    nat(set).value = t?.nat ?? nat(set).options[0].value
    saveBox(set).checked = false
    saveLabel(set, t ? cfg.update : cfg.save)
    if (t) fold(set, t)
    else set.classList.remove('is-folded')
  }

  const fits = (t: SavedTraveller, set: Element) => {
    const born = parseDay(t.dob)
    const { type, travel } = tripDays(set)
    return !!born && born <= travel && ageFits(ageOn(born, travel), type)
  }
  /** The form a person goes into: one that already has their name, else the first empty one, else the first not picked. */
  const slotFor = (t: SavedTraveller) => {
    const taken = new Set(picked.values())
    const free = sets().filter((s) => !taken.has(s) && fits(t, s))
    return free.find((s) => valueOf(s, 'first').trim().toUpperCase() === t.first && valueOf(s, 'last').trim().toUpperCase() === t.last)
      ?? free.find((s) => !valueOf(s, 'first').trim() && !valueOf(s, 'last').trim())
      ?? free[0]
  }

  const render = () => {
    const shown = sets()
    box.hidden = !people.length || !shown.length
    // Someone whose form left the trip (an item was removed) is free again.
    for (const [id, set] of picked) if (set.hidden || !people.some((t) => t.id === id)) picked.delete(id)
    box.querySelector('[data-saved-count]')!.textContent = cfg.count.replace('{n}', nf.format(picked.size)).replace('{m}', nf.format(shown.length))
    const focused = list.contains(document.activeElement) ? (document.activeElement as HTMLElement).dataset.id : undefined
    list.replaceChildren(...people.map((t) => {
      const li = tpl.content.firstElementChild!.cloneNode(true) as HTMLElement
      const b = li.querySelector('button')!
      const on = picked.has(t.id)
      const anyFit = shown.some((s) => fits(t, s))
      b.dataset.id = t.id
      b.setAttribute('aria-checked', String(on))
      b.setAttribute('aria-disabled', String(!on && !slotFor(t)))
      b.querySelector('[data-name]')!.textContent = `${t.first} ${t.last}`
      b.querySelector('[data-meta]')!.textContent = on || anyFit ? travellerMeta(t, cfg) : cfg.ageOff
      return li
    }))
    if (focused) list.querySelector<HTMLElement>(`[data-id="${focused}"]`)?.focus({ preventScroll: true })
  }

  list.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-id]')
    const t = people.find((x) => x.id === b?.dataset.id)
    if (!t || b?.getAttribute('aria-disabled') === 'true') return
    const at = picked.get(t.id)
    if (at) {
      picked.delete(t.id)
      fill(at, null)
    } else {
      const set = slotFor(t)
      if (!set) return
      picked.set(t.id, set)
      fill(set, t)
    }
    render()
  })
  root.addEventListener('click', (e) => {
    const b = (e.target as Element).closest('[data-unfold]')
    if (!b) return
    const set = b.closest<HTMLFieldSetElement>('[data-trav-set]')!
    set.classList.remove('is-folded')
    input(set, 'first').focus()
  })
  render()

  return {
    /** After the trip changed: other forms, other ages. */
    refresh: () => {
      render()
      for (const [id, set] of picked) if (set.classList.contains('is-folded')) fold(set, people.find((t) => t.id === id)!)
    },
    /** Forms filled from a saved person, so sample data leaves them alone. */
    isPicked: (set: Element) => [...picked.values()].some((s) => s === set),
    /** Keeps the people whose "save" box is ticked. Runs once their details have passed. */
    saveTicked: () => {
      for (const set of sets()) {
        if (!saveBox(set).checked || natHidden(set)) continue
        const was = [...picked].find(([, s]) => s === set)?.[0]
        const t = readTraveller({
          id: was ?? newId(),
          title: set.querySelector<HTMLInputElement>('input[type="radio"]:checked')?.value,
          ...Object.fromEntries(KEYS.map((k) => [k, valueOf(set, k)])),
          passport: cleanPassport(valueOf(set, 'passport')),
          nat: nat(set).value,
        })
        const next = t && putTraveller(people, t)
        if (!t || !next) continue
        people = next
        const kept = people.find((x) => x.first === t.first && x.last === t.last && x.dob === t.dob)!
        if (was && was !== kept.id) picked.delete(was)
        picked.set(kept.id, set)
        saveBox(set).checked = false
        saveLabel(set, cfg.update)
        fold(set, kept)
      }
      saveTravellers(people)
      render()
    },
  }
}
