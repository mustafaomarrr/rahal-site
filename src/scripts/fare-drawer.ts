/**
 * Fare options drawer on the flight results page (pattern from Rahal's corporate booking app).
 * Picking a flight opens a dialog with its fares; each fare's Select goes on to checkout with the page's own
 * params plus `flight` and `fare`. Bottom sheet on phones (drag the handle down to close), side panel from the
 * inline-end edge on wider screens. Motion is CSS (transform/opacity); none with reduced motion.
 * Without JS the flight's link still goes straight to checkout.
 */
type FareCfg = { intl: string; currency: string; checkout: string }

export function initFareDrawer() {
  const layer = document.querySelector<HTMLElement>('[data-fare-layer]')
  if (!layer) return
  const panel = layer.querySelector<HTMLElement>('[data-fare-panel]')!
  const grip = layer.querySelector<HTMLElement>('[data-fare-grip]')!
  const cfg = JSON.parse(layer.dataset.fareCfg!) as FareCfg
  const nf = new Intl.NumberFormat(cfg.intl)
  const reduceMq = matchMedia('(prefers-reduced-motion: reduce)')
  const phone = matchMedia('(max-width: 47.99rem)')
  const fill = (sel: string, text: string) => layer.querySelectorAll<HTMLElement>(sel).forEach((el) => (el.textContent = text))

  let opener: HTMLElement | null = null
  let closeTimer = 0

  const fillFlight = (card: HTMLElement) => {
    const d = card.dataset
    fill('[data-fd-name]', d.name ?? '')
    fill('[data-fd-dep]', d.dep ?? '')
    fill('[data-fd-arr]', d.arr ?? '')
    fill('[data-fd-dur]', d.durLabel ?? '')
    fill('[data-fd-from]', card.querySelector('[data-from-code]')?.textContent ?? '')
    fill('[data-fd-to]', card.querySelector('[data-to-code]')?.textContent ?? '')
    fill('[data-fd-stops]', card.querySelector('.line > span:last-child')?.textContent?.trim() ?? '')
    const logo = layer.querySelector<HTMLElement>('[data-fd-logo]')!
    logo.replaceChildren(...[...(card.querySelector('.logo')?.childNodes ?? [])].map((n) => n.cloneNode(true)))

    const base = Number(d.price)
    const q = new URLSearchParams(location.search)
    q.set('flight', d.air ?? '')
    layer.querySelectorAll<HTMLElement>('[data-fare]').forEach((fare) => {
      const price = Math.round((base * (1 + Number(fare.dataset.add))) / 1000) * 1000
      fare.querySelector('[data-fare-price]')!.textContent = `${nf.format(price)} ${cfg.currency}`
      q.set('fare', fare.dataset.fare!)
      fare.querySelector<HTMLAnchorElement>('[data-fare-select]')!.href = `${cfg.checkout}?${q}`
    })
  }

  const isOpen = () => layer.classList.contains('is-open')

  const open = (card: HTMLElement, from: HTMLElement) => {
    clearTimeout(closeTimer)
    opener = from
    fillFlight(card)
    layer.hidden = false
    void panel.offsetWidth // start the slide from the closed position
    layer.classList.add('is-open')
    opener.setAttribute('aria-expanded', 'true')
    document.documentElement.style.overflow = 'hidden'
    panel.querySelector('.fare-body')!.scrollTop = 0
    panel.focus({ preventScroll: true })
  }

  const close = () => {
    if (!isOpen()) return
    layer.classList.remove('is-open')
    document.documentElement.style.overflow = ''
    opener?.setAttribute('aria-expanded', 'false')
    opener?.focus({ preventScroll: true })
    // Hide once the slide-out ends (transform/opacity only, 0.32s).
    closeTimer = window.setTimeout(() => (layer.hidden = true), reduceMq.matches ? 0 : 340)
  }

  document.querySelectorAll<HTMLAnchorElement>('[data-fare-open]').forEach((btn) => {
    btn.setAttribute('aria-expanded', 'false')
    btn.addEventListener('click', (e) => {
      const card = btn.closest<HTMLElement>('[data-item]')
      if (!card) return
      e.preventDefault()
      open(card, btn)
    })
  })
  layer.querySelectorAll('[data-fare-close]').forEach((el) => el.addEventListener('click', close))

  document.addEventListener('keydown', (e) => {
    if (!isOpen()) return
    if (e.key === 'Escape') {
      e.preventDefault()
      close()
      return
    }
    if (e.key !== 'Tab') return
    // Keep focus inside the dialog.
    const items = [...panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')]
    if (!items.length) return
    const first = items[0]
    const last = items[items.length - 1]
    const at = document.activeElement
    if (e.shiftKey && (at === first || at === panel)) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && at === last) {
      e.preventDefault()
      first.focus()
    } else if (!panel.contains(at)) {
      e.preventDefault()
      first.focus()
    }
  })

  /* ── Drag the sheet down to close (phones) ─────────── */
  let startY = 0
  let dy = 0
  let dragging = false
  grip.addEventListener('pointerdown', (e) => {
    if (!phone.matches || (e.target as Element).closest('button')) return
    dragging = true
    startY = e.clientY
    dy = 0
    panel.style.transition = 'none'
    grip.setPointerCapture(e.pointerId)
  })
  grip.addEventListener('pointermove', (e) => {
    if (!dragging) return
    dy = Math.max(0, e.clientY - startY)
    panel.style.transform = `translateY(${dy}px)`
  })
  const endDrag = () => {
    if (!dragging) return
    dragging = false
    panel.style.transition = ''
    panel.style.transform = ''
    if (dy > Math.min(120, panel.offsetHeight / 4)) close()
  }
  grip.addEventListener('pointerup', endDrag)
  grip.addEventListener('pointercancel', endDrag)
}
