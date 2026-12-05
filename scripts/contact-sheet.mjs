// Contact sheet of images (design research aid).
//   node scripts/contact-sheet.mjs <out.png> <cols> <thumbPx> [--contain] <file...>
// Default crops square thumbnails; --contain shows each whole image in a tall cell.
import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import { resolve, basename } from 'node:path'
import { writeFileSync } from 'node:fs'

const [out, cols = '6', px = '180', ...rest] = process.argv.slice(2)
const contain = rest[0] === '--contain'
const files = contain ? rest.slice(1) : rest
const h = contain ? Math.round(+px * 2.2) : +px
const cells = files.map((f) => `<figure><img src="${pathToFileURL(resolve(f)).href}"><figcaption>${basename(f).replace(/\.\w+$/, '')}</figcaption></figure>`).join('')
const html = `<html><body style="margin:0;padding:8px;background:#fff;font:11px system-ui;display:grid;grid-template-columns:repeat(${cols},${px}px);gap:8px">
<style>figure{margin:0}img{width:${px}px;height:${h}px;object-fit:${contain ? 'contain' : 'cover'};object-position:top;display:block;background:#f3f3f3}figcaption{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}</style>${cells}</body></html>`
const tmp = out.replace(/\.png$/, '.html')
writeFileSync(tmp, html)
const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: +cols * (+px + 8) + 16, height: 400 } })
await p.goto(pathToFileURL(resolve(tmp)).href, { waitUntil: 'load' })
await p.screenshot({ path: out, fullPage: true })
await b.close()
console.log('wrote', out, files.length, 'images')
