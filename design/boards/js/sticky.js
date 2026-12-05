// Show the sticky hand-off bar only once the hero's own action has scrolled out of view (phones).
const bar = document.querySelector('[data-sticky]')
const cta = document.querySelector('[data-hero-cta]')
if (bar && cta && 'IntersectionObserver' in window) {
  new IntersectionObserver(([e]) => { bar.hidden = e.isIntersecting || e.boundingClientRect.top > 0 }).observe(cta)
}
