import * as React from "react"

/** True while the media query matches. Desktop in these boards = 1024px and up (the site's lg). */
export function useMediaQuery(query: string) {
  const [matches, setMatches] = React.useState(() => window.matchMedia(query).matches)
  React.useEffect(() => {
    const mq = window.matchMedia(query)
    const update = () => setMatches(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [query])
  return matches
}

export const DESKTOP = "(min-width: 1024px)"

/**
 * One hand-off at a time (DF-25, DF-30): true while any primary hand-off ([data-cta]) is on screen
 * below the sticky header. The phone sticky bar and the desktop header button hide while it's true.
 */
export function usePrimaryOnScreen() {
  const [onScreen, setOnScreen] = React.useState(true)
  React.useEffect(() => {
    let io: IntersectionObserver | undefined
    const setup = () => {
      io?.disconnect()
      // [data-cta-quiet]: an alternative action (the store links) that also keeps the bar away, but isn't a hand-off.
      const primaries = [...document.querySelectorAll("[data-cta], [data-cta-quiet]")]
      if (!primaries.length) {
        setOnScreen(false)
        return
      }
      const head = document.querySelector<HTMLElement>("[data-site-header]")
      const pos = head ? getComputedStyle(head).position : ""
      // A sticky header covers the top of the screen, unless it has slid away (phones hide it on scroll down).
      const top = head && (pos === "sticky" || pos === "fixed") && head.dataset.hidden === undefined ? head.offsetHeight : 0
      const visible = new Set<Element>()
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) visible.add(e.target)
            else visible.delete(e.target)
          }
          setOnScreen(visible.size > 0)
        },
        { rootMargin: `-${top + 1}px 0px -1px 0px` }
      )
      for (const el of primaries) io.observe(el)
    }
    setup()
    const mq = window.matchMedia(DESKTOP)
    mq.addEventListener("change", setup)
    // Main buttons can appear later (a tab switch, a result): re-scan when the set of [data-cta] changes.
    let known = [...document.querySelectorAll("[data-cta], [data-cta-quiet]")]
    let timer = 0
    const mo = new MutationObserver(() => {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        const now = [...document.querySelectorAll("[data-cta], [data-cta-quiet]")]
        if (now.length !== known.length || now.some((el, i) => el !== known[i])) {
          known = now
          setup()
        }
      }, 100)
    })
    mo.observe(document.body, { childList: true, subtree: true })
    // The covered strip changes when the header hides or comes back: measure again.
    const head = document.querySelector("[data-site-header]")
    const ho = new MutationObserver(setup)
    if (head) ho.observe(head, { attributes: true, attributeFilter: ["data-hidden"] })
    return () => {
      io?.disconnect()
      mo.disconnect()
      ho.disconnect()
      window.clearTimeout(timer)
      mq.removeEventListener("change", setup)
    }
  }, [])
  return onScreen
}
