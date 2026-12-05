/**
 * [data-plan] links/buttons prefill the Trip Planner on the page ("rahal:plan"; the planner scrolls
 * itself into view and focuses the next field). Use an <a href="#planner"> so it still jumps without JS.
 */
document.addEventListener('click', (e) => {
  const el = (e.target as Element | null)?.closest?.('[data-plan]') as HTMLElement | null
  if (!el) return
  e.preventDefault()
  const d = el.dataset
  window.dispatchEvent(new CustomEvent('rahal:plan', { detail: { service: d.planService || 'flights', place: d.planPlace || undefined, origin: d.planOrigin || undefined } }))
})

export {}
