// Sticky hand-off bar (phones): visible whenever the hero's own action is off screen, above or below.
// On short phones (360×740, Safari 390×664) the planner button starts below the fold, so the bar is the
// first-screen hand-off; once the hero button scrolls into view, the bar steps aside.
const bar = document.querySelector('[data-sticky]')
const cta = document.querySelector('[data-hero-cta]')
if (bar && cta && 'IntersectionObserver' in window) {
  new IntersectionObserver(([e]) => { bar.hidden = e.isIntersecting }).observe(cta)
}
