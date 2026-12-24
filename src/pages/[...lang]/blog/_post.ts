/**
 * Article page behaviour (_Post.astro): marks the part being read in the contents list, folds the phone contents list
 * after a tap, keeps the booking button at the bottom on phones while the text is on screen, and shares the page. The
 * leading underscore keeps this file out of routing.
 */

// ── Contents list beside the text (laptops) ──
const toc = document.querySelector<HTMLElement>('[data-toc]')
if (toc) {
  const links = new Map([...toc.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')].map((a) => [decodeURIComponent(a.hash.slice(1)), a]))
  const heads = [...links.keys()].flatMap((id) => document.getElementById(id) ?? [])
  const box = toc.querySelector<HTMLElement>('ol')
  let now = ''
  const mark = () => {
    // The last heading above the top third of the screen is the part being read.
    const line = innerHeight * 0.33
    const id = heads.filter((h) => h.getBoundingClientRect().top < line).at(-1)?.id ?? ''
    if (id === now) return
    links.get(now)?.removeAttribute('aria-current')
    now = id
    const link = links.get(id)
    if (!link) return
    link.setAttribute('aria-current', 'true')
    if (box && box.scrollHeight > box.clientHeight) box.scrollTop = link.offsetTop - box.clientHeight / 2
  }
  let ticking = false
  addEventListener(
    'scroll',
    () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        ticking = false
        mark()
      })
    },
    { passive: true },
  )
  mark()
}

// ── Contents list above the text (phones and tablets) ──
const fold = document.querySelector<HTMLDetailsElement>('[data-toc-fold]')
fold?.addEventListener('click', (e) => {
  if ((e.target as Element).closest('a')) fold.open = false
})

// ── Booking button at the bottom (phones and tablets) ──
const bar = document.querySelector<HTMLElement>('[data-post-bar]')
const text = document.querySelector<HTMLElement>('[data-post-text]')
const plan = document.querySelector<HTMLElement>('[data-plan]')
if (bar && text) {
  const link = bar.querySelector('a')
  let reading = false
  let planShown = false
  const sync = () => {
    const on = reading && !planShown
    bar.classList.toggle('is-on', on)
    bar.setAttribute('aria-hidden', String(!on))
    if (link) link.tabIndex = on ? 0 : -1
    document.documentElement.style.scrollPaddingBlockEnd = on ? `${bar.offsetHeight}px` : ''
  }
  // On from when the text reaches the middle of the screen until it ends.
  new IntersectionObserver(([e]) => { reading = e.isIntersecting; sync() }, { rootMargin: '0px 0px -50% 0px' }).observe(text)
  if (plan) new IntersectionObserver(([e]) => { planShown = e.isIntersecting; sync() }).observe(plan)
}

// ── Share: the phone's share sheet where there is one, otherwise copy the link ──
for (const b of document.querySelectorAll<HTMLButtonElement>('[data-share]')) {
  b.addEventListener('click', async () => {
    const url = location.href.split('#')[0]
    if (navigator.share) {
      await navigator.share({ title: b.dataset.title, url }).catch(() => {})
      return
    }
    const label = b.querySelector<HTMLElement>('[data-share-label]')
    if (!label || !b.dataset.copied || !navigator.clipboard) return
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      return
    }
    const was = (label.dataset.was ??= label.textContent ?? '')
    label.setAttribute('role', 'status')
    label.textContent = b.dataset.copied
    setTimeout(() => {
      label.removeAttribute('role')
      label.textContent = was
    }, 2500)
  })
}

export {}
