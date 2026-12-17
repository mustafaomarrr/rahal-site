/*
 * Rahal arrival engine.
 *
 * One Rahal event in (from a provider adapter), nine checks, and at most one
 * message out. The engine never sends anything itself: check 9 builds the
 * SuperQi request and the service hands it to the sender (sandbox by default).
 *
 * All state is a plain JSON object, so any store can save it between calls.
 * No dependencies. Node 18+ and browsers.
 */

export const HOME = 'IQ'

export const CONFIG = {
  transitHoldMin: 180, // destination unknown: wait 3h before calling it an arrival
  quietStart: 23, // no messages 23:00-08:00 at the destination
  quietEnd: 8,
  lateHours: 12, // later than this after the event: "your data is on", no welcome
  maxPerDay: 2, // per traveller, per local day at the destination
  repeatWindowH: 24, // eSIM Go repeats CountryChange every 24h in the same country
  keepEventsDays: 14, // how long webhook ids are kept for dedupe
  keepLog: 300, // how many decisions the dashboard keeps
}

// code: [time zone, Arabic name, Arabic name with "in", MCC]
export const COUNTRIES = {
  IQ: ['Asia/Baghdad', 'العراق', 'بالعراق', '418'],
  TR: ['Europe/Istanbul', 'تركيا', 'بتركيا', '286'],
  AE: ['Asia/Dubai', 'الإمارات', 'بالإمارات', '424'],
  QA: ['Asia/Qatar', 'قطر', 'بقطر', '427'],
  JO: ['Asia/Amman', 'الأردن', 'بالأردن', '416'],
  SA: ['Asia/Riyadh', 'السعودية', 'بالسعودية', '420'],
  EG: ['Africa/Cairo', 'مصر', 'بمصر', '602'],
  LB: ['Asia/Beirut', 'لبنان', 'بلبنان', '415'],
  GE: ['Asia/Tbilisi', 'جورجيا', 'بجورجيا', '282'],
  AZ: ['Asia/Baku', 'أذربيجان', 'بأذربيجان', '400'],
  IR: ['Asia/Tehran', 'إيران', 'بإيران', '432'],
  MY: ['Asia/Kuala_Lumpur', 'ماليزيا', 'بماليزيا', '502'],
  TH: ['Asia/Bangkok', 'تايلند', 'بتايلند', '520'],
  DE: ['Europe/Berlin', 'ألمانيا', 'بألمانيا', '262'],
  FR: ['Europe/Paris', 'فرنسا', 'بفرنسا', '208'],
  AT: ['Europe/Vienna', 'النمسا', 'بالنمسا', '232'],
  IT: ['Europe/Rome', 'إيطاليا', 'بإيطاليا', '222'],
  GB: ['Europe/London', 'بريطانيا', 'ببريطانيا', '234'],
}
export const MCC = Object.fromEntries(Object.entries(COUNTRIES).map(([cc, c]) => [c[3], cc]))

const tz = (cc) => (COUNTRIES[cc] || COUNTRIES.IQ)[0]
export const nameAr = (cc) => (COUNTRIES[cc] || [0, cc])[1]
const inAr = (cc) => (COUNTRIES[cc] || [0, 0, 'ب' + cc])[2]
export const flag = (cc) =>
  String.fromCodePoint(...[...cc.toUpperCase()].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65))
const H = 3600e3
const MIN = 60e3

// Local clock at the destination
export function local(ms, cc) {
  const p = {}
  for (const x of new Intl.DateTimeFormat('en-CA', {
    timeZone: tz(cc), year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(ms)) p[x.type] = x.value
  return { day: `${p.year}-${p.month}-${p.day}`, hour: +p.hour, min: +p.minute }
}
const isQuiet = (h) => h >= CONFIG.quietStart || h < CONFIG.quietEnd
function nextMorning(ms, cc) {
  const { hour, min } = local(ms, cc)
  return ms + (((CONFIG.quietEnd - hour + 24) % 24) * 60 - min) * MIN
}
export function fmtTime(ms, cc) {
  return new Intl.DateTimeFormat('ar-IQ', { timeZone: tz(cc), weekday: 'short', hour: 'numeric', minute: '2-digit' }).format(ms)
}
function fmtDate(iso) {
  return new Intl.DateTimeFormat('ar-IQ', { timeZone: 'UTC', day: 'numeric', month: 'long' }).format(Date.parse(iso + 'T00:00:00Z'))
}

// ---------- state ----------
export function emptyState() {
  return {
    version: 1,
    users: {}, esims: {}, trips: {}, orders: [],
    events: {}, // webhookId -> received at (dedupe)
    messages: [], holds: [], banners: [], log: [],
  }
}

/** Adds or updates a traveller, their eSIM, trip and hotel orders. What Rahal's backend calls after an eSIM purchase. */
export function registerPurchase(state, { user, esim, trip = {}, orders = [] }) {
  state.users[user.id] = { notify_opt_in: false, inbox_token: null, language: 'ar', ...state.users[user.id], ...user }
  state.esims[esim.iccid] = { current_country: null, last_seen_at: null, ...state.esims[esim.iccid], ...esim, user_id: user.id }
  for (const o of orders) {
    const i = state.orders.findIndex((x) => x.id === o.id)
    if (i >= 0) state.orders[i] = { ...o, user_id: user.id }
    else state.orders.push({ ...o, user_id: user.id })
  }
  const t = { status: 'planned', arrived_at: null, arrived_country: null, fly_date: null, ...state.trips[esim.iccid], ...trip, iccid: esim.iccid, user_id: user.id }
  if (!trip.destination) {
    // How the destination is picked: one-country plan, else a Rahal hotel in the plan's countries, else unknown.
    const pc = state.esims[esim.iccid].plan_countries || []
    const h = state.orders.find((o) => o.product === 'hotel' && o.user_id === user.id && pc.includes(o.country))
    if (pc.length === 1) Object.assign(t, { destination: pc[0], destination_from: 'plan' })
    else if (h) Object.assign(t, { destination: h.country, destination_from: 'hotel' })
    else Object.assign(t, { destination: null, destination_from: 'unknown' })
  } else t.destination_from = 'given'
  state.trips[esim.iccid] = t
  return t
}

// ---------- messages (Iraqi Arabic, Rahal tone) ----------
export function compose(ctx) {
  const cc = ctx.evt.country
  const f = flag(cc)
  const hotel = ctx.hotel
  const v = ctx.variant
  const hotelLine = hotel ? `حجزك بالفندق ب${hotel.city_ar} جاهز، والدخول يوم ${fmtDate(hotel.check_in)}.` : ''
  if (ctx.moment === 'next_country') return { title: `شريحتك شغّالة ${inAr(cc)} ${f}`, body: 'نفس الباقة تشتغل هنا، كمّل سفرتك براحة.', page: 'welcome' }
  if (v === 'data_on') return { title: 'نتك شغّال 📶', body: `شريحة ${nameAr(cc)} من رحّال متصلة هسه. ` + (hotel ? hotelLine : 'إذا تحتاج شي، رحّال وياك.'), page: 'welcome' }
  if (v === 'morning') return { title: `صباح الخير من ${nameAr(cc)} ${f}`, body: 'نتك صار شغّال من وصلت. ' + (hotel ? hotelLine : 'إذا محتاج مكان ترتاح بيه، شوف الفنادق القريبة.'), page: hotel ? 'welcome' : 'hotels' }
  if (hotel) return { title: `هلا بيك ${inAr(cc)} ${f}`, body: `شريحتك اشتغلت والنت شغّال. ${hotelLine}`, page: 'welcome' }
  return { title: `الحمد لله على السلامة ${f}`, body: `شريحة ${nameAr(cc)} من رحّال اشتغلت والنت شغّال. شوف فنادق قريبة واحجز براحتك.`, page: 'hotels' }
}

// ---------- the engine ----------
/**
 * @param state  plain JSON state (changed in place)
 * @param opts   { paused: boolean } paused = kill switch, nothing goes out
 */
export function createEngine(state, opts = {}) {
  const db = state
  const hotelFor = (trip, cc) => db.orders.find((o) => o.product === 'hotel' && o.user_id === trip.user_id && o.country === cc)
  const countsFor = (uid) => db.messages.filter((m) => m.user_id === uid && m.status !== 'failed')

  // Each check returns { r: 'pass' | 'drop' | 'hold' | 'stop' | 'sent', note }
  const CHECKS = [
    { n: 1, name: 'هل وصل هذا الإشعار قبل؟', run(c) {
      if (c.fromHold) return { r: 'pass', note: 'تم الفحص قبل الانتظار' }
      if (db.events[c.evt.webhookId]) return { r: 'drop', note: 'نفس الرقم وصل قبل: إعادة محاولة من المزوّد. ما نسوي شي.' }
      db.events[c.evt.webhookId] = c.now
      c.esim.current_country = c.evt.country
      c.esim.last_seen_at = c.evt.eventAt
      return { r: 'pass', note: 'إشعار جديد، انحفظ' }
    } },
    { n: 2, name: 'هل البلد العراق؟', run(c) {
      if (c.evt.country !== HOME) return { r: 'pass', note: `البلد ${nameAr(c.evt.country)}` }
      c.trip.status = 'home'
      db.holds = db.holds.filter((h) => h.iccid !== c.evt.iccid)
      return { r: 'stop', note: 'رجع للعراق: الرحلة خلصت، وما نرسل رسالة وصول.' }
    } },
    { n: 3, name: 'مفعّل الإشعارات؟', run(c) {
      if (opts.paused) return { r: 'stop', note: 'الإرسال موقوف كله من الإعدادات (مفتاح الإيقاف).' }
      if (c.user.notify_opt_in && c.user.inbox_token) return { r: 'pass', note: 'وافق على رسائل الرحلة بـ SuperQi' }
      db.banners.push({ iccid: c.evt.iccid, country: c.evt.country, at: c.now })
      return { r: 'stop', note: c.user.notify_opt_in ? 'وافق بس ما عندنا إذن الرسائل من SuperQi: بانر داخل رحّال بس.' : 'ما وافق على الرسائل أو طفّاها: نعرض بانر داخل رحّال بس، بدون إشعار.' }
    } },
    { n: 4, name: 'هذي وجهة الرحلة؟', run(c) {
      const cc = c.evt.country
      const t = c.trip
      const before = db.messages.find((m) => m.iccid === c.evt.iccid && m.country === cc)
      if (before) { c.moment = before.moment; return { r: 'pass', note: 'بلد وصلنا له قبل' } }
      if (t.destination) {
        if (cc === t.destination) { c.moment = t.arrived_at ? 'next_country' : 'arrival'; return { r: 'pass', note: 'نفس وجهة الرحلة' } }
        if (t.arrived_at) { c.moment = 'next_country'; return { r: 'pass', note: 'بلد ثاني بعد الوصول، بنفس الباقة' } }
        return { r: 'drop', note: `محطة ترانزيت: الوجهة ${nameAr(t.destination)}، مو ${nameAr(cc)}.` }
      }
      if (c.fromHold === 'transit') { c.moment = t.arrived_at ? 'next_country' : 'arrival'; return { r: 'pass', note: 'بقى ٣ ساعات بنفس البلد: مو ترانزيت' } }
      const cancelled = db.holds.filter((h) => h.iccid === c.evt.iccid && h.kind === 'transit')
      db.holds = db.holds.filter((h) => !cancelled.includes(h))
      for (const h of cancelled) c.cancelled.push(h.evt.country)
      const due = c.now + CONFIG.transitHoldMin * MIN
      db.holds.push({ iccid: c.evt.iccid, kind: 'transit', dueAt: due, resumeAt: 4, evt: c.evt })
      return {
        r: 'hold', until: due,
        note: (cancelled.length ? `${nameAr(cancelled[0])} طلعت ترانزيت، لغيناها. ` : '') + 'الوجهة مو معروفة: ننتظر ٣ ساعات حتى نتأكد مو ترانزيت.',
      }
    } },
    { n: 5, name: 'أرسلنا لهالشريحة بهالبلد قبل؟', run(c) {
      c.requestId = `${c.moment}:${c.evt.iccid}:${c.evt.country}`
      if (db.messages.some((m) => m.iccid === c.evt.iccid && m.country === c.evt.country)) return { r: 'drop', note: 'سبق وأرسلنا. المزوّد يعيد نفس البلد كل ٢٤ ساعة.' }
      return { r: 'pass', note: 'أول مرة لهالبلد' }
    } },
    { n: 6, name: 'ليل بالوجهة؟', run(c) {
      const cc = c.evt.country
      const l = local(c.now, cc)
      if (c.fromHold !== 'night' && isQuiet(l.hour)) {
        const due = nextMorning(c.now, cc)
        db.holds.push({ iccid: c.evt.iccid, kind: 'night', dueAt: due, resumeAt: 6, evt: c.evt, moment: c.moment, requestId: c.requestId })
        return { r: 'hold', until: due, note: `الساعة هناك ${fmtTime(c.now, cc)}: ننتظر لـ ٨ الصبح.` }
      }
      if (c.moment !== 'arrival') return { r: 'pass', note: 'مو وقت نوم' }
      const lateH = (c.now - c.evt.eventAt) / H
      const flyEnd = c.trip.fly_date ? Date.parse(c.trip.fly_date + 'T23:59:00+03:00') : null
      const lateAttach = flyEnd && c.evt.eventAt - flyEnd > CONFIG.lateHours * H
      if (lateH > CONFIG.lateHours || lateAttach) {
        c.variant = 'data_on'
        return { r: 'pass', note: lateAttach ? 'اتصل متأخر كلش عن يوم السفر: نقول "نتك شغّال" بدون ترحيب.' : 'صار أكثر من ١٢ ساعة: نقول "نتك شغّال" بدون ترحيب.' }
      }
      if (c.fromHold === 'night') { c.variant = 'morning'; return { r: 'pass', note: 'صار الصبح: نرسل بصيغة صباحية' } }
      return { r: 'pass', note: `الساعة هناك ${fmtTime(c.now, cc)}` }
    } },
    { n: 7, name: 'وصل حد الرسائل؟', run(c) {
      const day = local(c.now, c.evt.country).day
      const today = countsFor(c.user.id).filter((m) => local(m.at, m.country).day === day).length
      if (today >= CONFIG.maxPerDay) return { r: 'drop', note: `وصلنا ${CONFIG.maxPerDay} رسائل اليوم: كافي.` }
      return { r: 'pass', note: `رسائل اليوم: ${today} من ${CONFIG.maxPerDay}` }
    } },
    { n: 8, name: 'عنده فندق من رحّال هناك؟', run(c) {
      const h = hotelFor(c.trip, c.evt.country)
      c.hotel = c.moment === 'next_country' ? null : h || null
      if (h) return { r: 'pass', note: 'إي: نذكّره بالحجز بدل عرض فنادق' }
      return { r: 'pass', note: c.moment === 'next_country' ? 'بلد ثاني: بدون عرض فنادق' : 'لا: نعرض فنادق قريبة' }
    } },
    { n: 9, name: 'نجهّز الرسالة ونسلّمها للمرسل', run(c) {
      const msg = compose(c)
      const request = {
        requestId: c.requestId, // SuperQi delivers one message per requestId (idempotent)
        templateCode: 'RAHAL_TRIP_' + (c.moment === 'next_country' ? 'NEXT' : 'ARRIVAL'),
        templates: [{ title: msg.title, content: msg.body, url: `/${msg.page}?country=${c.evt.country}&mid=${encodeURIComponent(c.requestId)}` }],
      }
      const m = {
        requestId: c.requestId, user_id: c.user.id, iccid: c.evt.iccid, country: c.evt.country,
        moment: c.moment, variant: c.variant || (c.hotel ? 'hotel' : 'offer'), at: c.now,
        title: msg.title, body: msg.body, page: msg.page, request, status: 'queued',
      }
      db.messages.push(m)
      c.message = m
      if (c.moment === 'arrival') { c.trip.arrived_at = c.now; c.trip.arrived_country = c.evt.country }
      c.trip.status = 'abroad'
      return { r: 'sent', note: 'الرسالة جاهزة وانسلّمت للمرسل.' }
    } },
  ]

  function run(evt, now, from, hold) {
    const esim = db.esims[evt.iccid]
    const trace = { id: `${now}-${Math.random().toString(36).slice(2, 8)}`, kind: hold ? 'release' : 'event', at: now, evt, checks: [], outcome: null }
    if (!esim || !db.trips[evt.iccid] || !db.users[esim.user_id]) {
      trace.outcome = { r: 'drop', note: 'شريحة ما نعرفها (مو مسجلة برحّال)' }
      return trace
    }
    const trip = db.trips[evt.iccid]
    const user = db.users[esim.user_id]
    const c = { evt, esim, trip, user, now, fromHold: hold ? hold.kind : null, moment: hold ? hold.moment || null : null, requestId: hold ? hold.requestId || null : null, variant: null, hotel: null, cancelled: [], message: null }
    if (hold) trace.holdKind = hold.kind
    for (const ch of CHECKS) {
      if (ch.n < from) { trace.checks.push({ n: ch.n, name: ch.name, r: 'earlier' }); continue }
      const res = ch.run(c)
      trace.checks.push({ n: ch.n, name: ch.name, ...res })
      if (res.r !== 'pass') { trace.outcome = res; break }
    }
    trace.message = c.message
    trace.cancelled = c.cancelled
    trace.moment = c.moment
    return trace
  }

  function remember(trace) {
    db.log.unshift({ ...trace, message: trace.message ? trace.message.requestId : null })
    db.log.length = Math.min(db.log.length, CONFIG.keepLog)
  }

  return {
    db,
    /** One provider event through the nine checks. */
    process(evt, now) {
      const t = run(evt, now, 1, null)
      remember(t)
      return t
    },
    /** Notes something an adapter dropped before the checks (bad signature, wrong type...). */
    note(entry) {
      remember({ id: `${entry.at}-${Math.random().toString(36).slice(2, 8)}`, kind: 'adapter', checks: [], ...entry })
    },
    nextDue() {
      return db.holds.length ? Math.min(...db.holds.map((h) => h.dueAt)) : null
    },
    /** Releases every hold due by `now` (transit and night waits). */
    tick(now) {
      const due = db.holds.filter((h) => h.dueAt <= now).sort((a, b) => a.dueAt - b.dueAt)
      db.holds = db.holds.filter((h) => h.dueAt > now)
      const out = []
      for (const h of due) {
        const t = run(h.evt, h.dueAt, h.resumeAt, h)
        remember(t)
        out.push(t)
      }
      return out
    },
    /** Forgets old webhook ids so the state doesn't grow forever. */
    prune(now) {
      const cut = now - CONFIG.keepEventsDays * 24 * H
      for (const [k, at] of Object.entries(db.events)) if (at < cut) delete db.events[k]
      db.banners.length = Math.min(db.banners.length, CONFIG.keepLog)
    },
  }
}
