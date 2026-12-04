import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { site } from './src/content/site.ts'

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Page <title> and meta come from src/content/site.ts, so index.html holds no copy of its own. */
function siteMeta(): Plugin {
  return {
    name: 'rahal-site-meta',
    transformIndexHtml(html) {
      return html
        .replace(/<title>.*<\/title>/, `<title>${escape(site.meta.title)}</title>`)
        .replace(
          '</head>',
          [
            `<meta name="description" content="${escape(site.meta.description)}" />`,
            `<meta property="og:title" content="${escape(site.meta.title)}" />`,
            `<meta property="og:description" content="${escape(site.meta.description)}" />`,
            `<meta property="og:locale" content="ar_IQ" />`,
            `<meta property="og:type" content="website" />`,
            '</head>',
          ].join('\n    '),
        )
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), siteMeta()],
  server: { port: 5173 },
})
