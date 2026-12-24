/**
 * Pop-up eSIM checker (components/astro/EsimCheckSheet.astro + EsimPhoneCheck.astro).
 * [data-esim-sheet-open] links open the dialog instead of leaving the page; [data-esim-sheet-close] closes it.
 * The last phone checked in this tab (sessionStorage) is shown on every prompt.
 */
import { ESIM_PHONE_KEY } from '../lib/esim-phone'

type Picked = { model: string; support: 'yes' | 'regional' | 'no' }
const sheet = document.querySelector<HTMLDialogElement>('[data-esim-sheet]')

function read(): Picked | null {
  try {
    return JSON.parse(sessionStorage.getItem(ESIM_PHONE_KEY) ?? 'null') as Picked | null
  } catch {
    return null
  }
}

function paint(p: Picked | null) {
  if (!p) return
  for (const el of document.querySelectorAll<HTMLElement>('[data-esim-prompt]')) {
    const c = JSON.parse(el.dataset.esimPrompt ?? '{}') as { yours: string; status: Record<string, string> }
    const res = el.querySelector<HTMLElement>('[data-esim-prompt-res]')
    const text = el.querySelector<HTMLElement>('[data-esim-prompt-text]')
    if (!res || !text) continue
    const [before] = c.yours.split('{model}')
    text.textContent = before ?? ''
    res.querySelector('[data-esim-prompt-model]')!.textContent = p.model
    const word = res.querySelector<HTMLElement>('[data-esim-prompt-status]')!
    word.dataset.status = p.support
    word.textContent = c.status[p.support] ?? ''
    res.hidden = false
  }
}

if (sheet) {
  let opener: HTMLElement | null = null
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement
    const open = target.closest<HTMLElement>('[data-esim-sheet-open]')
    if (open && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
      e.preventDefault()
      opener = open
      sheet.showModal()
      sheet.querySelector<HTMLInputElement>('[data-esim-q]')?.focus({ preventScroll: true })
      return
    }
    if (target.closest('[data-esim-sheet-close]') && sheet.open) sheet.close()
  })
  // Tap on the dimmed area outside the panel closes it.
  sheet.addEventListener('click', (e) => {
    if (e.target !== sheet) return
    const r = sheet.getBoundingClientRect()
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom
    if (!inside) sheet.close()
  })
  // An Escape the checker used to close its list doesn't also close the pop-up.
  sheet.addEventListener('cancel', (e) => {
    const at = Number(sheet.querySelector<HTMLElement>('[data-esim-check]')?.dataset.escAt ?? 0)
    if (Date.now() - at < 150) e.preventDefault()
  })
  sheet.addEventListener('close', () => opener?.focus({ preventScroll: true }))
  document.addEventListener('esim:checked', (e) => paint((e as CustomEvent<Picked>).detail))
}
paint(read())
