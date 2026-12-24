// Rahal, opened from the phone's home screen. Source: src/pages/sw.js.ts
const HOME = new URL(self.registration.scope)
const MINE = 'rahal-offline:' + HOME.pathname + ':'
const CACHE = MINE + '0d40ee5f1144'
const PAGES = ["offline","en/offline","ku/offline"]
const FILES = ["fonts/GraphikArabic-Regular.woff2","fonts/GraphikArabic-Bold.woff2","icons/offline.webp"]
const at = (path) => new URL(path, HOME).href
const files = new Set(FILES.map(at))

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE)
    await Promise.all([...PAGES, ...FILES].map(async (path) => {
      const res = await fetch(at(path), { cache: 'reload' })
      if (!res.ok) throw new Error(path + ' ' + res.status)
      // A page that was redirected can't answer for another address, so keep a plain copy.
      await cache.put(at(path), new Response(await res.blob(), { headers: { 'Content-Type': res.headers.get('Content-Type') || '' } }))
    }))
    await self.skipWaiting()
  })())
})

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key.startsWith(MINE) && key !== CACHE) await caches.delete(key)
    await self.registration.navigationPreload?.enable()
    await self.clients.claim()
  })())
})

const offline = async (url) => {
  const first = new URL(url).pathname.slice(HOME.pathname.length).split('/')[0]
  const page = ["en","ku"].includes(first) ? [first, 'offline'].join('/') : 'offline'
  return (await caches.match(at(page), { cacheName: CACHE })) || Response.error()
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        return (await event.preloadResponse) || (await fetch(request))
      } catch {
        return offline(request.url)
      }
    })())
  } else if (files.has(request.url)) {
    event.respondWith(fetch(request).catch(async () => (await caches.match(request.url, { cacheName: CACHE })) || Response.error()))
  }
})
