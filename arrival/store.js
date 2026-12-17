/*
 * Where the engine's state lives between requests.
 *
 * redis:  Upstash Redis over REST (the same thing Vercel's "Upstash for Redis" storage gives you).
 *         Set UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN (or KV_REST_API_URL + KV_REST_API_TOKEN).
 * file:   a JSON file, for running on a normal server or locally (ARRIVAL_STATE_FILE=/path/state.json).
 * memory: fallback. Survives while the serverless instance stays warm, then starts over.
 *
 * Production at scale should move to real tables (users, esims, trips, events, messages);
 * the engine only needs load() and save().
 */
import { emptyState } from './engine.js'

const KEY = 'rahal:arrival:state:v1'
let memory = null

export function storeFromEnv(env, fetchImpl = globalThis.fetch) {
  const url = env.UPSTASH_REDIS_REST_URL || env.KV_REST_API_URL
  const token = env.UPSTASH_REDIS_REST_TOKEN || env.KV_REST_API_TOKEN
  if (url && token) return redisStore(url.replace(/\/$/, ''), token, fetchImpl)
  if (env.ARRIVAL_STATE_FILE) return fileStore(env.ARRIVAL_STATE_FILE)
  return memoryStore()
}

export function memoryStore() {
  return {
    kind: 'memory',
    async load() { return memory ? structuredClone(memory) : null },
    async save(s) { memory = structuredClone(s) },
    async clear() { memory = null },
  }
}

export function fileStore(path) {
  return {
    kind: 'file',
    async load() {
      const fs = await import('node:fs/promises')
      try { return JSON.parse(await fs.readFile(path, 'utf8')) } catch { return null }
    },
    async save(s) {
      const fs = await import('node:fs/promises')
      await fs.writeFile(path + '.tmp', JSON.stringify(s))
      await fs.rename(path + '.tmp', path)
    },
    async clear() {
      const fs = await import('node:fs/promises')
      await fs.rm(path, { force: true })
    },
  }
}

export function redisStore(url, token, fetchImpl) {
  const call = async (path, body) => {
    const res = await fetchImpl(`${url}/${path}`, {
      method: body === undefined ? 'GET' : 'POST',
      headers: { authorization: `Bearer ${token}` },
      body,
    })
    if (!res.ok) throw new Error(`redis ${res.status}`)
    return (await res.json()).result
  }
  return {
    kind: 'redis',
    async load() { const v = await call(`get/${KEY}`); return v ? JSON.parse(v) : null },
    async save(s) { await call(`set/${KEY}`, JSON.stringify(s)) },
    async clear() { await call(`del/${KEY}`, '') },
  }
}

export async function loadState(store, seed) {
  const s = await store.load()
  if (s) return s
  const fresh = emptyState()
  if (seed) seed(fresh)
  return fresh
}
