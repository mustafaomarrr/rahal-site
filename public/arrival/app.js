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

const fmt = new Intl.DateTimeFormat('ar-IQ', { timeZone: 'Asia/Baghdad', weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })
const when = (ms) => fmt.format(ms)
const cname = (cc) => (state.data && state.data.countries[cc]) || cc
const flag = (cc) => (cc && cc.length === 2 ? String.fromCodePoint(...[...cc].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65)) : '')
const OUT = {
  sent: ['انرسلت للمرسل', 'sent'], hold: ['بالانتظار', 'hold'], drop: ['ما تنرسل', 'drop'], stop: ['توقفت', 'stop'],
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

async function load() {
  try {
    state.data = await api('state')
    $('#admin').hidden = true
    render()
  } catch (e) {
    if (e.message !== 'admin') $('#panel').replaceChildren(h('p', { class: 'empty' }, 'ما گدرنا نجيب البيانات. جرّب "حدّث".'))
  }
}

function renderMode() {
  const m = state.data.mode
  const pills = [
    m.sender === 'live' ? h('span', { class: 'pill warn' }, 'إرسال حقيقي شغّال') : h('span', { class: 'pill on' }, 'وضع التجربة: ما ينرسل شي لأحد'),
    m.paused && h('span', { class: 'pill warn' }, 'الإرسال موقوف'),
    h('span', { class: 'pill' }, m.store === 'redis' ? 'الحفظ: قاعدة بيانات' : 'الحفظ: مؤقت'),
  ]
  $('#mode').replaceChildren(...pills)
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
  const bits = [
    `الباقة: ${t.plan}`,
    t.destination ? `الوجهة: ${cname(t.destination)}` : 'الوجهة مو معروفة',
    t.hotels.length ? `فندق من رحّال ب${t.hotels[0].city_ar}` : null,
    t.opt_in ? 'موافق على الرسائل' : 'ما موافق على الرسائل',
  ].filter(Boolean)
  $('#f-traveller-info').textContent = bits.join(' · ')
}

function checksList(checks) {
  return h('ol', { class: 'checks' }, checks.map((c) =>
    h('li', { class: c.r }, h('span', { class: 'n' }, c.n), h('div', {}, h('b', {}, c.name), c.r !== 'earlier' ? h('small', {}, c.note) : h('small', {}, 'انفحص قبل الانتظار')))))
}

function notif(m, compact) {
  const st = STATUS[m.status] || [m.status, '']
  return h('article', { class: 'notif' },
    h('div', { class: 'app', 'aria-hidden': 'true' }, 'ر'),
    h('div', {},
      h('div', { class: 'meta' }, h('span', {}, 'رحّال · SuperQi'), h('span', {}, when(m.at))),
      h('strong', {}, m.title),
      h('p', {}, m.body),
      !compact && h('div', { class: 'foot' },
        h('span', { class: 'chip ' + st[1] }, st[0]),
        h('span', { class: 'chip' }, `${flag(m.country)} ${cname(m.country)}`),
        h('span', { class: 'chip' }, m.moment === 'next_country' ? 'بلد ثاني' : 'وصول'),
        h('span', { class: 'chip' }, m.page === 'hotels' ? 'تفتح: الفنادق' : 'تفتح: الترحيب'))))
}

function verdict(o) {
  if (!o) return null
  const x = OUT[o.r] || [o.r, '']
  return h('div', { class: 'verdict' }, h('span', { class: 'chip ' + x[1] }, x[0]), h('span', {}, o.note))
}

function renderResult(r) {
  const box = $('#result')
  box.hidden = false
  if (!r.trace) {
    box.replaceChildren(h('div', { class: 'verdict' }, h('span', { class: 'chip bad' }, `رفض ${r.status}`), h('span', {}, r.reason === 'bad_signature' ? 'التوقيع غلط: نرفض الطلب قبل ما يوصل للفحوصات.' : 'الإشارة انرفضت قبل الفحوصات.')))
    return
  }
  const t = r.trace
  box.replaceChildren(
    verdict(t.outcome),
    t.message && notif(t.message),
    checksList(t.checks),
    h('div', { class: 'row' },
      h('button', { class: 'btn ghost small', type: 'button', onclick: () => send({ repeatOf: r.webhookId }) }, 'أعد نفس الإشارة (كأن المزوّد عاد المحاولة)'),
      t.outcome && t.outcome.r === 'hold' && h('button', { class: 'btn ghost small', type: 'button', onclick: skipAhead }, 'قدّم الوقت وخلّص الانتظار')))
}

const PANELS = {
  messages() {
    const ms = state.data.messages
    if (!ms.length) return [h('p', { class: 'empty' }, 'ما في رسائل بعد. جرّب إشارة من فوق.')]
    return ms.map((m) => notif(m))
  },
  log() {
    const l = state.data.log
    if (!l.length) return [h('p', { class: 'empty' }, 'ما وصلت إشارات بعد.')]
    return l.map((e) => {
      const o = e.outcome || {}
      const x = OUT[o.r] || ['', '']
      const title = e.kind === 'adapter' ? `إشارة انرفضت (${e.status})` :
        e.kind === 'release' ? `خلص الانتظار · ${flag(e.evt.country)} ${cname(e.evt.country)}` :
        `${flag(e.evt.country)} ${cname(e.evt.country)} · ${e.evt.iccid.slice(-4)}`
      return h('div', { class: 'item' },
        h('header', {}, h('span', { class: 't' }, title), h('span', { class: 'chip ' + (e.kind === 'adapter' ? 'bad' : x[1]) }, e.kind === 'adapter' ? 'مرفوضة' : x[0])),
        h('span', { class: 'when' }, when(e.at)),
        h('p', { class: 'muted' }, o.note || ''),
        e.checks && e.checks.length ? h('details', {}, h('summary', {}, 'الفحوصات التسعة'), checksList(e.checks)) : null,
        e.raw ? h('details', {}, h('summary', {}, 'اللي وصل من المزوّد'), h('pre', {}, e.raw)) : null)
    })
  },
  holds() {
    const hs = state.data.holds
    const head = h('p', { class: 'muted' }, 'الترانزيت ينتظر ٣ ساعات، والليل ينتظر لـ ٨ الصبح بالوجهة.')
    if (!hs.length) return [head, h('p', { class: 'empty' }, 'ماكو شي بالانتظار.')]
    return [head, ...hs.map((x) => h('div', { class: 'item' },
      h('header', {}, h('span', { class: 't' }, `${flag(x.country)} ${cname(x.country)} · ${x.iccid.slice(-4)}`), h('span', { class: 'chip hold' }, x.kind === 'night' ? 'ليل' : 'ترانزيت؟')),
      h('span', { class: 'when' }, `يكمل: ${when(x.dueAt)}`))),
    h('button', { class: 'btn ghost', type: 'button', onclick: skipAhead }, 'قدّم الوقت وخلّص كل الانتظار')]
  },
  people() {
    return state.data.travellers.map((t) => h('div', { class: 'item' },
      h('header', {}, h('span', { class: 't' }, t.label), h('span', { class: 'chip' }, statusLabel(t.status))),
      h('span', { class: 'muted' }, `الباقة: ${t.plan} · ${t.plan_countries.map((c) => flag(c)).join(' ')}`),
      h('label', { class: 'switch' }, h('span', {}, 'يستلم رسائل الرحلة'),
        h('input', { type: 'checkbox', role: 'switch', checked: t.opt_in, onchange: (e) => optIn(t.user_id, e.target.checked) }))))
  },
}
const statusLabel = (s) => ({ planned: 'قبل السفر', abroad: 'برّه', home: 'رجع' })[s] || s

function renderPanel() {
  for (const b of document.querySelectorAll('.tabs button')) {
    b.setAttribute('aria-selected', String(b.dataset.tab === state.tab))
    const n = { messages: state.data.messages.length, log: state.data.log.length, holds: state.data.holds.length, people: state.data.travellers.length }[b.dataset.tab]
    const base = b.dataset.label || (b.dataset.label = b.textContent)
    b.replaceChildren(base, h('span', { class: 'count' }, n))
  }
  $('#panel').replaceChildren(...PANELS[state.tab]())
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
  $('#missing').replaceChildren(...items.map(([ok, t]) => h('li', { class: ok ? 'ok' : '' }, t)))
}

function render() {
  renderMode()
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
  btn.disabled = true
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
  } finally { btn.disabled = false }
}

async function skipAhead() {
  await api('tick', { all: true })
  await load()
  state.tab = 'messages'
  renderPanel()
}

async function optIn(uid, on) {
  await api('opt-out', { user_id: uid, opt_in: on })
  await load()
}

$('#try').addEventListener('submit', (e) => { e.preventDefault(); send() })
$('#f-traveller').addEventListener('change', renderCountries)
for (const r of document.querySelectorAll('input[name="when"]')) r.addEventListener('change', () => {
  const custom = document.querySelector('input[name="when"]:checked').value === 'custom'
  $('#f-at-wrap').hidden = !custom
  if (custom && !$('#f-at').value) $('#f-at').value = new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 16)
})
for (const b of document.querySelectorAll('.tabs button')) b.addEventListener('click', () => { state.tab = b.dataset.tab; renderPanel() })
$('#refresh').addEventListener('click', load)
$('#reset').addEventListener('click', async () => {
  if (!confirm('نمسح كل الإشارات والرسائل التجريبية ونرجع المسافرين من جديد؟')) return
  await api('reset', {})
  $('#result').hidden = true
  await load()
})
$('#admin').addEventListener('submit', (e) => { e.preventDefault(); localStorage.setItem('arrival-admin', $('#admin-token').value); load() })

load()
