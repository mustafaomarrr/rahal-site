/**
 * Checkout: pick up a saved draft from My bookings (src/pages/[...lang]/bookings.astro).
 * The draft's link carries the trip (the same picks a detail page sends) plus ?draft=REF&was=PRICE&step=ID.
 * Its travellers and contact wait in this tab's sessionStorage (DRAFT_KEY), written by My bookings on click,
 * so names never go in the address. Passport numbers are never part of a draft: the person adds them again.
 */
export const DRAFT_KEY = 'rahal-demo-draft'

export type DraftTraveller = { title: 'mr' | 'mrs'; first: string; last: string; nat?: string; dob?: string }
export type DraftData = { ref: string; trav: DraftTraveller[]; phone?: string; email?: string }

type Words = { kept: string; same: string; changed: string }

/** Fills what the draft kept and says so. Returns the index of the step to open, or -1 when there is no draft. */
export function resumeDraft(root: HTMLElement, steps: string[], total: number, money: (n: number) => string): number {
  const q = new URLSearchParams(location.search)
  const ref = q.get('draft')
  if (!ref) return -1
  let d: DraftData | null
  try {
    d = JSON.parse(sessionStorage.getItem(DRAFT_KEY) ?? 'null') as DraftData | null
  } catch {
    d = null
  }
  if (d && d.ref === ref) {
    const sets = [...root.querySelectorAll<HTMLElement>('[data-trav-set]')].filter((s) => !s.hidden)
    d.trav.forEach((t, i) => {
      const set = sets[i]
      if (!set) return
      set.querySelectorAll<HTMLInputElement>('input[type="radio"]').forEach((r) => (r.checked = r.value === t.title))
      put(set, 'first', t.first)
      put(set, 'last', t.last)
      if (t.dob) put(set, 'dob', t.dob)
      const nat = set.querySelector<HTMLSelectElement>('[data-nat]')
      if (nat && t.nat && [...nat.options].some((o) => o.value === t.nat)) nat.value = t.nat
    })
    const phone = root.querySelector<HTMLInputElement>('[data-contact-phone]')
    if (phone && d.phone && !phone.value) { phone.value = d.phone; phone.dispatchEvent(new Event('input', { bubbles: true })) }
    const email = root.querySelector<HTMLInputElement>('#cemail')
    if (email && d.email && !email.value) { email.value = d.email; email.dispatchEvent(new Event('input', { bubbles: true })) }
  }

  const note = root.querySelector<HTMLElement>('[data-draft-note]')
  if (note) {
    const w = JSON.parse(note.dataset.draftNote!) as Words
    const was = Number(q.get('was'))
    const price = !was || was === total ? w.same : w.changed.replace('{was}', money(was))
    note.textContent = `${w.kept.replace('{ref}', `\u2068${ref}\u2069`)} ${price}`
    note.hidden = false
  }
  const i = steps.indexOf(q.get('step') ?? '')
  return i
}

/**
 * A refresh keeps what was typed: a phone often drops this tab while the visitor approves the payment in SuperQi.
 * Same rules as a draft: this tab only, for this trip only (the same address), and never the passport number, so that
 * is the one field to type again. Forgotten once the booking is confirmed.
 */
const FORM_KEY = 'rahal-demo-form'
type FormData = { trip: string; trav: (DraftTraveller & { expiry?: string })[]; phone: string; email: string }

export function keepForm(root: HTMLElement) {
  const sets = [...root.querySelectorAll<HTMLElement>('[data-trav-set]')].filter((s) => !s.hidden)
  const contact = [...root.querySelectorAll<HTMLInputElement>('[data-contact-phone], #cemail')]
  // A date field shows the date in words and keeps the plain one in data-iso (src/scripts/date-field.ts).
  const value = (set: HTMLElement, k: string) => {
    const inp = set.querySelector<HTMLInputElement>(`[data-k="${k}"]`)
    return (inp?.hasAttribute('data-date-input') ? inp.dataset.iso : inp?.value) ?? ''
  }
  try {
    const d = JSON.parse(sessionStorage.getItem(FORM_KEY) ?? 'null') as FormData | null
    if (d?.trip === location.search) {
      d.trav.forEach((t, i) => {
        const set = sets[i]
        if (!set) return
        set.querySelectorAll<HTMLInputElement>('input[type="radio"]').forEach((r) => (r.checked = r.value === t.title))
        for (const k of ['first', 'last', 'dob', 'expiry'] as const) if (t[k]) put(set, k, t[k])
        const nat = set.querySelector<HTMLSelectElement>('[data-nat]')
        if (nat && t.nat) { nat.value = t.nat; nat.dispatchEvent(new Event('change', { bubbles: true })) }
      })
      contact.forEach((el) => {
        const v = el.id === 'cemail' ? d.email : d.phone
        if (v) { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })) }
      })
    }
  } catch { /* storage off: the form starts empty */ }

  let timer = 0
  const save = () => {
    const data: FormData = {
      trip: location.search,
      trav: sets.map((set) => ({
        title: set.querySelector<HTMLInputElement>('input[type="radio"]:checked')?.value === 'mrs' ? 'mrs' : 'mr',
        first: value(set, 'first'), last: value(set, 'last'), dob: value(set, 'dob'), expiry: value(set, 'expiry'),
        nat: set.querySelector<HTMLSelectElement>('[data-nat]')?.value,
      })),
      phone: contact.find((el) => el.id !== 'cemail')?.value ?? '',
      email: contact.find((el) => el.id === 'cemail')?.value ?? '',
    }
    try { sessionStorage.setItem(FORM_KEY, JSON.stringify(data)) } catch { /* storage off */ }
  }
  const later = () => { window.clearTimeout(timer); timer = window.setTimeout(save, 250) }
  root.addEventListener('input', later)
  root.addEventListener('change', later)
  return () => {
    window.clearTimeout(timer)
    root.removeEventListener('input', later)
    root.removeEventListener('change', later)
    try { sessionStorage.removeItem(FORM_KEY) } catch { /* storage off */ }
  }
}

function put(set: HTMLElement, k: string, v: string) {
  const inp = set.querySelector<HTMLInputElement>(`[data-k="${k}"]`)
  if (!inp) return
  if (inp.hasAttribute('data-date-input')) inp.dispatchEvent(new CustomEvent('date:set', { detail: v }))
  else inp.value = v
  inp.dispatchEvent(new Event('input', { bubbles: true }))
}
