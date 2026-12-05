import * as React from "react"
import { useMediaQuery } from "@/lib/use-media"

/**
 * Motion ported from V2 (docs/design/MERGE-PLAN.md §2). Tokens live in index.css; these hooks only decide
 * when a state changes. Every hook does nothing when the visitor asks for reduced motion.
 */
export const REDUCED = "(prefers-reduced-motion: reduce)"
export const useReducedMotion = () => useMediaQuery(REDUCED)

/**
 * Reveal (orientation): an element below the first screen starts "pending" (hidden 16px low) and becomes "in"
 * once, the first time it enters the viewport. Elements already on screen are never touched, so the first screen
 * never waits. Set before paint (layout effect), so nothing flashes.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = React.useRef<T>(null)
  React.useLayoutEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia(REDUCED).matches || !("IntersectionObserver" in window)) return
    if (el.getBoundingClientRect().top < window.innerHeight) return
    el.dataset.reveal = "pending"
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        el.dataset.reveal = "in"
        io.disconnect()
      },
      { rootMargin: "0px 0px -10% 0px" }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return ref
}

/**
 * Header (room on a phone, orientation): hidden while the visitor scrolls down past 140px, back as soon as they
 * scroll up. Never hidden while `keep` is true (a menu is open, or focus is inside the header).
 */
export function useHideOnScroll(keep: boolean) {
  const [hidden, setHidden] = React.useState(false)
  React.useEffect(() => {
    if (window.matchMedia(REDUCED).matches) return
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (Math.abs(y - last) < 4) return
      setHidden(y > last && y > 140)
      last = y
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])
  return hidden && !keep
}

/** Field highlight: mark `el` once (CSS [data-flash] fades a mint background out). */
export function flash(el: HTMLElement | null) {
  if (!el) return
  delete el.dataset.flash
  void el.offsetWidth // restart the animation if it is already running
  el.dataset.flash = ""
  window.setTimeout(() => delete el.dataset.flash, 1300)
}
