import test from 'node:test'
import assert from 'node:assert/strict'
import { play, scenarios } from './helpers.js'

// Every failure case from the scoping page, played end to end through the provider adapters.
for (const scn of scenarios) {
  test(`scenario ${scn.id}: ${scn.en}`, async () => {
    const { state } = await play(scn)
    const got = state.messages.map((m) => [m.moment, m.country, m.variant])
    assert.deepEqual(got, scn.expect)
  })
}

test('transit stop is dropped when the destination is known', async () => {
  const { traces } = await play(scenarios.find((s) => s.id === 'doha-dubai'))
  const qa = traces.find((t) => t.evt && t.evt.country === 'QA')
  assert.equal(qa.outcome.r, 'drop')
  assert.equal(qa.checks.at(-1).n, 4)
})

test('provider retry with the same webhook id is dropped at check 1, forged call is refused', async () => {
  const { traces } = await play(scenarios.find((s) => s.id === 'duplicates'))
  assert.ok(traces.some((t) => t.outcome && t.outcome.r === 'drop' && t.checks.at(-1).n === 1))
  assert.ok(traces.some((t) => t.kind === 'adapter' && t.status === 401 && t.reason === 'bad_signature'))
  assert.ok(traces.some((t) => t.outcome && t.outcome.r === 'drop' && t.checks.at(-1).n === 5))
})

test('night landing waits for 8am local and sends the morning version', async () => {
  const { traces, state } = await play(scenarios.find((s) => s.id === 'dubai-night'))
  assert.equal(traces[0].outcome.r, 'hold')
  assert.equal(state.messages[0].variant, 'morning')
  const hourDubai = new Date(state.messages[0].at + 4 * 3600e3).getUTCHours()
  assert.equal(hourDubai, 8)
})

test('coming home ends the trip and clears waits', async () => {
  const { state } = await play(scenarios.find((s) => s.id === 'home'))
  const trip = Object.values(state.trips)[0]
  assert.equal(trip.status, 'home')
  assert.equal(state.holds.length, 0)
})

test('no opt-in: no message, only an in-app banner', async () => {
  const { state } = await play(scenarios.find((s) => s.id === 'no-optin'))
  assert.equal(state.messages.length, 0)
  assert.equal(state.banners.length, 1)
})

test('daily cap stops the third message on the same local day', async () => {
  const { traces } = await play(scenarios.find((s) => s.id === 'europe-tour'))
  assert.ok(traces.some((t) => t.outcome && t.outcome.r === 'drop' && t.checks.at(-1).n === 7))
})

test('state survives a JSON round trip (what every store does)', async () => {
  const { state } = await play(scenarios.find((s) => s.id === 'istanbul'))
  assert.deepEqual(JSON.parse(JSON.stringify(state)), state)
})
