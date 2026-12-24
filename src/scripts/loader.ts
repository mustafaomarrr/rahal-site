/**
 * Loading, everywhere on the site. The loader shows only when something really takes time (never on a page that opens
 * at once), and it always ends. A search is the one that always shows it: from the press, until the name has been
 * written once (PageLoader.astro carries on with it on the results page). A real search takes longer than that anyway.
 *
 *  - Opening a page or a search: the pressed button shows the logo after 0.15s, the whole page after 0.5s.
 *    Both end when the next page arrives, when the visitor stops it or comes Back, and after 30s whatever happens.
 *  - waitIn(box): the logo in the middle of a box that waits for its content (a map), or at the end of a field
 *    (waitIn(box, 'end')). Returns the function that ends it.
 *  - busy(button): the logo inside a button while its action runs. Returns the function that ends it.
 * For both: `const done = waitIn(box); load().finally(done)`.
 */
import { LOADER_CLIPS, LOADER_SVG, SEARCH_BEGAN } from '../lib/loader'

const BUTTON_AFTER = 150
const BOX_AFTER = 300
const PAGE_AFTER = 500
const GIVE_UP = 30_000

// The logo shapes that every loader on the page is cut with. Not inside a hidden box: some browsers ignore them there.
// (A results page has them in it already.)
if (!document.getElementById('rl-ha')) {
  const shapes = document.createElement('div')
  shapes.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden'
  shapes.setAttribute('aria-hidden', 'true')
  shapes.innerHTML = `<svg width="0" height="0"><defs>${LOADER_CLIPS}</defs></svg>`
  document.body.append(shapes)
}
document.documentElement.classList.add('rl-ready')

const logo = () => {
  const s = document.createElement('span')
  s.className = 'rl is-small'
  s.setAttribute('aria-hidden', 'true')
  s.innerHTML = LOADER_SVG
  return s
}

/** How many things each box waits for: it shows one loader, until the last of them is here. */
const waits = new WeakMap<HTMLElement, number>()

export function waitIn(box: HTMLElement, at: 'middle' | 'end' = 'middle'): () => void {
  let over = false
  waits.set(box, (waits.get(box) ?? 0) + 1)
  const t = window.setTimeout(() => {
    if (box.querySelector(':scope > .rl-over')) return
    const el = document.createElement('span')
    el.className = at === 'end' ? 'rl-over is-end' : 'rl-over'
    el.append(logo())
    if (getComputedStyle(box).position === 'static') box.style.position = 'relative'
    box.append(el)
  }, BOX_AFTER)
  return () => {
    if (over) return
    over = true
    clearTimeout(t)
    const left = (waits.get(box) ?? 1) - 1
    waits.set(box, left)
    if (!left) box.querySelector(':scope > .rl-over')?.remove()
  }
}

export function busy(btn: HTMLElement): () => void {
  let el: HTMLElement | null = null
  const t = window.setTimeout(() => {
    el = document.createElement('span')
    el.className = 'rl-in'
    el.style.setProperty('--rl-ink', getComputedStyle(btn).color)
    el.append(logo())
    if (getComputedStyle(btn).position === 'static') btn.style.position = 'relative'
    btn.append(el)
    btn.classList.add('is-busy')
    btn.setAttribute('aria-busy', 'true')
  }, BUTTON_AFTER)
  return () => {
    clearTimeout(t)
    if (!el) return
    el.remove()
    el = null
    btn.classList.remove('is-busy')
    btn.removeAttribute('aria-busy')
  }
}

/* ── Opening a page ─────────────────────────────────── */
const veil = document.querySelector<HTMLElement>('[data-page-loader]')
const mark = document.querySelector<HTMLElement>('[data-page-loader-mark]')
if (mark && !mark.firstElementChild) mark.innerHTML = LOADER_SVG
const text = document.querySelector<HTMLElement>('[data-page-loader-text]')
const spoken = document.querySelector<HTMLElement>('[data-page-loader-say]')
let timers: number[] = []
let freeButton: (() => void) | null = null
/** Counts the pages that began to open, so one that was dropped can't end the loader of the one after it. */
let opening = 0

/** Drop what hasn't shown yet, and the button's loader. */
const calm = () => {
  timers.forEach(clearTimeout)
  timers = []
  freeButton?.()
  freeButton = null
}
const end = () => {
  calm()
  if (!veil || veil.hidden) return
  veil.hidden = true
  document.documentElement.classList.remove('is-waiting')
  if (text) text.textContent = ''
  if (spoken) spoken.textContent = ''
}
/** A new search. Not the way back to one's results (Back, or a link on a detail page), a reload, or the same page in another language. */
const isSearch = (to: URL, from: Element | null, how: string) =>
  /\/search\//.test(to.pathname) &&
  how === 'push' &&
  !/\/(hotel|flight|esim\/plan)\/|\/checkout/.test(location.pathname) &&
  !from?.closest('[data-lang-link]')

const begin = (to: URL, from: Element | null, how = 'push') => {
  if (!veil) return
  calm()
  const search = isSearch(to, from, how)
  const show = () => {
    const words = text?.dataset[to.pathname.match(/\/search\/(\w+)/)?.[1] ?? 'page'] ?? text?.dataset.page ?? ''
    if (text) text.textContent = words
    if (spoken) spoken.textContent = words
    document.documentElement.classList.add('is-waiting')
    veil.hidden = false
  }
  if (search) {
    try {
      sessionStorage.setItem(SEARCH_BEGAN, String(Date.now()))
    } catch {
      /* private mode: the loader ends with this page */
    }
    show()
    timers.push(window.setTimeout(end, GIVE_UP))
    return
  }
  const btn = from?.closest<HTMLElement>('.btn, button[type="submit"]')
  if (btn) freeButton = busy(btn)
  timers.push(window.setTimeout(show, PAGE_AFTER), window.setTimeout(end, GIVE_UP))
}

/** Only a move to another page of this site: not a phone number, a file, the app, a new tab, or a place on this page. */
const leaves = (to: URL) =>
  to.origin === location.origin && !to.pathname.startsWith('/api/') && to.pathname + to.search !== location.pathname + location.search

let pressed: { el: Element | null; at: number } = { el: null, at: 0 }
const nav = (window as { navigation?: EventTarget }).navigation
if (nav) {
  // The browser says itself when a page starts to open and when that was stopped, however it began.
  addEventListener('click', (e) => (pressed = { el: e.target as Element, at: e.timeStamp }), true)
  addEventListener('submit', (e) => (pressed = { el: e.submitter ?? (e.target as Element).querySelector('[type="submit"]'), at: e.timeStamp }), true)
  nav.addEventListener('navigate', (ev) => {
    const e = ev as Event & { hashChange: boolean; downloadRequest: string | null; navigationType: string; signal: AbortSignal; destination: { url: string; sameDocument: boolean } }
    if (e.hashChange || e.downloadRequest !== null || e.destination.sameDocument) return
    const to = new URL(e.destination.url)
    if (to.origin !== location.origin || to.pathname.startsWith('/api/')) return
    begin(to, e.timeStamp - pressed.at < 1000 ? pressed.el : null, e.navigationType)
    const mine = ++opening
    e.signal.addEventListener('abort', () => {
      if (mine !== opening) return
      try {
        sessionStorage.removeItem(SEARCH_BEGAN)
      } catch {
        /* private mode */
      }
      end()
    })
  })
} else {
  // Older browsers: the links and forms themselves, after the page's own code had its say.
  addEventListener('click', (e) => {
    const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href]')
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    if ((a.target && a.target !== '_self') || a.hasAttribute('download')) return
    const to = new URL(a.href, location.href)
    if (leaves(to)) begin(to, a)
  })
  addEventListener('submit', (e) => {
    const f = e.target as HTMLFormElement
    if (e.defaultPrevented || f.method === 'dialog' || (f.target && f.target !== '_self')) return
    begin(new URL(f.action, location.href), e.submitter ?? f.querySelector('[type="submit"]'))
  })
}
// The page is left, or comes back from the browser's memory: it must never come back with the loader on it.
addEventListener('pagehide', end)
addEventListener('pageshow', (e) => {
  if (e.persisted) end()
})
// Esc stops a page that is opening in most browsers; the loader goes with it.
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && veil && !veil.hidden) end()
})
