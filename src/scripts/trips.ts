/**
 * "My trips" (قائمة سفري) for the travel guide, design only (Dec 17 2026): destinations saved in this browser
 * (localStorage), nothing is sent anywhere. Live rahal.net has the same list.
 *
 *  [data-save-trip="slug"]   toggle button (aria-pressed); optional [data-save-label] child with
 *                            data-on / data-off text. Works for buttons added later (event delegation).
 *  [data-trips-count]        shows the number saved.
 *  dialog[data-trips]        side panel: [data-trips-list] filled from script[data-trips-data] (slug → name, href,
 *                            line), [data-trips-empty] shown when nothing is saved.
 *  [data-trips-open]         opens the panel; [data-trips-close] or a click on the backdrop closes it.
 */
import { formatPageNumber } from '../lib/i18n'
const KEY = 'rahal-trips'

function read(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []
  } catch {
    return []
  }
}
function write(list: string[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list))
  } catch {
    /* private mode: the list lives for this page only */
  }
}

let trips = read()

type Entry = { name: string; href: string; line: string; photo?: string }
const dataEl = document.querySelector<HTMLScriptElement>('script[data-trips-data]')
const data: Record<string, Entry> = dataEl ? JSON.parse(dataEl.textContent ?? '{}') : {}
const dialog = document.querySelector<HTMLDialogElement>('dialog[data-trips]')

function sync() {
  for (const b of document.querySelectorAll<HTMLButtonElement>('[data-save-trip]')) {
    const on = trips.includes(b.dataset.saveTrip ?? '')
    b.setAttribute('aria-pressed', String(on))
    const label = b.querySelector<HTMLElement>('[data-save-label]')
    if (label) label.textContent = (on ? label.dataset.on : label.dataset.off) ?? label.textContent
  }
  for (const c of document.querySelectorAll<HTMLElement>('[data-trips-count]')) c.textContent = formatPageNumber(trips.length)
  for (const c of document.querySelectorAll<HTMLElement>('[data-trips-has]')) c.classList.toggle('has-trips', trips.length > 0)
  renderList()
}

function renderList() {
  if (!dialog) return
  const list = dialog.querySelector<HTMLElement>('[data-trips-list]')
  const empty = dialog.querySelector<HTMLElement>('[data-trips-empty]')
  const tpl = dialog.querySelector<HTMLTemplateElement>('template[data-trips-item]')
  if (!list || !tpl) return
  list.replaceChildren()
  for (const slug of trips) {
    const e = data[slug]
    if (!e) continue
    const li = tpl.content.firstElementChild?.cloneNode(true) as HTMLElement | undefined
    if (!li) continue
    const a = li.querySelector<HTMLAnchorElement>('a')
    if (a) a.href = e.href
    const photo = li.querySelector<HTMLImageElement>('[data-photo]')
    if (photo && e.photo) photo.src = e.photo
    const name = li.querySelector<HTMLElement>('[data-name]')
    if (name) name.textContent = e.name
    const line = li.querySelector<HTMLElement>('[data-line]')
    if (line) line.textContent = e.line
    const rm = li.querySelector<HTMLButtonElement>('[data-remove]')
    if (rm) {
      rm.dataset.remove = slug
      rm.setAttribute('aria-label', `${rm.dataset.label ?? ''} ${e.name}`.trim())
    }
    list.append(li)
  }
  if (empty) empty.hidden = list.children.length > 0
}

function toggle(slug: string) {
  trips = trips.includes(slug) ? trips.filter((s) => s !== slug) : [slug, ...trips]
  write(trips)
  sync()
}

document.addEventListener('click', (e) => {
  const t = e.target as HTMLElement
  const save = t.closest<HTMLButtonElement>('[data-save-trip]')
  if (save) {
    e.preventDefault()
    toggle(save.dataset.saveTrip ?? '')
    save.classList.remove('is-popped')
    void save.offsetWidth
    save.classList.add('is-popped')
    return
  }
  const rm = t.closest<HTMLButtonElement>('[data-remove]')
  if (rm && rm.dataset.remove) {
    toggle(rm.dataset.remove)
    return
  }
  if (t.closest('[data-trips-open]') && dialog) {
    renderList()
    dialog.showModal()
    return
  }
  if (t.closest('[data-trips-close]') && dialog) dialog.close()
})

// A click on the backdrop (the dialog element itself, outside its panel) closes the panel.
dialog?.addEventListener('click', (e) => {
  if (e.target === dialog) dialog.close()
})

// Other tabs: keep in step.
window.addEventListener('storage', (e) => {
  if (e.key !== KEY) return
  trips = read()
  sync()
})
document.addEventListener('trips:sync', sync)

sync()

export {}
