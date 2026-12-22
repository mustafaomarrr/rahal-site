#!/usr/bin/env node
// Local server for the arrival system: the API and the dashboard, no install needed.
//   node arrival/dev-server.js            -> http://localhost:8788/arrival
//   ARRIVAL_STATE_FILE=/tmp/arrival.json node arrival/dev-server.js   (keeps state on disk)
import http from 'node:http'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { createService } from './service.js'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public')
const service = createService({ env: process.env })
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' }

http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`)
  if (url.pathname.startsWith('/api/arrival')) {
    const chunks = []
    for await (const c of req) chunks.push(c)
    const body = chunks.length ? Buffer.concat(chunks) : undefined
    const out = await service.handle(new Request(url, { method: req.method, headers: req.headers, body: req.method === 'GET' ? undefined : body }))
    res.writeHead(out.status, Object.fromEntries(out.headers))
    return res.end(Buffer.from(await out.arrayBuffer()))
  }
  let file = url.pathname === '/arrival' || url.pathname === '/arrival/' ? '/arrival/index.html' : url.pathname
  file = path.join(root, path.normalize(file).replace(/^(\.\.[/\\])+/, ''))
  if (!file.startsWith(root)) { res.writeHead(403); return res.end() }
  try {
    const data = await readFile(file)
    res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' })
    res.end(data)
  } catch { res.writeHead(404); res.end('not found') }
}).listen(process.env.PORT || 8788, () => console.log(`Arrival dashboard: http://localhost:${process.env.PORT || 8788}/arrival`))
