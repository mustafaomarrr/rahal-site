// Rahal arrival dashboard. Plain JS, no build step. Everything is drawn with textContent (no innerHTML),
// because event payloads can come from outside.
const API = '/api/arrival/'
const $ = (s) => document.querySelector(s)
const state = { data: null, tab: 'messages', last: null }

function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag)
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue
    if (k === 'class') el.className = v
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v)
    else el.setAttribute(k, v === true ? '' : v)
  }
  for (const k of kids.flat()) if (k != null && k !== false) el.append(k.nodeType ? k : document.createTextNode(String(k)))
  return el
}

// Small flat line icons (stroke only). Checkmarks, clocks and chevron-down are not mirrored in RTL.
const SVG = 'http://www.w3.org/2000/svg'
const ICONS = {
  check: ['M5 12.5l4.5 4.5L19 7.5'],
  x: ['M7 7l10 10', 'M17 7L7 17'],
  clock: ['M12 7v5l3 2', 'circle:12:12:8.5'],
  chevron: ['M6 9l6 6 6-6'],
  inbox: ['M4 13l2.5-7h11L20 13', 'M4 13v5h16v-5h-5l-1 2h-4l-1-2H4'],
  signal: ['M3 12h4l2-6 4 12 2-6h6'],
  people: ['circle:9:8:3.5', 'M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5', 'M15.5 4.8a3.5 3.5 0 010 6.4', 'M17.5 13.8c2 .7 3.5 2.6 3.5 5.2'],
  alert: ['M12 8v5', 'M12 16.5v.5', 'circle:12:12:8.5'],
}
function icon(name, cls = 'icon') {
  const s = document.createElementNS(SVG, 'svg')
  s.setAttribute('viewBox', '0 0 24 24')
  s.setAttribute('class', cls)
  s.setAttribute('aria-hidden', 'true')
  s.setAttribute('focusable', 'false')
  for (const d of ICONS[name] || []) {
    let p
    if (d.startsWith('circle:')) {
      const [, cx, cy, r] = d.split(':')
      p = document.createElementNS(SVG, 'circle')
      p.setAttribute('cx', cx); p.setAttribute('cy', cy); p.setAttribute('r', r)
    } else {
      p = document.createElementNS(SVG, 'path')
      p.setAttribute('d', d)
    }
    p.setAttribute('fill', 'none')
    p.setAttribute('stroke', 'currentColor')
    p.setAttribute('stroke-width', '2')
    p.setAttribute('stroke-linecap', 'round')
    p.setAttribute('stroke-linejoin', 'round')
    s.append(p)
  }
  return s
}

const fmt = new Intl.DateTimeFormat('ar-IQ', { timeZone: 'Asia/Baghdad', weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })
const nf = new Intl.NumberFormat('ar-IQ')
const when = (ms) => fmt.format(ms)
const num = (n) => nf.format(n)
const cname = (cc) => (state.data && state.data.countries[cc]) || cc
const flag = (cc) => (cc && cc.length === 2 ? String.fromCodePoint(...[...cc].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65)) : '')
const tail = (iccid) => h('bdi', { class: 'ltr num' }, '…' + String(iccid || '').slice(-4))
// Outcome of a whole run: [label, class, icon]
const OUT = {
  sent: ['انرسلت للمرسل', 'sent', 'check'], hold: ['بالانتظار', 'hold', 'clock'], drop: ['ما تنرسل', 'drop', 'x'], stop: ['توقفت', 'stop', 'x'],
}
// One check row: short label next to each of the nine checks
const RTAG = {
  pass: 'عدّى', sent: 'انسلّمت', hold: 'ينتظر', drop: 'ما تنرسل', stop: 'وقف', earlier: 'قبل',
}
const STATUS = {
  recorded: ['انحفظت (تجربة، ما انرسلت)', ''], sent: ['انرسلت', 'sent'], failed: ['فشلت', 'bad'], skipped: ['ما بقائمة التجربة', ''], queued: ['بالطابور', ''],
}

function token() { return localStorage.getItem('arrival-admin') || '' }
async function api(path, body) {
  const headers = { 'content-type': 'application/json' }
  if (token()) headers['x-admin-token'] = token()
  const res = await fetch(API + path, body === undefined ? { headers, cache: 'no-store' } : { method: 'POST', headers, body: JSON.stringify(body) })
  if (res.status === 401 && !path.startsWith('webhooks')) { $('#admin').hidden = false; throw new Error('admin') }
  return res.json()
}

function busy(btn, on) {
  if (!btn) return
  btn.disabled = on
  btn.setAttribute('aria-busy', String(on))
}

function emptyState(iconName, title, hint, action) {
  return h('div', { class: 'empty' },
    h('span', { class: 'e-icon' }, icon(iconName)),
    h('strong', {}, title),
    hint && h('p', {}, hint),
    action || null)
}

async function load(btn) {
  busy(btn, true)
  $('#panel').setAttribute('aria-busy', 'true')
  try {
    state.data = await api('state')
    $('#admin').hidden = true
    render()
  } catch (e) {
    if (e.message !== 'admin') {
      const retry = h('button', { class: 'btn ghost small', type: 'button', onclick: (ev) => load(ev.currentTarget) }, h('span', { class: 'spin', 'aria-hidden': 'true' }), 'جرّب مرة ثانية')
      const err = emptyState('alert', 'ما گدرنا نجيب البيانات', 'تأكد من الاتصال وجرّب "حدّث".', retry)
      err.classList.add('error')
      $('#panel').replaceChildren(err)
    }
  } finally {
    $('#panel').setAttribute('aria-busy', 'false')
    busy(btn, false)
  }
}

function renderMode() {
  const m = state.data.mode
  const pills = [
    m.sender === 'live' ? h('span', { class: 'pill warn' }, 'إرسال حقيقي شغّال') : h('span', { class: 'pill on' }, 'وضع التجربة: ما ينرسل شي لأحد'),
    m.paused && h('span', { class: 'pill warn' }, 'الإرسال موقوف'),
    h('span', { class: 'pill' }, m.store === 'redis' ? 'الحفظ: قاعدة بيانات' : 'الحفظ: مؤقت'),
  ]
  $('#mode').replaceChildren(...pills.filter(Boolean))
}

function renderStats() {
  const c = state.data.counts || {}
  for (const dd of document.querySelectorAll('#stats [data-stat]')) {
    const v = c[dd.dataset.stat]
    dd.textContent = typeof v === 'number' ? num(v) : '–'
  }
}

function renderForm() {
  const sel = $('#f-traveller')
  const keep = sel.value
  sel.replaceChildren(...state.data.travellers.map((t) => h('option', { value: t.iccid }, t.label)))
  if (keep && state.data.travellers.some((t) => t.iccid === keep)) sel.value = keep
  renderCountries()
}

function renderCountries() {
  const t = state.data.travellers.find((x) => x.iccid === $('#f-traveller').value)
  if (!t) return
  const sel = $('#f-country')
  const keep = sel.value
  const list = [...new Set([...t.plan_countries, 'QA', 'IQ'])]
  sel.replaceChildren(...list.map((c) => h('option', { value: c }, `${flag(c)} ${cname(c)}${t.plan_countries.includes(c) ? '' : c === 'IQ' ? ' (رجوع)' : ' (خارج الباقة)'}`)))
  if (list.includes(keep)) sel.value = keep
  const tags = [
    h('span', { class: 'tag' }, `الباقة: ${t.plan}`),
    h('span', { class: 'tag' + (t.destination ? '' : ' off') }, t.destination ? `الوجهة: ${flag(t.destination)} ${cname(t.destination)}` : 'الوجهة مو معروفة'),
    t.hotels.length ? h('span', { class: 'tag' }, `فندق من رحّال ب${t.hotels[0].city_ar}`) : null,
    h('span', { class: 'tag' + (t.opt_in ? '' : ' off') }, t.opt_in ? 'موافق على الرسائل' : 'ما موافق على الرسائل'),
  ]
  $('#f-traveller-info').replaceChildren(...tags.filter(Boolean))
}

function checksList(checks) {
  return h('ol', { class: 'checks' }, checks.map((c) =>
    h('li', { class: c.r },
      h('span', { class: 'n' }, num(c.n)),
      h('div', { class: 'txt' },
        h('b', {}, c.name),
        c.r !== 'earlier' ? h('small', {}, c.note) : h('small', {}, 'انفحص قبل الانتظار')),
      h('span', { class: 'rtag ' + c.r }, RTAG[c.r] || c.r))))
}

// What happened to the nine checks: a 9-segment bar, the rows, and which ones were never reached.
function checksBlock(checks) {
  const last = checks.length ? checks[checks.length - 1] : null
  const byN = Object.fromEntries(checks.map((c) => [c.n, c.r]))
  const reached = last ? last.n : 0
  const bar = h('div', { class: 'meter-bar', role: 'img', 'aria-label': `وصل للفحص ${num(reached)} من ${num(9)}` },
    Array.from({ length: 9 }, (_, i) => h('span', { class: byN[i + 1] || '' })))
  const rest = reached && reached < 9 ? h('p', { class: 'checks-rest' }, reached === 8 ? `ما وصلنا للفحص ${num(9)}.` : `ما وصلنا للفحوصات من ${num(reached + 1)} إلى ${num(9)}.`) : null
  return h('div', { class: 'meter' },
    h('div', { class: 'meter-label' }, h('span', {}, 'الفحوصات التسعة'), h('span', {}, `${num(reached)} من ${num(9)}`)),
    bar,
    checksList(checks),
    rest)
}

function notif(m, compact) {
  const st = STATUS[m.status] || [m.status, '']
  return h('article', { class: 'notif' },
    h('div', { class: 'app', 'aria-hidden': 'true' }, 'ر'),
    h('div', { class: 'body' },
      h('div', { class: 'meta' }, h('span', {}, 'رحّال · ', h('bdi', {}, 'SuperQi')), h('span', { class: 'num' }, when(m.at))),
      h('strong', {}, m.title),
      h('p', {}, m.body),
      !compact && h('div', { class: 'foot' },
        h('span', { class: 'chip ' + st[1] }, st[0]),
        h('span', { class: 'chip' }, `${flag(m.country)} ${cname(m.country)}`),
        h('span', { class: 'chip' }, m.moment === 'next_country' ? 'بلد ثاني' : 'وصول'),
        h('span', { class: 'chip' }, m.page === 'hotels' ? 'تفتح: الفنادق' : 'تفتح: الترحيب'))))
}

function verdictBox(label, cls, iconName, note) {
  return h('div', { class: 'verdict ' + cls },
    h('span', { class: 'v-icon' }, icon(iconName)),
    h('div', {}, h('strong', {}, label), note ? h('p', {}, note) : null))
}

function verdict(o) {
  if (!o) return null
  const x = OUT[o.r] || [o.r, '', 'alert']
  return verdictBox(x[0], x[1], x[2], o.note)
}

function renderResult(r) {
  const box = $('#result')
  box.hidden = false
  const head = h('p', { class: 'result-h' }, 'نتيجة الإشارة')
  if (r.error) {
    box.replaceChildren(head, verdictBox('ما وصل الطلب', 'bad', 'alert', 'صار خطأ بالاتصال. جرّب مرة ثانية.'))
    return
  }
  if (!r.trace) {
    box.replaceChildren(head, verdictBox(`رفض ${num(r.status)}`, 'bad', 'x', r.reason === 'bad_signature' ? 'التوقيع غلط: نرفض الطلب قبل ما يوصل للفحوصات.' : 'الإشارة انرفضت قبل الفحوصات.'))
    return
  }
  const t = r.trace
  box.replaceChildren(...[
    head,
    verdict(t.outcome),
    t.message && notif(t.message),
    checksBlock(t.checks),
    h('div', { class: 'row' },
      h('button', { class: 'btn ghost small', type: 'button', onclick: () => send({ repeatOf: r.webhookId }) }, 'أعد نفس الإشارة (كأن المزوّد عاد المحاولة)'),
      t.outcome && t.outcome.r === 'hold' && h('button', { class: 'btn ghost small', type: 'button', onclick: (e) => skipAhead(e.currentTarget) }, h('span', { class: 'spin', 'aria-hidden': 'true' }), 'قدّم الوقت وخلّص الانتظار')),
  ].filter(Boolean))
}

const PANELS = {
  messages() {
    const ms = state.data.messages
    if (!ms.length) return [emptyState('inbox', 'ما في رسائل بعد', 'أرسل إشارة تجريبية وراح تطلع الرسالة هنا.')]
    return ms.map((m) => notif(m))
  },
  log() {
    const l = state.data.log
    if (!l.length) return [emptyState('signal', 'ما وصلت إشارات بعد', 'كل إشارة توصل من المزوّد تنحفظ هنا ويا فحوصاتها.')]
    return l.map((e) => {
      const o = e.outcome || {}
      const x = OUT[o.r] || ['', '']
      const title = e.kind === 'adapter' ? [`إشارة انرفضت (${num(e.status)})`] :
        e.kind === 'release' ? [`خلص الانتظار · ${flag(e.evt.country)} ${cname(e.evt.country)}`] :
        [`${flag(e.evt.country)} ${cname(e.evt.country)} · `, tail(e.evt.iccid)]
      return h('article', { class: 'item' },
        h('header', {}, h('span', { class: 't' }, ...title), x[0] || e.kind === 'adapter' ? h('span', { class: 'chip ' + (e.kind === 'adapter' ? 'bad' : x[1]) }, e.kind === 'adapter' ? 'مرفوضة' : x[0]) : null),
        h('span', { class: 'when' }, icon('clock', 'icon sm'), when(e.at)),
        h('p', { class: 'muted' }, o.note || ''),
        e.checks && e.checks.length ? h('details', {}, h('summary', {}, h('span', {}, `الفحوصات التسعة (${num(e.checks[e.checks.length - 1].n)} من ${num(9)})`), icon('chevron')), checksBlock(e.checks)) : null,
        e.raw ? h('details', {}, h('summary', {}, h('span', {}, 'اللي وصل من المزوّد'), icon('chevron')), h('pre', {}, e.raw)) : null)
    })
  },
  holds() {
    const hs = state.data.holds
    const head = h('p', { class: 'panel-note' }, icon('clock'), h('span', {}, 'الترانزيت ينتظر ٣ ساعات، والليل ينتظر لـ ٨ الصبح بالوجهة.'))
    if (!hs.length) return [head, emptyState('clock', 'ماكو شي بالانتظار', null)]
    return [head, ...hs.map((x) => h('article', { class: 'item' },
      h('header', {}, h('span', { class: 't' }, `${flag(x.country)} ${cname(x.country)} · `, tail(x.iccid)), h('span', { class: 'chip hold' }, x.kind === 'night' ? 'ليل' : 'ترانزيت؟')),
      h('span', { class: 'when' }, icon('clock', 'icon sm'), `يكمل: ${when(x.dueAt)}`))),
    h('button', { class: 'btn ghost', type: 'button', onclick: (e) => skipAhead(e.currentTarget) }, h('span', { class: 'spin', 'aria-hidden': 'true' }), 'قدّم الوقت وخلّص كل الانتظار')]
  },
  people() {
    const ts = state.data.travellers
    if (!ts.length) return [emptyState('people', 'ما في مسافرين', 'صفّر التجربة حتى يرجعون المسافرين التجريبيين.')]
    return ts.map((t) => h('article', { class: 'item' },
      h('header', {}, h('span', { class: 't' }, t.label), h('span', { class: 'chip' + (t.status === 'abroad' ? ' sent' : '') }, statusLabel(t.status))),
      h('div', { class: 'sub-line' }, h('span', {}, `الباقة: ${t.plan}`), h('span', { 'aria-hidden': 'true' }, t.plan_countries.map((c) => flag(c)).join(' '))),
      h('label', { class: 'switch' }, h('span', {}, 'يستلم رسائل الرحلة'),
        h('input', { type: 'checkbox', role: 'switch', checked: t.opt_in, onchange: (e) => optIn(t.user_id, e.target.checked, e.target) }))))
  },
}
const statusLabel = (s) => ({ planned: 'قبل السفر', abroad: 'برّه', home: 'رجع' })[s] || s

function renderPanel(animate) {
  const counts = { messages: state.data.messages.length, log: state.data.log.length, holds: state.data.holds.length, people: state.data.travellers.length }
  for (const b of document.querySelectorAll('.tabs button')) {
    const on = b.dataset.tab === state.tab
    b.setAttribute('aria-selected', String(on))
    b.tabIndex = on ? 0 : -1
    const base = b.dataset.label || (b.dataset.label = b.textContent.trim())
    b.replaceChildren(base, h('span', { class: 'count' }, num(counts[b.dataset.tab])))
  }
  const panel = $('#panel')
  panel.setAttribute('aria-labelledby', 'tab-' + state.tab)
  panel.classList.remove('enter')
  if (animate) { void panel.offsetWidth; panel.classList.add('enter') }
  panel.replaceChildren(...PANELS[state.tab]().filter(Boolean))
}

function renderMissing() {
  const m = state.data.mode
  const items = [
    [!m.usingSandboxSecret.esimgo, 'مفتاح توقيع إشارات شركة الـ eSIM (ARRIVAL_SECRET_ESIMGO)'],
    [m.store === 'redis', 'قاعدة بيانات دائمة (Upstash Redis من Vercel). هسه الحفظ مؤقت ويتصفّر.'],
    [!m.missing.length, 'إذن الرسائل من سوبر كي ورابطها (SUPERQI_INBOX_URL و SUPERQI_CLIENT_ID)'],
    [false, 'ربط مشتريات رحّال: سيرفر رحّال يبلّغنا بكل شريحة تنباع (POST /api/arrival/purchases)'],
    [m.sender === 'live', 'تشغيل الإرسال الحقيقي (ARRIVAL_SEND_LIVE=true) بعد التجربة على حسابات الفريق'],
  ]
  const done = items.filter(([ok]) => ok).length
  $('#missing').replaceChildren(...items.map(([ok, t]) => h('li', { class: ok ? 'ok' : '' },
    h('span', { class: 'li-icon' }, ok ? icon('check', 'icon sm') : null),
    h('span', {}, h('span', { class: 'sr-only' }, ok ? 'جاهز: ' : 'ناقص: '), t))))
  $('#missing-count').textContent = `${num(done)} من ${num(items.length)} جاهزة`
}

function render() {
  renderMode()
  renderStats()
  renderForm()
  renderPanel()
  renderMissing()
}

function toUtc(local) {
  // datetime-local in Baghdad time (UTC+3, no daylight saving)
  return new Date(Date.parse(local + ':00+03:00')).toISOString()
}

async function send(extra = {}) {
  const btn = $('#f-send')
  busy(btn, true)
  try {
    const custom = document.querySelector('input[name="when"]:checked').value === 'custom' && $('#f-at').value
    const body = {
      iccid: $('#f-traveller').value, country: $('#f-country').value,
      provider: document.querySelector('input[name="provider"]:checked').value,
      forged: $('#f-forged').checked, ...(custom ? { at: toUtc($('#f-at').value) } : {}), ...extra,
    }
    const r = await api('test', body)
    if (r.ok === false) { renderResult({ status: 400, reason: r.reason }); return }
    state.last = r
    renderResult(r)
    await load()
  } catch (e) {
    if (e.message !== 'admin') renderResult({ error: true })
  } finally { busy(btn, false) }
}

async function skipAhead(btn) {
  busy(btn, true)
  try {
    await api('tick', { all: true })
    await load()
    state.tab = 'messages'
    renderPanel(true)
  } finally { if (btn && btn.isConnected) busy(btn, false) }
}

async function optIn(uid, on, input) {
  if (input) input.disabled = true
  try {
    await api('opt-out', { user_id: uid, opt_in: on })
  } finally {
    await load()
  }
}

function selectTab(tab, focus) {
  if (!state.data) return
  state.tab = tab
  renderPanel(true)
  if (focus) $(`#tab-${tab}`).focus()
}

$('#try').addEventListener('submit', (e) => { e.preventDefault(); send() })
$('#f-traveller').addEventListener('change', renderCountries)
for (const r of document.querySelectorAll('input[name="when"]')) r.addEventListener('change', () => {
  const custom = document.querySelector('input[name="when"]:checked').value === 'custom'
  $('#f-at-wrap').hidden = !custom
  if (custom && !$('#f-at').value) $('#f-at').value = new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 16)
})
const tabs = [...document.querySelectorAll('.tabs button')]
for (const b of tabs) b.addEventListener('click', () => selectTab(b.dataset.tab))
// Arrow keys move between tabs. In RTL the next tab is to the left.
$('.tabs').addEventListener('keydown', (e) => {
  const i = tabs.findIndex((b) => b.dataset.tab === state.tab)
  const rtl = document.dir !== 'ltr'
  const step = { ArrowLeft: rtl ? 1 : -1, ArrowRight: rtl ? -1 : 1 }[e.key]
  let j = null
  if (step) j = (i + step + tabs.length) % tabs.length
  else if (e.key === 'Home') j = 0
  else if (e.key === 'End') j = tabs.length - 1
  if (j === null) return
  e.preventDefault()
  selectTab(tabs[j].dataset.tab, true)
})
$('#refresh').addEventListener('click', (e) => load(e.currentTarget))
$('#reset').addEventListener('click', async (e) => {
  if (!confirm('نمسح كل الإشارات والرسائل التجريبية ونرجع المسافرين من جديد؟')) return
  const btn = e.currentTarget
  busy(btn, true)
  try {
    await api('reset', {})
    $('#result').hidden = true
    await load()
  } finally { busy(btn, false) }
})
$('#admin').addEventListener('submit', (e) => { e.preventDefault(); localStorage.setItem('arrival-admin', $('#admin-token').value); load() })

load()
