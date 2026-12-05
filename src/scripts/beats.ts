/**
 * Scroll-driven explainer: [data-beats] holds a sticky [data-beat-stage] and [data-beat-step] texts.
 * The step crossing the middle of the viewport becomes active and the stage shows that beat.
 * Plain IntersectionObserver (no GSAP needed: discrete beats, CSS does the transitions; V2-24).
 * Reduced motion: same states, CSS drops the transitions. Without JS: texts read as a list.
 */
for (const root of document.querySelectorAll<HTMLElement>('[data-beats]')) {
  const stage = root.querySelector<HTMLElement>('[data-beat-stage]')
  const steps = [...root.querySelectorAll<HTMLElement>('[data-beat-step]')]
  if (!stage || !steps.length) continue
  const set = (n: number) => {
    stage.dataset.beat = String(n)
    steps.forEach((s, i) => s.classList.toggle('is-active', i === n))
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) set(steps.indexOf(e.target as HTMLElement))
    },
    { rootMargin: '-45% 0px -45% 0px' },
  )
  steps.forEach((s) => io.observe(s))
  set(0)
}

export {}
