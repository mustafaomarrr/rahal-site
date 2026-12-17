import test from 'node:test'
import assert from 'node:assert/strict'
import { createService } from '../service.js'
import { memoryStore, redisStore } from '../store.js'
import { hmacB64 } from '../providers.js'
import { deliver, senderConfig } from '../sender.js'

const BASE = 'https://rahal.test/api/arrival/'
const T0 = Date.parse('2026-12-20T11:40:00Z') // 14:40 in Istanbul
const TR_ICCID = '8944538532008160001'

function make(env = {}, extra = {}) {
  const calls = []
  const fetchImpl = async (url, init) => { calls.push({ url, init }); return new Response(JSON.stringify({ result: { resultStatus: 'S' } })) }
  let now = T0
  const store = memoryStore()
  const svc = createService({ env, fetchImpl, clock: () => now, store, ...extra })
  return { svc, calls, store, setNow: (t) => { now = t }, call: (path, body, headers = {}) =>
    svc.handle(new Request(BASE + path, body === undefined ? { headers } : { method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body: typeof body === 'string' ? body : JSON.stringify(body) })) }
}

test('test event in eSIM Go format goes through all nine checks and is recorded, not sent', async (t) => {
  const { call, calls, store } = make()
  await store.clear()
  const r = await (await call('test', { iccid: TR_ICCID, country: 'TR' })).json()
  assert.equal(r.trace.outcome.r, 'sent')
  assert.equal(r.trace.checks.length, 9)
  assert.equal(r.trace.message.status, 'recorded')
  assert.equal(r.trace.message.mode, 'sandbox')
  assert.equal(calls.length, 0, 'sandbox makes no network call')
  const s = await (await call('state')).json()
  assert.equal(s.messages.length, 1)
  assert.equal(s.mode.sender, 'sandbox')
  t.diagnostic(s.messages[0].title)
})

test('real webhook with a valid eSIM Go signature is accepted; bad or missing signature gets 401', async () => {
  const { call, store } = make({ ARRIVAL_SECRET_ESIMGO: 'k1' })
  await store.clear()
  const raw = `{"alertType":"CountryChange","iccid":${TR_ICCID},"country":{"code":"TR","name":"Turkey"}}`
  const good = await call('webhooks/esimgo', raw, { 'x-webhook-id': 'w1', 'x-signature-sha256': await hmacB64('k1', raw) })
  assert.equal(good.status, 200)
  const bad = await call('webhooks/esimgo', raw, { 'x-webhook-id': 'w2', 'x-signature-sha256': await hmacB64('wrong', raw) })
  assert.equal(bad.status, 401)
  const none = await call('webhooks/esimgo', raw, { 'x-webhook-id': 'w3' })
  assert.equal(none.status, 401)
  const s = await (await call('state')).json()
  assert.equal(s.messages.length, 1)
  assert.equal(s.log.filter((l) => l.reason === 'bad_signature').length, 2)
})

test('broken JSON, wrong alert type and unknown provider', async () => {
  const { call } = make({ ARRIVAL_SECRET_ESIMGO: 'k1' })
  const sign = async (raw) => ({ 'x-webhook-id': 'x', 'x-signature-sha256': await hmacB64('k1', raw) })
  assert.equal((await call('webhooks/esimgo', '{nope', await sign('{nope'))).status, 400)
  const usage = '{"alertType":"Utilisation","iccid":"1"}'
  assert.equal((await call('webhooks/esimgo', usage, await sign(usage))).status, 200)
  assert.equal((await call('webhooks/other', '{}')).status, 404)
})

test('unknown eSIM is dropped without a message', async () => {
  const { call, store } = make()
  await store.clear()
  const r = await (await call('test', { iccid: '1', country: 'TR' })).json()
  assert.equal(r.reason, 'unknown_iccid')
})

test('opt-out stops messages; opting back in allows them again', async () => {
  const { call, store } = make()
  await store.clear()
  await call('opt-out', { user_id: 'demo-1', opt_in: false })
  let r = await (await call('test', { iccid: TR_ICCID, country: 'TR' })).json()
  assert.equal(r.trace.outcome.r, 'stop')
  assert.equal(r.trace.checks.at(-1).n, 3)
  await call('opt-out', { user_id: 'demo-1', opt_in: true })
  r = await (await call('test', { iccid: TR_ICCID, country: 'TR' })).json()
  assert.equal(r.trace.outcome.r, 'sent')
})

test('kill switch: ARRIVAL_PAUSED stops everything at check 3', async () => {
  const { call, store } = make({ ARRIVAL_PAUSED: 'true' })
  await store.clear()
  const r = await (await call('test', { iccid: TR_ICCID, country: 'TR' })).json()
  assert.equal(r.trace.outcome.r, 'stop')
})

test('night wait is released by tick, and "skip ahead" releases everything in the sandbox', async () => {
  const { call, store, setNow } = make()
  await store.clear()
  setNow(Date.parse('2026-12-22T22:30:00Z')) // 02:30 in Dubai
  const r = await (await call('test', { iccid: '8944538532008160004', country: 'AE' })).json()
  assert.equal(r.trace.outcome.r, 'hold')
  assert.equal((await (await call('tick', {})).json()).released, 0)
  assert.equal((await (await call('tick', { all: true })).json()).released, 1)
  const s = await (await call('state')).json()
  assert.equal(s.messages[0].variant, 'morning')
})

test('the same test webhook id twice is dropped as a provider retry', async () => {
  const { call, store } = make()
  await store.clear()
  const a = await (await call('test', { iccid: TR_ICCID, country: 'TR' })).json()
  const b = await (await call('test', { iccid: TR_ICCID, country: 'TR', repeatOf: a.webhookId })).json()
  assert.equal(b.trace.outcome.r, 'drop')
  assert.equal(b.trace.checks.at(-1).n, 1)
})

test('forged test event is refused with 401', async () => {
  const { call } = make()
  const r = await (await call('test', { iccid: TR_ICCID, country: 'TR', forged: true })).json()
  assert.equal(r.status, 401)
})

test('ARRIVAL_SEND_LIVE alone does not go live: SuperQi settings are missing', () => {
  const cfg = senderConfig({ ARRIVAL_SEND_LIVE: 'true' })
  assert.equal(cfg.mode, 'sandbox')
  assert.deepEqual(cfg.missing, ['SUPERQI_INBOX_URL', 'SUPERQI_CLIENT_ID'])
})

test('live mode: no webhook secret means 503, test endpoint and reset are closed', async () => {
  const { call } = make({ ARRIVAL_SEND_LIVE: 'true', SUPERQI_INBOX_URL: 'https://qi.example/inbox', SUPERQI_CLIENT_ID: 'c' })
  assert.equal((await call('webhooks/esimgo', '{}')).status, 503)
  assert.equal((await call('test', { iccid: TR_ICCID, country: 'TR' })).status, 403)
  assert.equal((await call('reset', {})).status, 403)
})

test('live sender respects the allowlist and posts the sendInbox request', async () => {
  const cfg = senderConfig({ ARRIVAL_SEND_LIVE: 'true', SUPERQI_INBOX_URL: 'https://qi.example/inbox', SUPERQI_CLIENT_ID: 'c', ARRIVAL_LIVE_ALLOWLIST: 'staff-1' })
  const calls = []
  const f = async (url, init) => { calls.push({ url, body: JSON.parse(init.body) }); return new Response('{"result":{"resultStatus":"S"}}') }
  const msg = { request: { requestId: 'r1', templateCode: 'T', templates: [] } }
  assert.equal((await deliver(msg, { id: 'someone', inbox_token: 't' }, cfg, f)).status, 'skipped')
  assert.equal(calls.length, 0)
  assert.equal((await deliver(msg, { id: 'staff-1', inbox_token: 't' }, cfg, f)).status, 'sent')
  assert.equal(calls[0].body.requestId, 'r1')
  assert.equal(calls[0].body.accessToken, 't')
  const failing = async () => new Response('{"result":{"resultStatus":"F","resultCode":"USER_NOT_SUBSCRIBED"}}')
  const r = await deliver(msg, { id: 'staff-1', inbox_token: 't' }, cfg, failing)
  assert.equal(r.status, 'failed')
  assert.equal(r.detail, 'USER_NOT_SUBSCRIBED')
})

test('admin token locks the dashboard data and sandbox tools', async () => {
  const { call } = make({ ARRIVAL_ADMIN_TOKEN: 'abc' })
  assert.equal((await call('state')).status, 401)
  assert.equal((await call('state', undefined, { 'x-admin-token': 'abc' })).status, 200)
  assert.equal((await call('test', { iccid: TR_ICCID, country: 'TR' })).status, 401)
})

test('purchases endpoint registers a traveller and picks the destination', async () => {
  const { call, store } = make()
  await store.clear()
  const r = await (await call('purchases', {
    user: { id: 'u-new', notify_opt_in: true, inbox_token: 'tok' },
    esim: { iccid: '8944000000000000099', plan_countries: ['TR', 'GE'] },
    orders: [{ id: 'h1', product: 'hotel', country: 'GE', city_ar: 'تبليسي', check_in: '2026-12-30' }],
  })).json()
  assert.equal(r.trip.destination, 'GE')
  assert.equal(r.trip.destination_from, 'hotel')
  assert.equal((await call('purchases', { user: { id: 'x' } })).status, 400)
})

test('redis store talks to Upstash REST', async () => {
  const kv = {}
  const f = async (url, init) => {
    const [, op, key] = new URL(url).pathname.split('/')
    assert.equal(init.headers.authorization, 'Bearer tok')
    if (op === 'set') kv[key] = init.body
    if (op === 'del') delete kv[key]
    return new Response(JSON.stringify({ result: op === 'get' ? kv[key] ?? null : 'OK' }))
  }
  const st = redisStore('https://kv.example', 'tok', f)
  assert.equal(await st.load(), null)
  await st.save({ a: 1 })
  assert.deepEqual(await st.load(), { a: 1 })
  await st.clear()
  assert.equal(await st.load(), null)
})
