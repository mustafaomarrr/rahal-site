/**
 * Welcome pop-up (components/astro/WelcomePopup.astro). Opens once someone has browsed a little and the scrolling
 * rests, never over another window or while they type. Only the time it was shown is kept, in this browser.
 */
import { WELCOME_KEY, contact, welcomeReady, welcomeRested, type ContactKind, type WelcomeRule } from '../lib/welcome'

type Words = Record<ContactKind, { label: string; hint: string; bad: string; other: string }> & { done: Record<'new' | 'back', string> }
const dlg = document.querySelector<HTMLDialogElement>('[data-welcome]')

if (dlg) {
  const rule = JSON.parse(dlg.dataset.welcome!) as WelcomeRule
  const words = JSON.parse(dlg.dataset.words!) as Words
  const $ = <T extends HTMLElement>(s: string) => dlg.querySelector<T>(s)!
  const field = $<HTMLInputElement>('[data-wp-field]')
  const error = $('[data-wp-error]')
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches
  let who: 'new' | 'back' = 'new'
  let kind: ContactKind = 'phone'

  // ── When it opens
  const forced = new URLSearchParams(location.search).has('welcome')
  const last = () => { try { return localStorage.getItem(WELCOME_KEY) } catch { return null } }
  const busy = () => Boolean(document.querySelector('dialog[open], :popover-open')) || Boolean(document.activeElement?.matches('input, select, textarea, [aria-expanded="true"]'))
  let start = 0
  let rest = 0

  function open() {
    stop()
    try { localStorage.setItem(WELCOME_KEY, String(Date.now())) } catch { /* private mode */ }
    if (!dlg!.open) dlg!.showModal()
  }
  const look = () => {
    if (start && !busy() && welcomeReady(rule, scrollY, innerHeight, (Date.now() - start) / 1000)) open()
  }
  let timer = 0
  const onScroll = () => {
    // The seconds count from their first scroll, not from when the page opened.
    if (!start) {
      start = Date.now()
      timer = window.setTimeout(() => { if (!rest) look() }, rule.seconds * 1000 + 50)
    }
    clearTimeout(rest)
    rest = window.setTimeout(() => { rest = 0; look() }, 450)
  }
  const watch = () => addEventListener('scroll', onScroll, { passive: true })
  function stop() { removeEventListener('scroll', onScroll); clearTimeout(rest); clearTimeout(timer) }
  const begin = () => {
    if (forced) open()
    else if (welcomeRested(last(), Date.now(), rule.againAfterDays)) watch()
  }
  // A page the browser drew ahead of time starts counting when it is really shown.
  if ((document as Document & { prerendering?: boolean }).prerendering) document.addEventListener('prerenderingchange', begin, { once: true })
  else begin()

  // ── Steps
  function show(step: 'question' | 'form' | 'done', title: string, focus: HTMLElement) {
    for (const s of dlg!.querySelectorAll<HTMLElement>('[data-wp-step]')) {
      s.hidden = s.dataset.wpStep !== step
      s.classList.toggle('is-in', !s.hidden)
    }
    dlg!.setAttribute('aria-labelledby', title)
    focus.focus({ preventScroll: true })
  }
  function say(msg: string) {
    error.textContent = msg
    field.classList.toggle('is-bad', Boolean(msg))
    field.setAttribute('aria-invalid', String(Boolean(msg)))
  }
  function use(k: ContactKind) {
    kind = k
    $('[data-wp-label]').textContent = words[k].label
    $('[data-wp-switch]').textContent = words[k].other
    field.type = k === 'phone' ? 'tel' : 'email'
    field.inputMode = k === 'phone' ? 'tel' : 'email'
    field.autocomplete = k === 'phone' ? 'tel' : 'email'
    field.placeholder = words[k].hint
    field.value = ''
    say('')
  }

  const outside = (e: MouseEvent) => {
    const r = dlg.getBoundingClientRect()
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
  }
  dlg.addEventListener('click', (e) => {
    const el = e.target as HTMLElement
    const answer = el.closest<HTMLElement>('[data-wp-answer]')
    if (answer) {
      who = answer.dataset.wpAnswer as typeof who
      for (const x of dlg.querySelectorAll<HTMLElement>('[data-wp-for]')) x.hidden = x.dataset.wpFor !== who
      const title = who === 'new' ? 'wp-offer' : 'wp-back'
      // On a laptop the cursor waits in the field; on a phone the keyboard stays down until they tap it.
      show('form', title, matchMedia('(hover: hover)').matches ? field : $(`#${title}`))
    } else if (el.closest('[data-wp-switch]')) {
      use(kind === 'phone' ? 'email' : 'phone')
      field.focus()
    } else if (el.closest('[data-wp-close]') || (el === dlg && outside(e))) close()
  })
  field.addEventListener('input', () => error.textContent && say(''))
  $<HTMLFormElement>('form').addEventListener('submit', (e) => {
    e.preventDefault()
    const to = contact(kind, field.value)
    if (!to) {
      say(words[kind].bad)
      return field.focus()
    }
    // Connect here: send `to` and `who` to Rahal's list, then set `preview` to false in src/data/welcome-popup.ts.
    const [before, after] = words.done[who].split('{to}')
    const shown = document.createElement('bdi')
    shown.dir = 'ltr'
    shown.className = `font-bold text-forest ${kind === 'phone' ? 'whitespace-nowrap' : ''}`
    shown.textContent = to
    $('[data-wp-said]').replaceChildren(before ?? '', shown, after ?? '')
    field.value = ''
    show('done', 'wp-done', $('#wp-done'))
  })

  // ── Closing: the cross, Esc or a tap outside
  function close() {
    if (!dlg!.open || dlg!.classList.contains('is-closing')) return
    const done = () => { dlg!.classList.remove('is-closing'); dlg!.close() }
    if (reduce()) return done()
    dlg!.classList.add('is-closing')
    setTimeout(done, 200)
  }
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); close() })

  // The phone's keyboard pushes the box up instead of covering it.
  const vv = window.visualViewport
  const lift = () => dlg.style.setProperty('--kb', `${Math.max(0, Math.round(innerHeight - vv!.height - vv!.offsetTop))}px`)
  vv?.addEventListener('resize', lift)
}
