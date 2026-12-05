/**
 * Route map (V2 §5.4): map/list toggle, arcs draw when in view (CSS), and a guide bottom sheet.
 * Pins are real links to the guide (work without JS); with JS a tap opens the sheet built from a
 * pre-rendered <template id="guide-tpl-<slug>">. "Plan a trip" prefills the Trip Planner.
 */
const dlg = document.getElementById('guide-sheet') as HTMLDialogElement | null
const body = dlg?.querySelector<HTMLElement>('[data-slot]')
let opener: HTMLElement | null = null
const close = () => {
  if (!dlg?.open) return
  dlg.classList.add('is-closing')
  window.setTimeout(() => {
    dlg.classList.remove('is-closing')
    dlg.close()
    opener?.focus({ preventScroll: true })
  }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 240)
}
document.addEventListener('click', (e) => {
  const el = e.target as Element
  const pin = el.closest?.('[data-guide-pin]') as HTMLAnchorElement | null
  if (pin && dlg && body && !(e as MouseEvent).metaKey && !(e as MouseEvent).ctrlKey) {
    const tpl = document.getElementById(`guide-tpl-${pin.dataset.guidePin}`) as HTMLTemplateElement | null
    if (!tpl) return
    e.preventDefault()
    opener = pin
    body.replaceChildren(tpl.content.cloneNode(true))
    dlg.showModal()
    return
  }
  if (dlg && (el === dlg || el.closest?.('[data-guide-close]'))) close()
  const plan = el.closest?.('[data-plan-place]') as HTMLElement | null
  if (plan) {
    close()
    window.dispatchEvent(new CustomEvent('rahal:plan', { detail: { service: 'flights', place: plan.dataset.planPlace, origin: 'BGW' } }))
  }
  const view = el.closest?.('[data-map-view]') as HTMLButtonElement | null
  if (view) {
    const root = view.closest('[data-routemap]') as HTMLElement
    root.querySelectorAll<HTMLButtonElement>('[data-map-view]').forEach((b) => b.setAttribute('aria-pressed', String(b === view)))
    root.dataset.view = view.dataset.mapView
  }
})
dlg?.addEventListener('cancel', (e) => {
  e.preventDefault()
  close()
})

export {}
