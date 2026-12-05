// One hand-off at a time (Mustafa, review of A): the phone sticky bar [data-sticky] and the desktop header
// button [data-header-cta] appear only while none of the page's primary hand-off buttons [data-cta]
// (the planner's main button, a page hero button, the closing band) is on screen.
// A primary counts as on screen once at least half of it is visible; below that the bar covers it anyway.
const primaries = [...document.querySelectorAll('[data-cta]')]
const secondaries = [...document.querySelectorAll('[data-sticky], [data-header-cta]')]
if (primaries.length && secondaries.length && 'IntersectionObserver' in window) {
  const onScreen = new Set()
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.intersectionRatio >= 0.5) onScreen.add(e.target)
      else onScreen.delete(e.target)
    }
    for (const el of secondaries) el.hidden = onScreen.size > 0
  }, { threshold: [0, 0.5, 1] })
  for (const el of primaries) io.observe(el)
}
