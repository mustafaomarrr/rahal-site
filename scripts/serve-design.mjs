/**
 * Static server for the design boards (no dependencies).
 *   node scripts/serve-design.mjs [port=4400]
 * Serves the repo root on 127.0.0.1 so boards can load src/assets/live/* by relative path.
 * Open http://127.0.0.1:4400/design/boards/
 */
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { resolve, join, extname, sep } from 'node:path'
const root = resolve('.')
const port = +(process.argv[2] ?? 4400)
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.json': 'application/json', '.woff2': 'font/woff2', '.md': 'text/plain; charset=utf-8' }
createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname)
    let file = resolve(join(root, p))
    if (!file.startsWith(root + sep) && file !== root) { res.writeHead(403).end(); return }
    if ((await stat(file)).isDirectory()) file = join(file, 'index.html')
    res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-store' })
    res.end(await readFile(file))
  } catch { res.writeHead(404).end('not found') }
}).listen(port, '127.0.0.1', () => console.log(`design boards: http://127.0.0.1:${port}/design/boards/`))
