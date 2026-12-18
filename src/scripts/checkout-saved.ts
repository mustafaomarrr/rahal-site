/**
 * Checkout: fill a traveller from the account's saved travellers (src/pages/[...lang]/account.astro).
 * Fills title, names, nationality and date of birth. Never the document number or its expiry: a saved
 * traveller doesn't hold them, so the traveller types them on each booking. One saved traveller per set.
 */
import { load } from './account-store'

export function initSavedTravellers(root: HTMLElement) {
  const box = root.querySelector<HTMLElement>('[data-saved-cfg]')
  if (!box) return
  const words = JSON.parse(box.dataset.savedCfg!) as { mr: string; mrs: string; filled: string }
  const saved = load().travellers
  if (!saved.length) return
  const rows = [...root.querySelectorAll<HTMLElement>('[data-saved-row]')]
  const picks = rows.map((r) => r.querySelector<HTMLSelectElement>('select')!)
  root.querySelectorAll<HTMLElement>('[data-saved-manage]').forEach((a) => (a.hidden = false))

  picks.forEach((sel) => {
    saved.forEach((t) => sel.append(new Option(`${t.title === 'mrs' ? words.mrs : words.mr} \u2068${t.first} ${t.last}\u2069`, t.id)))
  })
  rows.forEach((r) => (r.hidden = false))

  // A saved traveller can be picked in one set only.
  const sync = () => {
    const taken = new Set(picks.map((s) => s.value).filter(Boolean))
    picks.forEach((s) => [...s.options].forEach((o) => { if (o.value) o.disabled = taken.has(o.value) && s.value !== o.value }))
  }

  picks.forEach((sel, i) => sel.addEventListener('change', () => {
    sync()
    const t = saved.find((x) => x.id === sel.value)
    const set = sel.closest<HTMLElement>('[data-trav-set]')!
    const msg = rows[i].querySelector<HTMLElement>('[data-saved-msg]')!
    if (!t) { msg.textContent = ''; return }
    set.querySelectorAll<HTMLInputElement>('input[type="radio"]').forEach((r) => (r.checked = r.value === t.title))
    const put = (k: string, v: string) => {
      const inp = set.querySelector<HTMLInputElement>(`[data-k="${k}"]`)
      if (!inp) return
      if (inp.hasAttribute('data-date-input')) inp.dispatchEvent(new CustomEvent('date:set', { detail: v }))
      else inp.value = v
      inp.dispatchEvent(new Event('input', { bubbles: true }))
    }
    put('first', t.first)
    put('last', t.last)
    if (t.dob) put('dob', t.dob)
    const nat = set.querySelector<HTMLSelectElement>('[data-nat]')
    if (nat && [...nat.options].some((o) => o.value === t.nat)) nat.value = t.nat
    msg.textContent = words.filled
  }))
}
