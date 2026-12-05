/** Counts [data-count] up to its value once in view. The HTML already holds the final number (no-JS, SEO). */
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const lang = document.documentElement.lang
const fmt = new Intl.NumberFormat(lang === 'en' ? 'en-GB' : `${lang === 'ckb' ? 'ckb' : 'ar'}-IQ-u-nu-latn`)
const els = [...document.querySelectorAll<HTMLElement>('[data-count]')]
if (!reduce && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue
      io.unobserve(e.target)
      const el = e.target as HTMLElement
      const to = Number(el.dataset.count)
      const t0 = performance.now()
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / 1200)
        el.textContent = fmt.format(Math.round(to * (1 - Math.pow(1 - p, 4))))
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }
  }, { threshold: 0.6 })
  for (const el of els) {
    el.textContent = fmt.format(0)
    io.observe(el)
  }
}

export {}
