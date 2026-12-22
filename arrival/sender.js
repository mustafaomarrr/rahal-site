/*
 * Sender: hands a ready message to SuperQi.
 *
 * sandbox (default): records the exact sendInbox request it would make. No network call.
 * live: only when ARRIVAL_SEND_LIVE=true AND the SuperQi settings are present.
 *       ARRIVAL_LIVE_ALLOWLIST (comma-separated user ids) limits live sends to test accounts.
 *
 * Request shape follows Qi's mini-app sendInbox docs (accessToken with NOTIFICATION_INBOX scope,
 * requestId as the idempotency key, templateCode, templates[{title, content, url}]).
 * The exact host and request signing must be checked against Qi's docs once Rahal gets access.
 */

export function senderConfig(env) {
  const live = env.ARRIVAL_SEND_LIVE === 'true'
  const missing = ['SUPERQI_INBOX_URL', 'SUPERQI_CLIENT_ID'].filter((k) => !env[k])
  return {
    mode: live && !missing.length ? 'live' : 'sandbox',
    liveRequested: live,
    missing,
    allowlist: (env.ARRIVAL_LIVE_ALLOWLIST || '').split(',').map((s) => s.trim()).filter(Boolean),
    url: env.SUPERQI_INBOX_URL || null,
    clientId: env.SUPERQI_CLIENT_ID || null,
  }
}

/**
 * @returns {Promise<{status: 'recorded'|'sent'|'failed'|'skipped', mode, detail}>}
 */
export async function deliver(message, user, cfg, fetchImpl = globalThis.fetch) {
  if (cfg.mode !== 'live') {
    return { status: 'recorded', mode: 'sandbox', detail: 'تجربة: انحفظ الطلب، وما انرسل شي.' }
  }
  if (cfg.allowlist.length && !cfg.allowlist.includes(user.id)) {
    return { status: 'skipped', mode: 'live', detail: 'الحساب مو بقائمة التجربة، فما انرسل.' }
  }
  if (!user.inbox_token) return { status: 'failed', mode: 'live', detail: 'ما عندنا إذن رسائل SuperQi لهذا الشخص.' }
  try {
    const res = await fetchImpl(cfg.url, {
      method: 'POST',
      headers: { 'content-type': 'application/json; charset=UTF-8', 'client-id': cfg.clientId, 'request-time': new Date().toISOString() },
      body: JSON.stringify({ accessToken: user.inbox_token, ...message.request }),
    })
    const body = await res.json().catch(() => ({}))
    const r = body && body.result
    const ok = res.ok && (!r || r.resultStatus === 'S')
    return { status: ok ? 'sent' : 'failed', mode: 'live', detail: (r && (r.resultCode || r.resultMessage)) || `HTTP ${res.status}` }
  } catch (e) {
    return { status: 'failed', mode: 'live', detail: String(e && e.message ? e.message : e) }
  }
}
