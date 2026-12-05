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
      const primaries = [...document.querySelectorAll("[data-cta]")]
      if (!primaries.length) {
        setOnScreen(false)
        return
      }
      const head = document.querySelector<HTMLElement>("[data-site-header]")
      const pos = head ? getComputedStyle(head).position : ""
      const top = head && (pos === "sticky" || pos === "fixed") ? head.offsetHeight : 0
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
    return () => {
      io?.disconnect()
      mq.removeEventListener("change", setup)
    }
  }, [])
  return onScreen
}
