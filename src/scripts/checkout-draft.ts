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
  let d: DraftData | null = null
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

function put(set: HTMLElement, k: string, v: string) {
  const inp = set.querySelector<HTMLInputElement>(`[data-k="${k}"]`)
  if (!inp) return
  if (inp.hasAttribute('data-date-input')) inp.dispatchEvent(new CustomEvent('date:set', { detail: v }))
  else inp.value = v
  inp.dispatchEvent(new Event('input', { bubbles: true }))
}
