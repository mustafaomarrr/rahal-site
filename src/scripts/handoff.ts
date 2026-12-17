/**
 * Vanilla controller for the handoff sheet (src/components/astro/HandoffSheet.astro).
 * - Intercepts <a data-handoff …> and raw app links (link.qi.iq, /openapp/rahal) anywhere on the page.
 * - Listens for the "rahal:handoff" event from islands (planner trip card, eSIM coverage, offers).
 * - Fills the summary (ticket / promo code / note), the real deep link and store links (UTMs per
 *   page + placement), and on desktop renders a QR code of the exact link (uqr, loaded on demand).
 * - Native <dialog>: focus trap, Esc, inert page. Adds swipe-down-to-close and focus return.
 */
import { isAppLink, storeLink, superQiLink, type HandoffTarget, type Locale } from '../lib/handoff'
import type { HandoffDetail, TripSummary } from '../lib/handoff-events'
import { iconSvg } from '../lib/icon-client'

const dlg = document.getElementById('handoff') as HTMLDialogElement | null

if (dlg) {
  const locale = (document.body.dataset.locale || 'ar') as Locale
  const page = document.body.dataset.page || 'site'
  const $ = <T extends HTMLElement>(sel: string) => dlg.querySelector(sel) as T
  const summary = $<HTMLElement>('#handoff-summary')
  const slot = summary.querySelector('[data-slot]') as HTMLElement
  const cta = $<HTMLAnchorElement>('#handoff-cta')
  const appstore = $<HTMLAnchorElement>('#handoff-appstore')
  const playstore = $<HTMLAnchorElement>('#handoff-playstore')
  const noApp = $<HTMLDetailsElement>('.handoff-noapp')
  const qrBox = $<HTMLElement>('#handoff-qr')
  const qrSlot = qrBox.querySelector('[data-qr]') as HTMLElement
  const panel = $<HTMLElement>('.handoff-panel')
  const grab = $<HTMLElement>('[data-handoff-grab]')
  const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const desktop = () => window.matchMedia('(min-width: 64rem) and (hover: hover)').matches
  let opener: HTMLElement | null = null
  let isTrip = false

  const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
  const bdi = (s: string) => esc(s).replace(/([A-Za-z0-9][A-Za-z0-9 .+/@-]*[A-Za-z0-9]|[A-Za-z0-9])/g, '<bdi dir="ltr">$1</bdi>')

  function ticket(trip: TripSummary) {
    const end = (p?: { code?: string; name: string }, alignEnd = false) =>
      p
        ? `<div class="min-w-0 ${alignEnd ? 'text-end' : ''}">${p.code ? `<bdi dir="ltr" class="block text-h1 font-bold leading-none">${esc(p.code)}</bdi>` : ''}<span class="block truncate ${p.code ? 'text-small text-mint/80' : 'text-h2 font-bold'}">${bdi(p.name)}</span></div>`
        : ''
    const route =
      trip.from && trip.to
        ? `<span class="flex min-w-6 flex-1 items-center gap-1 text-volt" aria-hidden="true"><span class="h-0 flex-1 border-t-2 border-dotted border-volt/70"></span>${iconSvg('plane', 'size-5 rotate-90 rtl:-rotate-90')}<span class="h-0 flex-1 border-t-2 border-dotted border-volt/70"></span></span>`
        : ''
    const lines = trip.lines.map((l) => `<li class="inline-flex items-center gap-1.5">${iconSvg(l.icon, 'size-4 text-volt')}<span>${bdi(l.text)}</span></li>`).join('')
    const bars = [3, 1, 2, 1, 3, 2, 1, 2].map((w) => `<span class="h-full bg-forest" style="width:${w}px"></span>`).join('')
    const svc = trip.service === 'flights' ? 'plane' : trip.service === 'hotels' ? 'hotel' : 'sim'
    return `<div class="ticket flex bg-forest text-paper" style="--stub:4.5rem"><span class="ticket-notch top"></span><span class="ticket-notch bottom"></span>
      <div class="min-w-0 flex-1 p-4"><p class="text-micro font-medium text-volt">${esc(trip.label)}</p>
      ${trip.from || trip.to ? `<div class="mt-2 flex items-center gap-3">${end(trip.from)}${route}${end(trip.to, Boolean(trip.from))}</div>` : ''}
      <ul class="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-small">${lines}</ul></div>
      <div class="ticket-stub flex shrink-0 flex-col items-center justify-center gap-3 rounded-e-card border-s-2 border-dashed border-forest/30 bg-volt text-forest" style="width:var(--stub)" aria-hidden="true">${iconSvg(svc, 'size-7')}<span class="flex h-10 items-end gap-[3px]">${bars}</span></div></div>`
  }

  function offer(code: string, title?: string) {
    return `<div class="rounded-card bg-mint p-4">${title ? `<p class="mb-1 font-bold">${esc(title)}</p>` : ''}
      <div class="flex items-center justify-between gap-3"><bdi dir="ltr" class="text-h1 font-bold">${esc(code)}</bdi>
      <button type="button" class="btn btn-forest btn-sm" data-copy-code="${esc(code)}" aria-live="polite">${iconSvg('copy', 'size-4')}<span>${esc(dlg!.dataset.copy || '')}</span></button></div></div>`
  }

  function note(title: string, lines: string[] = []) {
    return `<div class="rounded-card bg-mint p-4"><p class="font-bold">${bdi(title)}</p>${lines.map((l) => `<p class="mt-1 text-small text-soft">${bdi(l)}</p>`).join('')}</div>`
  }

  async function renderQr(href: string) {
    if (!desktop()) {
      qrBox.classList.add('hidden')
      qrBox.classList.remove('flex')
      return
    }
    qrBox.classList.remove('hidden')
    qrBox.classList.add('flex')
    qrSlot.innerHTML = ''
    qrSlot.classList.add('skeleton')
    const { renderSVG } = await import('uqr')
    qrSlot.innerHTML = renderSVG(href, { border: 1, whiteColor: '#FFFFFF', blackColor: '#003E2B' })
    qrSlot.classList.remove('skeleton')
  }

  function open(detail: HandoffDetail, from: HTMLElement | null) {
    opener = from ?? (document.activeElement as HTMLElement | null)
    const target: HandoffTarget = { page: detail.target.page || page, placement: detail.target.placement || 'cta', detail: detail.target.detail, locale }
    const href = superQiLink(target)
    cta.href = href
    appstore.href = storeLink('appstore', target)
    playstore.href = storeLink('playstore', target)
    noApp.open = false
    isTrip = detail.summary?.kind === 'trip'
    const s = detail.summary
    slot.innerHTML = !s ? '' : s.kind === 'trip' ? ticket(s.trip) : s.kind === 'offer' ? offer(s.code, s.title) : note(s.title, s.lines)
    summary.hidden = !s
    dlg!.classList.remove('is-closing', 'is-torn')
    panel.style.transform = ''
    if (!dlg!.open) dlg!.showModal()
    void renderQr(href)
  }

  function close() {
    if (!dlg!.open || dlg!.classList.contains('is-closing')) return
    const done = () => {
      dlg!.classList.remove('is-closing')
      dlg!.close()
      opener?.focus?.({ preventScroll: true })
    }
    if (reduce()) return done()
    dlg!.classList.add('is-closing')
    window.setTimeout(done, 240)
  }

  // Openers
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
    if (!a || a.dataset.handoffDirect === 'true') return
    const marked = a.hasAttribute('data-handoff') || Boolean(a.dataset.handoffPage)
    if (!marked && !isAppLink(a.getAttribute('href') ?? '')) return
    e.preventDefault()
    const ds = a.dataset
    open(
      {
        target: { page: ds.handoffPage || page, placement: ds.handoffPlacement || 'content_link', detail: ds.handoffDetail || undefined },
        summary: ds.handoffCode
          ? { kind: 'offer', code: ds.handoffCode, title: ds.handoffTitle }
          : ds.handoffNote && ds.handoffTitle
            ? { kind: 'note', title: ds.handoffTitle, lines: [ds.handoffNote] }
            : undefined,
      },
      a,
    )
  })
  window.addEventListener('rahal:handoff', (e) => open((e as CustomEvent<HandoffDetail>).detail, document.activeElement as HTMLElement | null))

  // Closers
  dlg.addEventListener('cancel', (e) => {
    e.preventDefault()
    close()
  })
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) close()
    if ((e.target as Element).closest('[data-handoff-close]')) close()
    const copyBtn = (e.target as Element).closest('[data-copy-code]') as HTMLButtonElement | null
    if (copyBtn) {
      const code = copyBtn.dataset.copyCode!
      navigator.clipboard?.writeText(code).catch(() => {})
      copyBtn.querySelector('span')!.textContent = dlg.dataset.copied || '✓'
      copyBtn.classList.add('scale-105')
      window.setTimeout(() => copyBtn.classList.remove('scale-105'), 160)
      navigator.vibrate?.(12)
    }
  })

  // Ticket tear before leaving (trip summaries only; skipped with reduced motion).
  cta.addEventListener('click', (e) => {
    if (!isTrip || reduce() || e.metaKey || e.ctrlKey) return
    e.preventDefault()
    dlg.classList.add('is-torn')
    window.setTimeout(() => (window.location.href = cta.href), 320)
  })

  // Swipe down on the grabber/header to close.
  let startY = 0
  let dy = 0
  let t0 = 0
  grab.addEventListener('pointerdown', (e) => {
    if ((e.target as Element).closest('button')) return
    startY = e.clientY
    dy = 0
    t0 = performance.now()
    grab.setPointerCapture(e.pointerId)
  })
  grab.addEventListener('pointermove', (e) => {
    if (!grab.hasPointerCapture(e.pointerId)) return
    dy = Math.max(0, e.clientY - startY)
    panel.style.transform = `translateY(${dy}px)`
  })
  const release = (e: PointerEvent) => {
    if (!grab.hasPointerCapture(e.pointerId)) return
    grab.releasePointerCapture(e.pointerId)
    const velocity = dy / Math.max(1, performance.now() - t0)
    if (dy > 100 || velocity > 0.5) close()
    else panel.style.transform = ''
  }
  grab.addEventListener('pointerup', release)
  grab.addEventListener('pointercancel', release)

  document.documentElement.dataset.handoffReady = 'true'
}
