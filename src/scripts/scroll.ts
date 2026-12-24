/**
 * Links to a place on the same page glide there; everything else (Back, a restored page, a new step) goes straight to
 * its place. The glide is the browser's own, switched on for the length of that one move (html.glide in index.css).
 */
const html = document.documentElement
let t = 0
const rest = () => {
  clearTimeout(t)
  html.classList.remove('glide')
}
addEventListener('click', (e) => {
  const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href*="#"]')
  if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return
  if (a.origin !== location.origin || a.pathname !== location.pathname || a.search !== location.search || a.hash.length < 2) return
  html.classList.add('glide')
  clearTimeout(t)
  // A long page glides for about a second. The timer is for a link to where the page already is (nothing scrolls).
  t = window.setTimeout(rest, 1500)
})
addEventListener('scrollend', (e) => {
  if (e.target === document) rest()
})

export {}
