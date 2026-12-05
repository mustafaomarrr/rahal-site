// One hand-off at a time (Mustafa, review of A): the phone sticky bar [data-sticky] and the desktop header
// button [data-header-cta] appear only while none of the page's primary hand-off buttons [data-cta]
// (the planner's main button, a page hero button, the closing band) is on screen.
//
// "On screen" = any part of the button in the viewport below the sticky header (desktop). The phone bar never
// covers a primary: it slides away as soon as one starts to come into view, and comes back once none is left.
// On a short phone whose first screen ends above the planner button, the bar is the first screen's hand-off (DF-24).
// scripts/cta-check.mjs uses the same rule. The watched area is 1px inside each edge: a button whose edge exactly
// touches the header counts as on screen in both places (IntersectionObserver reports edge contact as intersecting
// and fires no new callback when a button slides from "partly visible" to "touching"), so they never disagree.
{ // block scope: classic script, keep these names out of the page globals
  const primaries = [...document.querySelectorAll('[data-cta]')]
  const secondaries = [...document.querySelectorAll('[data-sticky], [data-header-cta]')]
  const head = document.querySelector('[data-header-cta]')?.closest('header')

  if (primaries.length && secondaries.length && 'IntersectionObserver' in window) {
    // Secondaries are switched with .is-off (a.css slides the bar, fades the header button) instead of [hidden],
    // so the swap with a primary is a short movement, not a blink. They start off, so nothing flashes on load.
    for (const el of secondaries) { el.classList.add('is-off'); el.hidden = false }
    let io
    const covered = () => {
      const pos = head ? getComputedStyle(head).position : ''
      return pos === 'sticky' || pos === 'fixed' ? head.offsetHeight : 0
    }
    const setup = () => {
      io?.disconnect()
      const top = covered()
      const onScreen = new Set()
      io = new IntersectionObserver((entries) => {
        for (const e of entries) e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target)
        for (const el of secondaries) el.classList.toggle('is-off', onScreen.size > 0)
      }, { rootMargin: `-${top + 1}px 0px -1px 0px` })
      for (const el of primaries) io.observe(el)
    }
    setup()
    // The boards are reviewed by resizing one window: rebuild when the layout switches between phone and desktop.
    matchMedia('(min-width: 1024px)').addEventListener('change', setup)
  }
}
