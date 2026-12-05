// Hand-off sheet, live on every A board (the kept component drawn in frames/a-parts.html §3).
// Opened by every hand-off button: [data-cta] (the planner button, a page's hero button, the closing band),
// [data-header-cta] (desktop header), the phone sticky bar's button, and [data-handoff] (any other).
// Phones get the bottom sheet, whose button opens SuperQi. Desktop (≥1024px) gets the dialog with the QR,
// because a computer can't open the mini app. Same behaviour as the site's HandoffSheet (src/lib/useDialog.ts):
// focus moves in, Tab is trapped, Esc and the scrim close it, the page doesn't scroll, focus returns to the button.
// - From a planner, the sheet carries what the visitor picked, honestly marked «بالتطبيق اختار نفس الرحلة» (Q3).
// - A hand-off with data-code="PAYDAY40" copies the code first and shows it; data-code-hint holds the page's own line.
// - A plain copy button (.copy[data-code], e.g. home's offer cards: a utility, not a hand-off) copies the code and the
//   sheet remembers it, so whichever hand-off the visitor uses next still shows the code and where to paste it.
// Board demo only, not site code.
{
  const LINK = 'https://link.qi.iq/app/3488020199034012/h5/' + encodeURIComponent('/index.html?utm_source=website_board')
  const TRIGGERS = '[data-cta], [data-header-cta], [data-sticky] .btn, [data-handoff]'
  const ic = (id, cls = 'i i-sm') => `<svg class="${cls}" aria-hidden="true"><use href="../icons/sprite.svg#${id}"/></svg>`

  const layer = document.createElement('div')
  layer.className = 'ho-layer'
  layer.hidden = true
  layer.innerHTML = `<div class="ho-scrim" data-ho-close></div>
<div class="sheet ho-box" role="dialog" aria-modal="true" aria-labelledby="ho-t" tabindex="-1">
  <div class="grab" aria-hidden="true"></div>
  <button type="button" class="x" data-ho-close aria-label="إغلاق">${ic('x', 'i')}</button>
  <div class="ho-main">
    <h2 id="ho-t">كمّل برحّال داخل <bdi>SuperQi</bdi></h2>
    <div class="trip-sum" data-ho-trip hidden>
      <span class="p-label">اللي جهّزته</span>
      <p class="meta" data-ho-trip-text></p>
      <div class="again"><span>بالتطبيق اختار نفس الرحلة</span><button type="button" class="copy" data-ho-copy>${ic('copy')}<span>انسخ التفاصيل</span></button></div>
    </div>
    <div class="trip-sum ho-code" data-ho-code hidden>
      <p class="code-line"><b dir="ltr" data-ho-code-text></b><span class="done">${ic('check')}<span>تم النسخ</span></span></p>
      <p class="meta" data-ho-code-hint></p>
    </div>
    <div class="next"><h3>شنو يصير بعدين</h3>
      <ol class="ho-phone"><li><span>يفتح <bdi>SuperQi</bdi></span></li><li>تدخل رحّال</li><li>تكمل الحجز</li></ol>
      <ol class="ho-desk"><li>امسح الرمز بكاميرا تلفونك</li><li><span>يفتح <bdi>SuperQi</bdi> وتدخل رحّال</span></li><li>تكمل الحجز</li></ol>
    </div>
    <div class="acts ho-phone"><a class="btn btn-forest btn-lg" href="${LINK}">افتح رحّال بالتطبيق${ic('arrow-left')}</a><a class="noapp" href="a-app.html">ما عندك <bdi>SuperQi</bdi>؟</a></div>
  </div>
  <div class="qr ho-desk"><img src="../assets/qr-superqi.svg" alt="رمز QR لفتح رحّال داخل SuperQi" width="184" height="184"><b>امسح الرمز بكاميرا تلفونك</b>ينفتح التطبيق أو المتجر مباشرة</div>
</div>`
  document.body.append(layer)

  const box = layer.querySelector('.ho-box')
  const $ = (s) => layer.querySelector(s)
  const clean = (el) => el.textContent.replace(/\s+/g, ' ').trim()
  let opener = null
  let saved = null // { code, hint } from the last copy button
  let hideTimer = 0

  // What the visitor picked in the planner: pressed picks (origin, trip type), then filled fields (not placeholders).
  const tripText = (btn) => {
    const planner = btn.closest('[data-planner]')
    if (!planner) return ''
    const scope = planner.querySelector('[data-panel]:not([hidden])') || planner
    const parts = []
    for (const g of planner.querySelectorAll('[data-pick]')) {
      if (g.closest('[data-panel]') && !scope.contains(g)) continue
      const on = g.querySelector('[aria-pressed="true"]')
      if (on) parts.push(clean(on))
    }
    for (const v of scope.querySelectorAll('.pfield .val:not(.ph)')) parts.push(clean(v))
    return parts.join(' · ')
  }

  const focusables = () => [...box.querySelectorAll('a[href], button:not([disabled])')].filter((el) => el.getClientRects().length)

  const open = (btn) => {
    opener = btn
    clearTimeout(hideTimer)
    const trip = tripText(btn)
    $('[data-ho-trip]').hidden = !trip
    $('[data-ho-trip-text]').textContent = trip
    const copyBtn = $('[data-ho-copy]')
    copyBtn.classList.remove('done')
    copyBtn.lastElementChild.textContent = 'انسخ التفاصيل'
    const own = btn.dataset.code || ''
    const code = own || saved?.code || ''
    const hintText = own ? btn.dataset.codeHint || '' : saved?.hint || ''
    $('[data-ho-code]').hidden = !code
    if (code) {
      $('[data-ho-code-text]').textContent = code
      const hint = $('[data-ho-code-hint]')
      hint.textContent = hintText
      hint.hidden = !hintText
      if (own) navigator.clipboard?.writeText(code).catch(() => {})
    }
    layer.hidden = false
    document.documentElement.classList.add('ho-lock')
    requestAnimationFrame(() => requestAnimationFrame(() => layer.classList.add('is-open')))
    box.focus()
  }

  const close = () => {
    if (layer.hidden) return
    layer.classList.remove('is-open')
    document.documentElement.classList.remove('ho-lock')
    const ms = parseFloat(getComputedStyle(box).transitionDuration) * 1000 || 0
    hideTimer = setTimeout(() => { layer.hidden = true }, ms)
    opener?.focus()
  }

  document.addEventListener('click', (e) => {
    const cb = e.target.closest('.copy[data-code]')
    if (cb && !layer.contains(cb)) {
      navigator.clipboard?.writeText(cb.dataset.code).catch(() => {})
      saved = { code: cb.dataset.code, hint: cb.dataset.codeHint || '' }
      cb.classList.add('done')
      const label = cb.querySelector('span')
      if (label) label.textContent = 'تم النسخ'
      return
    }
    const t = e.target.closest(TRIGGERS)
    if (t && !layer.contains(t)) { e.preventDefault(); open(t); return }
    if (e.target.closest('[data-ho-close]')) { close(); return }
    const cp = e.target.closest('[data-ho-copy]')
    if (cp) {
      navigator.clipboard?.writeText($('[data-ho-trip-text]').textContent).catch(() => {})
      cp.classList.add('done')
      cp.lastElementChild.textContent = 'تم النسخ'
    }
  })

  document.addEventListener('keydown', (e) => {
    if (layer.hidden || !layer.classList.contains('is-open')) return
    if (e.key === 'Escape') { e.preventDefault(); close(); return }
    if (e.key !== 'Tab') return
    const f = focusables()
    if (!f.length) return
    const first = f[0]
    const last = f[f.length - 1]
    if (e.shiftKey && (document.activeElement === first || document.activeElement === box)) { e.preventDefault(); last.focus() }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
  })
}
