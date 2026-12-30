// @ts-check
import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'
import { createFeed } from './airport/feed.js'

/**
 * rahal.net V2 — static Astro site with React islands (DECISIONS V2-16).
 * Arabic is the default locale (no prefix); English under /en (LTR); Kurdish Sorani under /ku.
 * The live backend API (/api/*) is proxied in dev and preview so islands can call it same-origin
 * (it sends no CORS headers; production must route /api/* to the existing backend — Q26).
 */
const liveApi = { target: 'https://www.rahal.net', changeOrigin: true, secure: true }

/** The airports' live flights (/api/airport-flights) are a Vercel function; this answers them on a laptop too, ahead of the proxy. */
const airportFlights = () => {
  const handle = createFeed({ env: process.env })
  /** @param {{ middlewares: import('vite').Connect.Server }} server */
  const use = (server) => {
    server.middlewares.use('/api/airport-flights', async (req, res) => {
      const r = await handle(new URL(req.url ?? '/', 'http://localhost').searchParams.get('airport'))
      res.statusCode = r.status
      r.headers.forEach((v, k) => res.setHeader(k, v))
      res.end(await r.text())
    })
  }
  return { name: 'rahal-airport-flights', configureServer: use, configurePreviewServer: use }
}

export default defineConfig({
  site: 'https://rahal.net',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  integrations: [react()],
  devToolbar: { enabled: false },
  // No Astro prefetch: the speculation rules in Base.astro already load a page when its link is hovered or pressed.
  prefetch: false,
  vite: {
    plugins: [tailwindcss(), airportFlights()],
    // Pre-bundle client deps so dev never serves 'Outdated Optimize Dep' mid-session.
    optimizeDeps: { include: ['react', 'react-dom', 'react-dom/client', 'react/jsx-runtime', 'motion/react', 'uqr', 'gsap', 'gsap/ScrollTrigger', '@gsap/react', 'maplibre-gl'] },
    server: { proxy: { '/api': liveApi } },
    preview: { proxy: { '/api': liveApi } },
  },
})
