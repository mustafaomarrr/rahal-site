/*
 * Provider adapters: any eSIM provider's webhook in, one Rahal event out.
 * To add a provider, add an entry here with a label and parse(). Nothing else changes.
 *
 * parse(req, ctx) gets { headers (lower-case keys), raw (body text), receivedAt (ms) }
 * and ctx { secret, state }. It returns { status, reason?, event?, verified }.
 */
import { CONFIG, COUNTRIES, MCC } from './engine.js'

const H = 3600e3
const subtle = globalThis.crypto.subtle

export async function hmacB64(secret, raw) {
  const enc = new TextEncoder()
  const key = await subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  const sig = new Uint8Array(await subtle.sign('HMAC', key, enc.encode(raw)))
  let s = ''
  for (const b of sig) s += String.fromCharCode(b)
  return btoa(s)
}

function sameText(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false
  let d = 0
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return d === 0
}

/** With a secret: the signature must match. Without one (sandbox): accepted but marked unverified. */
async function checkSig(header, secret, raw) {
  if (!secret) return { ok: true, verified: false }
  if (!header) return { ok: false }
  return { ok: sameText(header, await hmacB64(secret, raw)), verified: true }
}

export const adapters = {
  // eSIM Go "Location Update" webhook: { alertType: 'CountryChange', iccid, country: { code, name } }.
  // X-Webhook-Id stays the same on retries. X-Signature-SHA256 = base64 HMAC-SHA256 of the raw body with the API key.
  // Fires on a new country not visited in 24h, and repeats every 24h in the same country.
  esimgo: {
    label: 'eSIM Go · Location Update',
    async parse(req, { secret }) {
      const sig = await checkSig(req.headers['x-signature-sha256'], secret, req.raw)
      if (!sig.ok) return { status: 401, reason: 'bad_signature' }
      let body
      try { body = JSON.parse(req.raw) } catch { return { status: 400, reason: 'bad_json', verified: sig.verified } }
      if (!body || body.alertType !== 'CountryChange') return { status: 200, reason: 'ignored_type', verified: sig.verified }
      // eSIM Go's docs show iccid as a bare number, which JSON.parse would round. Read the digits from the raw text.
      const m = /"iccid"\s*:\s*"?(\d+)"?/.exec(req.raw)
      const code = body.country && body.country.code
      if (!m || !code) return { status: 400, reason: 'missing_fields', verified: sig.verified }
      return {
        status: 200, verified: sig.verified,
        event: {
          webhookId: req.headers['x-webhook-id'] || `esimgo:${m[1]}:${code}:${req.receivedAt}`,
          provider: 'esimgo', type: 'country_change', iccid: m[1], country: String(code).toUpperCase(),
          eventAt: req.receivedAt, // no event time in the payload: use when we received it
          receivedAt: req.receivedAt,
        },
      }
    },
  },

  // Network-event providers (ConnectedYou style): LOCATION_UPDATE with event_status, mcc, mnc, iccid, event_datetime.
  // It fires on every registration, so the adapter keeps only real country changes.
  // The signature header name is an assumption until we see the provider's docs.
  network: {
    label: 'Network event · LOCATION_UPDATE (MCC)',
    async parse(req, { secret, state }) {
      const sig = await checkSig(req.headers['x-signature'], secret, req.raw)
      if (!sig.ok) return { status: 401, reason: 'bad_signature' }
      let b
      try { b = JSON.parse(req.raw) } catch { return { status: 400, reason: 'bad_json', verified: sig.verified } }
      if (!b || b.event_type !== 'LOCATION_UPDATE') return { status: 200, reason: 'ignored_type', verified: sig.verified }
      if (b.event_status !== 'ACCEPTED') return { status: 200, reason: 'rejected_registration', verified: sig.verified }
      const country = MCC[String(b.mcc)]
      if (!country) return { status: 200, reason: 'unknown_mcc', verified: sig.verified }
      const iccid = String(b.iccid)
      const eventAt = Date.parse(b.event_datetime) || req.receivedAt
      const esim = state && state.esims[iccid]
      if (esim && esim.current_country === country && esim.last_seen_at && eventAt - esim.last_seen_at < CONFIG.repeatWindowH * H) {
        esim.last_seen_at = eventAt
        return { status: 200, reason: 'same_country', verified: sig.verified }
      }
      return {
        status: 200, verified: sig.verified,
        event: {
          webhookId: `net:${iccid}:${b.mcc}:${b.mnc}:${b.event_datetime}`, provider: 'network',
          type: 'country_change', iccid, country, eventAt, receivedAt: req.receivedAt,
        },
      }
    },
  },
}

export const REASONS = {
  bad_signature: 'التوقيع غلط: الطلب مو من المزوّد، نرفضه (401)',
  bad_json: 'محتوى مو مفهوم (400)',
  missing_fields: 'ناقص رقم الشريحة أو البلد (400)',
  ignored_type: 'نوع إشعار ما يخص الوصول، نتجاهله',
  rejected_registration: 'الشبكة رفضت تسجيل الشريحة، فما اتصلت بعد',
  unknown_mcc: 'رمز شبكة ما نعرفه',
  same_country: 'نفس البلد خلال ٢٤ ساعة: تسجيل عادي على الشبكة، مو بلد جديد',
  unknown_provider: 'مزوّد ما نعرفه (404)',
  secret_required: 'الإرسال الحقيقي شغّال بدون مفتاح توقيع: نرفض (503)',
}

/** Builds a signed request in the provider's own format. Used by the test form and the tests. */
export async function buildProviderRequest({ provider, iccid, country, countryName, webhookId, at, forged, status, mnc, eventAt }, secret) {
  let raw
  const headers = {}
  if (provider === 'esimgo') {
    // Same shape as eSIM Go's docs example, including the bare-number iccid.
    raw = `{"alertType":"CountryChange","iccid":${iccid},"country":{"code":"${country}","name":"${countryName || country}"}}`
    headers['x-webhook-id'] = webhookId
    headers['x-signature-sha256'] = forged ? 'Zm9yZ2Vk' : secret ? await hmacB64(secret, raw) : ''
  } else {
    raw = JSON.stringify({
      account_name: 'rahal-sandbox', event_type: 'LOCATION_UPDATE', event_code: 'GPRS',
      event_status: status || 'ACCEPTED', iccid, mcc: COUNTRIES[country][3], mnc: mnc || '01',
      event_datetime: new Date(eventAt || at).toISOString(),
    })
    headers['x-signature'] = forged ? 'Zm9yZ2Vk' : secret ? await hmacB64(secret, raw) : ''
  }
  return { headers, raw, receivedAt: at }
}
