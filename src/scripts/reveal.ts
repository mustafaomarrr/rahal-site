/** Adds .is-in to [data-reveal] elements the first time they enter the viewport (CSS does the motion). */
const els = document.querySelectorAll<HTMLElement>('[data-reveal]')
if ('IntersectionObserver' in window && els.length) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        e.target.classList.add('is-in')
        io.unobserve(e.target)
      }
    },
    // From the first pixel: waiting for more of it left empty space on the screen when someone scrolled fast.
    { threshold: 0 },
  )
  els.forEach((el) => io.observe(el))
} else els.forEach((el) => el.classList.add('is-in'))

// iOS Safari only shows :active press feedback (cards, chips, buttons) when the page listens for touches.
document.addEventListener('touchstart', () => {}, { passive: true })

export {}
