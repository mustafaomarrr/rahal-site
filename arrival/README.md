# Arrival notifications

When a Rahal eSIM connects in a new country, the eSIM provider sends a webhook. This service runs nine checks
(retry, back home, opt-in, transit, already sent, night, daily cap, Rahal hotel, then the message) and hands at most
one message to SuperQi. Until the keys exist it is in **sandbox**: it records the exact SuperQi request and sends nothing.

- Dashboard: `/arrival` (Arabic, RTL). Send a test signal, see the nine checks, the message and every event.
- API: `api/arrival.js` (Vercel function) → `arrival/service.js`. Routes are listed at the top of that file.
- Run locally: `npm run arrival` → http://localhost:8788/arrival · Tests: `npm run test:arrival` (no install needed).
- Isolated from the website: nothing under `src/` changed.

## Environment variables (none are set by default; never commit real values)

| Variable | What it does |
|---|---|
| `ARRIVAL_SECRET_ESIMGO` | eSIM Go API key used to check `X-Signature-SHA256`. Without it the sandbox uses a built-in test secret. |
| `ARRIVAL_SECRET_NETWORK` | Same for an MCC network-event provider. |
| `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN` (or `KV_REST_API_URL` + `KV_REST_API_TOKEN`) | Keeps state in Redis. Without it state lives in memory and resets. |
| `ARRIVAL_ADMIN_TOKEN` | Locks the dashboard and the purchase/opt-out/test routes behind a token. |
| `ARRIVAL_PAUSED=true` | Kill switch: nothing goes out. |
| `SUPERQI_INBOX_URL`, `SUPERQI_CLIENT_ID` | SuperQi sendInbox endpoint and client id (from Qi once Rahal is approved). |
| `ARRIVAL_SEND_LIVE=true` | Real sending. Only works when the SuperQi variables are set; closes the test routes. |
| `ARRIVAL_LIVE_ALLOWLIST` | Comma-separated user ids: live sends only to these (team phones first). |

## Still needed to go live
1. Which eSIM provider Rahal uses, and its webhook key (eSIM Go and ConnectedYou have country webhooks; Airalo and 1GLOBAL partner APIs don't).
2. SuperQi approval for sendInbox (NOTIFICATION_INBOX scope) and each traveller's inbox token at checkout. Request signing must be checked against Qi's docs.
3. Rahal's backend calling `POST /api/arrival/purchases` after each eSIM sale.
4. A Redis store on Vercel, and a cron calling `POST /api/arrival/tick` every few minutes (waits are also released on every event and dashboard load).
