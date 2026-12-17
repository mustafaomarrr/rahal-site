import { createRequire } from 'node:module'
import { createEngine, emptyState, registerPurchase } from '../engine.js'
import { adapters, buildProviderRequest } from '../providers.js'

export const scenarios = createRequire(import.meta.url)('./scenarios.cjs')
export const SECRET = 'test-secret'

export function stateFromSeed(seed) {
  const s = emptyState()
  for (const e of seed.esims) {
    const user = seed.users.find((u) => u.id === e.user_id)
    const trip = (seed.trips || []).find((t) => t.iccid === e.iccid) || {}
    registerPurchase(s, {
      user, esim: e, trip: { fly_date: trip.fly_date || null },
      orders: (seed.orders || []).filter((o) => o.user_id === e.user_id),
    })
  }
  return s
}

/** Plays a scenario's webhooks in time order, releasing waits as time passes. */
export async function play(scn) {
  const state = stateFromSeed(scn.seed)
  const eng = createEngine(state)
  const q = []
  for (const w of scn.webhooks) {
    const provider = w.provider === 'connectedyou' ? 'network' : w.provider
    q.push({ provider, req: await buildProviderRequest({ ...w, provider, webhookId: w.id, at: Date.parse(w.at) }, SECRET) })
  }
  q.sort((a, b) => a.req.receivedAt - b.req.receivedAt)
  const traces = []
  let i = 0
  while (i < q.length || eng.nextDue() !== null) {
    const due = eng.nextDue()
    const nx = i < q.length ? q[i].req.receivedAt : Infinity
    if (due !== null && due <= nx) { traces.push(...eng.tick(due)); continue }
    const { provider, req } = q[i++]
    const res = await adapters[provider].parse(req, { secret: SECRET, state })
    if (!res.event) { traces.push({ kind: 'adapter', status: res.status, reason: res.reason }); continue }
    traces.push(eng.process(res.event, req.receivedAt))
  }
  return { state, traces }
}
