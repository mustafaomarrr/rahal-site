/*
 * Rahal arrival notifications: HTTP service (Web Request in, Response out).
 * Works on Vercel (api/arrival.js) and on any Node server (arrival/dev-server.js).
 *
 *   POST /api/arrival/webhooks/esimgo     eSIM Go Location Update webhook
 *   POST /api/arrival/webhooks/network    MCC network-event webhook (ConnectedYou style)
 *   POST /api/arrival/purchases           Rahal backend: register an eSIM purchase (traveller, plan, trip, hotel)
 *   POST /api/arrival/opt-out             { user_id, opt_in } turn trip messages off or on for one traveller
 *   POST /api/arrival/tick                release waits that are due (cron). { all: true } skips ahead (sandbox only)
 *   GET  /api/arrival/state               dashboard data
 *   POST /api/arrival/test                sandbox: send a signed test webhook in the provider's own format
 *   POST /api/arrival/reset               sandbox: start over with the demo travellers
 *   GET  /api/arrival/health              mode and what is still missing to go live
 */
import { COUNTRIES, CONFIG, HOME, createEngine, nameAr, registerPurchase } from './engine.js'
import { REASONS, adapters, buildProviderRequest } from './providers.js'
import { deliver, senderConfig } from './sender.js'
import { loadState, storeFromEnv } from './store.js'
import { DEMO, refreshDemoTrip, seedDemo } from './seed.js'

const SANDBOX_SECRET = 'rahal-sandbox-secret'

export function settings(env) {
  const sender = senderConfig(env)
  const live = sender.mode === 'live'
  const secrets = {
    esimgo: env.ARRIVAL_SECRET_ESIMGO || (live ? null : SANDBOX_SECRET),
    network: env.ARRIVAL_SECRET_NETWORK || (live ? null : SANDBOX_SECRET),
  }
  return {
    sender, live, secrets,
    paused: env.ARRIVAL_PAUSED === 'true',
    adminToken: env.ARRIVAL_ADMIN_TOKEN || null,
    allowTest: !live,
    usingSandboxSecret: { esimgo: !env.ARRIVAL_SECRET_ESIMGO, network: !env.ARRIVAL_SECRET_NETWORK },
  }
}

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } })

function headersOf(request) {
  const h = {}
  request.headers.forEach((v, k) => { h[k.toLowerCase()] = v })
  return h
}

async function readJson(request) {
  try { return await request.json() } catch { return {} }
}

export function createService({ env = {}, fetchImpl = globalThis.fetch, clock = () => Date.now(), store } = {}) {
  const cfg = settings(env)
  const st = store || storeFromEnv(env, fetchImpl)

  async function open() {
    const state = await loadState(st, (s) => seedDemo(s, clock()))
    const engine = createEngine(state, { paused: cfg.paused })
    return { state, engine }
  }

  /** Hands every newly queued message to the sender. */
  async function flush(state) {
    for (const m of state.messages) {
      if (m.status !== 'queued') continue
      const user = state.users[m.user_id] || { id: m.user_id }
      const r = await deliver(m, user, cfg.sender, fetchImpl)
      m.status = r.status
      m.mode = r.mode
      m.detail = r.detail
      m.deliveredAt = clock()
    }
  }

  async function save(state, engine) {
    await flush(state)
    engine.prune(clock())
    await st.save(state)
  }

  /** Runs one provider request through its adapter and the nine checks. */
  async function intake(state, engine, provider, req) {
    const adapter = adapters[provider]
    if (!adapter) return { status: 404, reason: 'unknown_provider' }
    const secret = cfg.secrets[provider]
    if (!secret) return { status: 503, reason: 'secret_required' }
    engine.tick(req.receivedAt)
    const parsed = await adapter.parse(req, { secret, state })
    if (!parsed.event) {
      engine.note({ at: req.receivedAt, provider, status: parsed.status, reason: parsed.reason, outcome: { r: 'drop', note: REASONS[parsed.reason] || parsed.reason }, raw: req.raw.slice(0, 600) })
      return { status: parsed.status, reason: parsed.reason }
    }
    const trace = engine.process(parsed.event, req.receivedAt)
    trace.raw = req.raw.slice(0, 600)
    trace.provider = provider
    if (state.log[0] && state.log[0].id === trace.id) Object.assign(state.log[0], { raw: trace.raw, provider })
    return { status: 200, trace }
  }

  const needsAdmin = (request) => cfg.adminToken && request.headers.get('x-admin-token') !== cfg.adminToken

  function view(state) {
    const now = clock()
    return {
      now,
      mode: {
        sender: cfg.sender.mode, liveRequested: cfg.sender.liveRequested, missing: cfg.sender.missing,
        paused: cfg.paused, store: st.kind, allowTest: cfg.allowTest, usingSandboxSecret: cfg.usingSandboxSecret,
        adminLocked: Boolean(cfg.adminToken),
      },
      config: CONFIG,
      countries: Object.fromEntries(Object.keys(COUNTRIES).map((c) => [c, nameAr(c)])),
      travellers: Object.values(state.esims).map((e) => {
        const u = state.users[e.user_id] || {}
        const t = state.trips[e.iccid] || {}
        return {
          iccid: e.iccid, user_id: e.user_id, label: u.label || e.user_id, opt_in: Boolean(u.notify_opt_in),
          has_token: Boolean(u.inbox_token), plan: e.plan_name, plan_countries: e.plan_countries,
          current_country: e.current_country, destination: t.destination, destination_from: t.destination_from,
          status: t.status, fly_date: t.fly_date,
          hotels: state.orders.filter((o) => o.user_id === e.user_id && o.product === 'hotel').map((o) => ({ country: o.country, city_ar: o.city_ar, check_in: o.check_in })),
        }
      }),
      log: state.log,
      messages: [...state.messages].reverse(),
      holds: state.holds.map((h) => ({ iccid: h.iccid, kind: h.kind, dueAt: h.dueAt, country: h.evt.country })),
      banners: state.banners.slice(-30).reverse(),
      counts: { events: Object.keys(state.events).length, messages: state.messages.length, holds: state.holds.length },
    }
  }

  async function handle(request) {
    const url = new URL(request.url)
    const path = url.pathname.replace(/^\/api\/arrival\/?/, '').replace(/\/$/, '')
    const method = request.method.toUpperCase()

    if (method === 'GET' && (path === 'health' || path === '')) {
      return json({ ok: true, sender: cfg.sender.mode, missing: cfg.sender.missing, paused: cfg.paused, store: st.kind })
    }

    // Provider webhooks: answer fast, keep the body small.
    const wh = /^webhooks\/([a-z0-9-]+)$/.exec(path)
    if (wh && method === 'POST') {
      const raw = await request.text()
      if (raw.length > 64e3) return json({ ok: false, reason: 'too_large' }, 413)
      const { state, engine } = await open()
      const res = await intake(state, engine, wh[1], { headers: headersOf(request), raw, receivedAt: clock() })
      await save(state, engine)
      return json({ ok: res.status < 300, reason: res.reason || null }, res.status)
    }

    if (method === 'GET' && path === 'state') {
      if (needsAdmin(request)) return json({ ok: false, reason: 'admin_token' }, 401)
      const { state, engine } = await open()
      engine.tick(clock())
      await save(state, engine)
      return json(view(state))
    }

    if (method !== 'POST') return json({ ok: false, reason: 'not_found' }, 404)
    const body = await readJson(request)

    if (path === 'tick') {
      if (body.all && (!cfg.allowTest || needsAdmin(request))) return json({ ok: false, reason: 'not_allowed' }, 403)
      const { state, engine } = await open()
      let released = engine.tick(clock())
      // "Skip ahead": a released transit wait can turn into a night wait, so keep going until nothing is waiting.
      for (let i = 0; body.all && engine.nextDue() !== null && i < 10; i++) released = released.concat(engine.tick(engine.nextDue()))
      await save(state, engine)
      return json({ ok: true, released: released.length })
    }

    if (needsAdmin(request)) return json({ ok: false, reason: 'admin_token' }, 401)

    if (path === 'purchases') {
      const { user, esim, trip, orders } = body
      if (!user || !user.id || !esim || !/^\d{18,22}$/.test(String(esim.iccid || '')) || !Array.isArray(esim.plan_countries))
        return json({ ok: false, reason: 'need user.id, esim.iccid (digits) and esim.plan_countries' }, 400)
      const { state, engine } = await open()
      const t = registerPurchase(state, { user, esim: { ...esim, iccid: String(esim.iccid) }, trip, orders })
      await save(state, engine)
      return json({ ok: true, trip: t })
    }

    if (path === 'opt-out') {
      const { state, engine } = await open()
      const u = state.users[body.user_id]
      if (!u) return json({ ok: false, reason: 'unknown_user' }, 404)
      u.notify_opt_in = body.opt_in === true
      u.opt_changed_at = clock()
      if (!u.notify_opt_in) state.holds = state.holds.filter((h) => state.esims[h.iccid]?.user_id !== u.id)
      await save(state, engine)
      return json({ ok: true, user_id: u.id, opt_in: u.notify_opt_in })
    }

    if (!cfg.allowTest) return json({ ok: false, reason: 'sandbox_only' }, 403)

    if (path === 'reset') {
      await st.clear()
      const { state, engine } = await open()
      await save(state, engine)
      return json({ ok: true })
    }

    if (path === 'test') {
      const { state, engine } = await open()
      const esim = state.esims[String(body.iccid)]
      if (!esim) return json({ ok: false, reason: 'unknown_iccid' }, 400)
      const country = String(body.country || '').toUpperCase()
      if (!COUNTRIES[country]) return json({ ok: false, reason: 'unknown_country' }, 400)
      const provider = body.provider === 'network' ? 'network' : 'esimgo'
      const at = Number.isFinite(Date.parse(body.at)) ? Date.parse(body.at) : clock()
      refreshDemoTrip(state, esim.iccid, at)
      const webhookId = body.repeatOf || `test-${at}-${Math.random().toString(36).slice(2, 8)}`
      const req = await buildProviderRequest({
        provider, iccid: esim.iccid, country, countryName: country, webhookId, at,
        forged: Boolean(body.forged), status: body.rejected ? 'REJECTED' : 'ACCEPTED',
      }, cfg.secrets[provider])
      const res = await intake(state, engine, provider, req)
      await save(state, engine)
      const msg = res.trace && res.trace.message
      return json({ ok: true, status: res.status, reason: res.reason || null, webhookId, trace: res.trace ? { ...res.trace, message: msg ? state.messages.find((m) => m.requestId === msg.requestId) : null } : null })
    }

    return json({ ok: false, reason: 'not_found' }, 404)
  }

  return { handle, settings: cfg, store: st }
}

export { DEMO, HOME }
