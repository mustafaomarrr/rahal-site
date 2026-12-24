/**
 * Links to a place on the same page glide there; everything else (Back, a restored page, a new step) goes straight to
 * its place. The glide is the browser's own, switched on for the length of that one move (html.glide in index.css).
 *
 * Three more, as people know them from their apps:
 *  - the menu item of the page you are on, or the logo on the homepage, takes you back to the top (iPhone tab bars), so no
 *    button has to float over the page for it;
 *  - photos come in softly on a mint box, in place of appearing in strips (Airbnb, Klook and Kayak draw grey boxes);
 *  - articles show how much is left to read, as a thin line under the header.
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
