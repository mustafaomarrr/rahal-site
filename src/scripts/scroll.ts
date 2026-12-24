/**
 * Links to a place on the same page glide there; everything else (Back, a restored page, a new step) goes straight to
 * its place. The glide is the browser's own, switched on for the length of that one move (html.glide in index.css).
 *
 * Three more, as people know them from their apps:
 *  - the menu item of the page you are on, or the logo on the homepage, takes you back to the top (iPhone tab bars), so no
 *    button has to float over the page for it;
 *  - photos come in softly on a mint box, in place of appearing in strips (Airbnb, Klook and Kayak draw grey boxes);
 *  - articles show how much is left to read, as a thin line under the header;
 *  - a choice that is half off the screen glides fully into view when it is picked, slowly enough to follow.
 */
const html = document.documentElement
let t = 0
const rest = () => {
  clearTimeout(t)
  html.classList.remove('glide')
}
// A long page glides for about a second. The timer is for a link to where the page already is (nothing scrolls).
const glide = () => {
  html.classList.add('glide')
  clearTimeout(t)
  t = window.setTimeout(rest, 1500)
}
addEventListener('click', (e) => {
  const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href*="#"]')
  if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return
  if (a.origin !== location.origin || a.pathname !== location.pathname || a.search !== location.search || a.hash.length < 2) return
  glide()
})
addEventListener('scrollend', (e) => {
  if (e.target === document) rest()
})

/* ── The page you are on, pressed again: back to the top ── */
addEventListener('click', (e) => {
  const a = (e.target as Element).closest?.<HTMLAnchorElement>('.tabbar a[href], #site-header a[href]')
  if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return
  if (a.origin !== location.origin || a.pathname !== location.pathname || a.search || a.hash || a.matches('[data-lang-link], .btn')) return
  e.preventDefault()
  glide()
  scrollTo({ top: 0 })
})

/* ── A choice that is half off the screen, picked: it glides into view ──
   The radio inside a card is hidden at the card's top. Pressing the part of a card that still shows made the browser
   focus that radio and throw the page to it in one frame. Here the radio takes focus without moving the page, and the
   page then moves only as far as the card needs. A touch, the wheel or a key stops the move at once. */
const still = matchMedia('(prefers-reduced-motion: reduce)')
let frame = 0
const stop = () => cancelAnimationFrame(frame)
for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown']) addEventListener(type, stop, { passive: true, capture: true })
/** Moves the page by this many pixels, slowly. */
export const slide = (by: number) => {
  stop()
  const from = scrollY
  const to = Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, from + by))
  if (still.matches) return scrollTo({ top: to, behavior: 'instant' })
  const ms = Math.min(950, 600 + Math.abs(to - from) * 0.7)
  let start = 0
  const step = (now: number) => {
    start ||= now
    const p = Math.min(1, (now - start) / ms)
    const eased = p < 0.5 ? 4 * p ** 3 : 1 - (2 - 2 * p) ** 3 / 2
    scrollTo({ top: from + (to - from) * eased, behavior: 'instant' })
    if (p < 1) frame = requestAnimationFrame(step)
  }
  frame = requestAnimationFrame(step)
}

/** The bar that stays put (header, tabs, pay bar) at this point of the screen, if there is one. */
const barAt = (x: number, y: number, card: HTMLElement) => {
  for (let el = document.elementFromPoint(x, y); el && el !== document.body; el = el.parentElement) {
    if (!/fixed|sticky/.test(getComputedStyle(el).position) || el.contains(card)) continue
    const r = el.getBoundingClientRect()
    if (r.height < innerHeight / 2) return r
  }
}
const bringIn = (card: HTMLElement) => {
  const r = card.getBoundingClientRect()
  if (r.height < 60) return
  const x = r.left + r.width / 2
  let top = 0
  for (let n = 0, bar; n < 3 && (bar = barAt(x, top + 2, card)); n++) top = Math.max(top, bar.bottom)
  let bottom = innerHeight
  for (const up of [2, 40]) bottom = Math.min(bottom, barAt(x, innerHeight - up, card)?.top ?? innerHeight)
  const above = r.top - (top + 20)
  const below = r.bottom - (bottom - 16)
  if (above < -8) slide(above)
  else if (below > 8) slide(Math.min(above, below))
}
addEventListener('click', (e) => {
  const at = e.target as Element
  const label = at.closest?.<HTMLLabelElement>('label')
  const input = label?.control as HTMLInputElement | null | undefined
  if (!label || !input || input.disabled || e.defaultPrevented || !/^(radio|checkbox)$/.test(input.type)) return
  if (at.closest('a, button, input, select, textarea')) return
  e.preventDefault()
  input.focus({ preventScroll: true })
  input.click()
  // Inside a sheet or a list with its own scrolling the page stays where it is.
  for (let el = label.parentElement; el && el !== document.body; el = el.parentElement) {
    const s = getComputedStyle(el)
    if (s.position === 'fixed' || (/auto|scroll/.test(s.overflowY) && el.scrollHeight > el.clientHeight)) return
  }
  requestAnimationFrame(() => label.isConnected && bringIn(label))
})

/* ── Photos: a mint box first, then the photo fades in. Only ones still on their way when the page's code runs. ── */
for (const img of document.querySelectorAll<HTMLImageElement>('main img[loading="lazy"]')) {
  const box = img.closest('picture')?.parentElement ?? img.parentElement
  if (img.complete || !box || img.width < 120 || !/hidden|clip/.test(getComputedStyle(box).overflow)) continue
  box.classList.add('photo-box')
  img.classList.add('photo-wait')
  const here = () => {
    img.classList.remove('photo-wait')
    img.classList.add('photo-in')
  }
  img.addEventListener('load', here, { once: true })
  img.addEventListener('error', here, { once: true })
}

/* ── Articles: how much is left to read ── */
const text = document.querySelector<HTMLElement>('[data-post-text], [data-read]')
const header = document.getElementById('site-header')
if (text && header && text.offsetHeight > innerHeight * 1.5) {
  const line = document.createElement('i')
  line.className = 'read-line'
  line.setAttribute('aria-hidden', 'true')
  header.append(line)
  let due = 0
  const draw = () => {
    due = 0
    const r = text.getBoundingClientRect()
    const from = header.offsetHeight
    line.style.scale = `${Math.min(1, Math.max(0, (from - r.top) / (r.height - (innerHeight - from) * 0.6)))} 1`
  }
  const ask = () => (due ||= requestAnimationFrame(draw))
  addEventListener('scroll', ask, { passive: true })
  addEventListener('resize', ask, { passive: true })
  draw()
}

export {}
