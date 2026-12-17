/**
 * Travel guide globe (Dec 17 2026): a flat dotted Earth on a canvas (orthographic projection, no library),
 * with one HTML button per guide on top so pins stay real, focusable links to a preview card.
 *
 *  - Drag to turn (mouse: both ways; touch: sideways, so the page still scrolls), pinch or ctrl/⌘ + wheel
 *    (a trackpad pinch) to zoom, + / − / reset buttons, arrow keys when the globe has focus.
 *  - A pin opens the preview card, the globe turns to it and a route line draws from Baghdad.
 *  - Region chips turn the globe to a region and dim the pins outside it.
 *  - One hero moment on load: the globe turns from the west to Baghdad. Reduced motion: no turning, no drawing.
 *
 * Markup: [data-globe] holds canvas[data-globe-canvas], button.pin[data-slug][data-lat][data-lon][data-region],
 * [data-globe-home], buttons [data-globe-zoom="in|out"] and [data-globe-reset], chips [data-globe-region] with
 * data-lon/data-lat, the card [data-globe-card] with [data-globe-card-body], prev/next/close buttons, one
 * template[data-card="slug"] per guide, and script[data-globe-dots] (flat [lat, lon, …] land points).
 */
const root = document.querySelector<HTMLElement>('[data-globe]')

if (root) init(root)

function init(root: HTMLElement) {
  const canvas = root.querySelector<HTMLCanvasElement>('canvas[data-globe-canvas]')
  const ctx = canvas?.getContext('2d')
  const stage = root.querySelector<HTMLElement>('[data-globe-stage]')
  if (!canvas || !ctx || !stage) return

  const rad = Math.PI / 180
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const dotsEl = root.querySelector<HTMLScriptElement>('script[data-globe-dots]')
  const flat: number[] = dotsEl ? JSON.parse(dotsEl.textContent ?? '[]') : []
  // Precompute each land point as a unit vector.
  const n = flat.length / 2
  const vx = new Float32Array(n)
  const vy = new Float32Array(n)
  const vz = new Float32Array(n)
  for (let i = 0; i < n; i++) {
    const la = flat[i * 2] * rad
    const lo = flat[i * 2 + 1] * rad
    vx[i] = Math.cos(la) * Math.sin(lo)
    vy[i] = Math.sin(la)
    vz[i] = Math.cos(la) * Math.cos(lo)
  }

  const home = { lat: Number(root.dataset.homeLat ?? 33.3), lon: Number(root.dataset.homeLon ?? 44.4) }
  const homeView = { lon: home.lon, lat: 26 }
  const pins = [...root.querySelectorAll<HTMLButtonElement>('button.pin')].map((el) => ({ el, slug: el.dataset.slug ?? '', lat: Number(el.dataset.lat), lon: Number(el.dataset.lon), region: el.dataset.region ?? '' }))
  const homeEl = root.querySelector<HTMLElement>('[data-globe-home]')
  const card = root.querySelector<HTMLElement>('[data-globe-card]')
  const cardBody = root.querySelector<HTMLElement>('[data-globe-card-body]')
  const chips = [...root.querySelectorAll<HTMLButtonElement>('[data-globe-region]')]

  // View state.
  let lon0 = reduce ? homeView.lon : homeView.lon - 70
  let lat0 = homeView.lat
  let zoom = 1
  let W = 0
  let H = 0
  let dpr = 1
  let selected: (typeof pins)[number] | null = null
  let arcT = 0
  let region = 'all'

  // ── Projection ────────────────────────────────────────────────────────
  const radius = () => Math.min(W, H) * 0.46 * zoom
  function project(lat: number, lon: number): [number, number, number] {
    const p = lat * rad
    const l = (lon - lon0) * rad
    const p0 = lat0 * rad
    const cosc = Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l)
    const x = Math.cos(p) * Math.sin(l)
    const y = Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l)
    const R = radius()
    return [W / 2 + R * x, H / 2 - R * y, cosc]
  }

  // ── Drawing ───────────────────────────────────────────────────────────
  const css = getComputedStyle(root)
  const col = (name: string, fallback: string) => css.getPropertyValue(name).trim() || fallback
  const C = { sphere: col('--globe-sphere', '#0f4a37'), rim: col('--globe-rim', '#296150'), dot: col('--globe-dot', '#E5FFE4'), arc: col('--globe-arc', '#00FF99') }

  function draw() {
    const R = radius()
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx!.clearRect(0, 0, W, H)
    // Sphere: one flat fill and a thin rim.
    ctx!.beginPath()
    ctx!.arc(W / 2, H / 2, R, 0, Math.PI * 2)
    ctx!.fillStyle = C.sphere
    ctx!.fill()
    ctx!.lineWidth = 1
    ctx!.strokeStyle = C.rim
    ctx!.stroke()

    // Land dots, front half only; dots near the edge are fainter (four flat steps, no gradient).
    const p0 = lat0 * rad
    const l0 = lon0 * rad
    const sp = Math.sin(p0)
    const cp = Math.cos(p0)
    const sl = Math.sin(l0)
    const cl = Math.cos(l0)
    const r = Math.max(0.8, R * 0.0072)
    const buckets: number[][] = [[], [], [], []]
    for (let i = 0; i < n; i++) {
      // Rotate by -lon0 around Y, then by lat0 around X.
      const x1 = vx[i] * cl - vz[i] * sl
      const z1 = vx[i] * sl + vz[i] * cl
      const y2 = vy[i] * cp - z1 * sp
      const z2 = vy[i] * sp + z1 * cp
      if (z2 <= 0.02) continue
      const sx = W / 2 + R * x1
      const sy = H / 2 - R * y2
      if (sx < -4 || sx > W + 4 || sy < -4 || sy > H + 4) continue
      buckets[z2 > 0.6 ? 3 : z2 > 0.35 ? 2 : z2 > 0.15 ? 1 : 0].push(sx, sy)
    }
    ctx!.fillStyle = C.dot
    const alphas = [0.16, 0.28, 0.42, 0.58]
    buckets.forEach((b, k) => {
      ctx!.globalAlpha = alphas[k]
      ctx!.beginPath()
      for (let i = 0; i < b.length; i += 2) {
        ctx!.moveTo(b[i] + r, b[i + 1])
        ctx!.arc(b[i], b[i + 1], r, 0, Math.PI * 2)
      }
      ctx!.fill()
    })
    ctx!.globalAlpha = 1

    // Route from Baghdad to the selected guide (great circle), drawn in as arcT goes 0 → 1.
    if (selected && arcT > 0) {
      const a = toVec(home.lat, home.lon)
      const b = toVec(selected.lat, selected.lon)
      const omega = Math.acos(Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])))
      const steps = 64
      ctx!.lineWidth = 2.5
      ctx!.lineCap = 'round'
      ctx!.strokeStyle = C.arc
      ctx!.beginPath()
      let pen = false
      for (let s = 0; s <= steps * arcT; s++) {
        const t = s / steps
        const v = slerp(a, b, omega, t)
        // Lift the middle of the route a little off the surface so it reads as a flight.
        const lift = 1 + 0.12 * Math.sin(Math.PI * t) * Math.min(1, omega / 1.2)
        const [lat, lon] = toLatLon(v)
        const [x, y, c] = project(lat, lon)
        const X = W / 2 + (x - W / 2) * lift
        const Y = H / 2 + (y - H / 2) * lift
        if (c > -0.05) {
          if (pen) ctx!.lineTo(X, Y)
          else ctx!.moveTo(X, Y)
          pen = true
        } else pen = false
      }
      ctx!.stroke()
    }

    placePins()
  }

  function toVec(lat: number, lon: number): [number, number, number] {
    return [Math.cos(lat * rad) * Math.sin(lon * rad), Math.sin(lat * rad), Math.cos(lat * rad) * Math.cos(lon * rad)]
  }
  function toLatLon(v: [number, number, number]): [number, number] {
    return [Math.asin(Math.max(-1, Math.min(1, v[1]))) / rad, Math.atan2(v[0], v[2]) / rad]
  }
  function slerp(a: number[], b: number[], omega: number, t: number): [number, number, number] {
    if (omega < 1e-4) return [a[0], a[1], a[2]]
    const s = Math.sin(omega)
    const k1 = Math.sin((1 - t) * omega) / s
    const k2 = Math.sin(t * omega) / s
    return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2]
  }

  // Pins are real buttons laid over the canvas. Canvas coordinates are physical pixels, so the buttons are placed
  // with a transform from the stage's top-left corner (left: 0 in CSS), the same in RTL and LTR.
  function placePins() {
    for (const p of pins) {
      const [x, y, c] = project(p.lat, p.lon)
      const show = c > 0.08 && x > -10 && x < W + 10 && y > -10 && y < H + 10
      p.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`
      p.el.classList.toggle('is-back', !show)
      p.el.tabIndex = show ? 0 : -1
      p.el.style.setProperty('--depth', c.toFixed(2))
    }
    if (homeEl) {
      const [x, y, c] = project(home.lat, home.lon)
      homeEl.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`
      homeEl.classList.toggle('is-back', c < 0.05)
    }
    root.classList.toggle('is-zoomed', zoom >= 1.7)
  }

  // ── Frame loop (only while something moves) ──────────────────────────
  type Tween = { from: number[]; to: number[]; start: number; ms: number; set: (v: number[]) => void; ease: (t: number) => number; done?: () => void }
  let tweens: Tween[] = []
  let frame = 0
  let vel = { lon: 0, lat: 0 }
  let dragging = false
  const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
  const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

  function tick(now: number) {
    frame = 0
    tweens = tweens.filter((tw) => {
      const t = Math.min(1, (now - tw.start) / tw.ms)
      const e = tw.ease(t)
      tw.set(tw.from.map((f, i) => f + (tw.to[i] - f) * e))
      if (t >= 1) tw.done?.()
      return t < 1
    })
    if (!dragging && (Math.abs(vel.lon) > 0.01 || Math.abs(vel.lat) > 0.01)) {
      lon0 += vel.lon
      lat0 = clampLat(lat0 + vel.lat)
      vel = { lon: vel.lon * 0.92, lat: vel.lat * 0.92 }
    }
    draw()
    if (tweens.length || (!dragging && (Math.abs(vel.lon) > 0.01 || Math.abs(vel.lat) > 0.01))) request()
  }
  function request() {
    if (!frame) frame = requestAnimationFrame(tick)
  }
  const clampLat = (v: number) => Math.max(-70, Math.min(70, v))
  const clampZoom = (v: number) => Math.max(0.8, Math.min(4, v))

  function flyTo(lon: number, lat: number, z = zoom, ms = 800) {
    vel = { lon: 0, lat: 0 }
    // Shortest way round.
    const d = ((((lon - lon0) % 360) + 540) % 360) - 180
    if (reduce) ms = 0
    const to = [lon0 + d, clampLat(lat), clampZoom(z)]
    if (!ms) {
      ;[lon0, lat0, zoom] = to
      draw()
      return
    }
    tweens = tweens.filter((t) => t.set !== setView)
    tweens.push({ from: [lon0, lat0, zoom], to, start: performance.now(), ms, ease: easeInOut, set: setView })
    request()
  }
  function setView(v: number[]) {
    ;[lon0, lat0, zoom] = v
  }
  function zoomTo(z: number) {
    if (reduce) {
      zoom = clampZoom(z)
      draw()
      return
    }
    tweens.push({ from: [zoom], to: [clampZoom(z)], start: performance.now(), ms: 320, ease: easeOut, set: (v) => (zoom = v[0]) })
    request()
  }

  // ── Size ──────────────────────────────────────────────────────────────
  function resize() {
    const r = stage!.getBoundingClientRect()
    W = r.width
    H = r.height
    dpr = Math.min(2, window.devicePixelRatio || 1)
    canvas!.width = Math.round(W * dpr)
    canvas!.height = Math.round(H * dpr)
    draw()
  }
  new ResizeObserver(resize).observe(stage)

  // ── Pointer: drag to turn, pinch to zoom ──────────────────────────────
  const pointers = new Map<number, { x: number; y: number }>()
  let pinch0 = 0
  let zoom0 = 1
  let last = { x: 0, y: 0, t: 0 }
  stage.addEventListener('pointerdown', (e) => {
    if ((e.target as HTMLElement).closest('button')) return
    stage!.setPointerCapture(e.pointerId)
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
    dragging = true
    vel = { lon: 0, lat: 0 }
    tweens = tweens.filter((t) => t.set !== setView)
    last = { x: e.clientX, y: e.clientY, t: performance.now() }
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()]
      pinch0 = Math.hypot(a.x - b.x, a.y - b.y)
      zoom0 = zoom
    }
    root.classList.add('is-dragging')
  })
  stage.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()]
      zoom = clampZoom((zoom0 * Math.hypot(a.x - b.x, a.y - b.y)) / Math.max(1, pinch0))
      request()
      return
    }
    const R = radius()
    const dx = e.clientX - last.x
    const dy = e.clientY - last.y
    const k = 1 / (R * rad)
    lon0 -= dx * k
    if (e.pointerType === 'mouse') lat0 = clampLat(lat0 + dy * k)
    const now = performance.now()
    const dt = Math.max(1, now - last.t)
    vel = { lon: (-dx * k * 16) / dt, lat: e.pointerType === 'mouse' ? (dy * k * 16) / dt : 0 }
    last = { x: e.clientX, y: e.clientY, t: now }
    request()
  })
  const end = (e: PointerEvent) => {
    pointers.delete(e.pointerId)
    if (pointers.size) return
    dragging = false
    root.classList.remove('is-dragging')
    if (reduce || performance.now() - last.t > 80) vel = { lon: 0, lat: 0 }
    request()
  }
  stage.addEventListener('pointerup', end)
  stage.addEventListener('pointercancel', end)
  stage.addEventListener(
    'wheel',
    (e) => {
      if (!e.ctrlKey && !e.metaKey) return
      e.preventDefault()
      zoom = clampZoom(zoom * Math.exp(-e.deltaY * 0.01))
      request()
    },
    { passive: false },
  )
  stage.addEventListener('keydown', (e) => {
    if (e.target !== stage) return
    const step = 12 / zoom
    const map: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] }
    const m = map[e.key]
    if (m) {
      e.preventDefault()
      flyTo(lon0 + m[0], lat0 + m[1], zoom, 240)
    } else if (e.key === '+' || e.key === '=') zoomTo(zoom * 1.4)
    else if (e.key === '-') zoomTo(zoom / 1.4)
  })

  // ── Controls ──────────────────────────────────────────────────────────
  for (const b of root.querySelectorAll<HTMLButtonElement>('[data-globe-zoom]')) b.addEventListener('click', () => zoomTo(b.dataset.globeZoom === 'in' ? zoom * 1.4 : zoom / 1.4))
  root.querySelector('[data-globe-reset]')?.addEventListener('click', () => {
    setRegion('all')
    close()
    flyTo(homeView.lon, homeView.lat, 1)
  })

  function setRegion(r: string) {
    region = r
    for (const c of chips) c.setAttribute('aria-pressed', String((c.dataset.globeRegion ?? 'all') === r))
    for (const p of pins) p.el.classList.toggle('is-dim', r !== 'all' && p.region !== r)
  }
  for (const c of chips) {
    c.addEventListener('click', () => {
      const r = c.dataset.globeRegion ?? 'all'
      setRegion(r)
      if (selected && r !== 'all' && selected.region !== r) close()
      if (r === 'all') flyTo(homeView.lon, homeView.lat, 1)
      else flyTo(Number(c.dataset.lon), Number(c.dataset.lat), Math.max(zoom, r === 'mideast' || r === 'europe' ? 1.6 : 1.25))
      document.dispatchEvent(new CustomEvent('guide:region', { detail: r }))
    })
  }

  // The page's filters (travel guide v6) turn the globe to a region and dim pins that no longer match.
  document.addEventListener('guide:turn', (e) => {
    const d = (e as CustomEvent<{ region: string; lon?: number; lat?: number }>).detail
    setRegion(d.region)
    if (selected && d.region !== 'all' && selected.region !== d.region) close()
    if (d.region === 'all' || d.lon === undefined || d.lat === undefined) flyTo(homeView.lon, homeView.lat, 1)
    else flyTo(d.lon, d.lat, Math.max(zoom, d.region === 'mideast' || d.region === 'europe' ? 1.6 : 1.25))
  })
  document.addEventListener('guide:match', (e) => {
    const shown = (e as CustomEvent<string[]>).detail
    for (const p of pins) p.el.classList.toggle('is-off', !shown.includes(p.slug))
  })

  // ── Preview card ──────────────────────────────────────────────────────
  function open(p: (typeof pins)[number], focusCard = false) {
    selected = p
    for (const q of pins) q.el.setAttribute('aria-pressed', String(q === p))
    const tpl = root.querySelector<HTMLTemplateElement>(`template[data-card="${p.slug}"]`)
    if (card && cardBody && tpl) {
      cardBody.replaceChildren(tpl.content.cloneNode(true))
      card.hidden = false
      card.classList.remove('is-in')
      void card.offsetWidth
      card.classList.add('is-in')
      document.dispatchEvent(new Event('trips:sync'))
      if (focusCard) cardBody.querySelector<HTMLElement>('a, button')?.focus({ preventScroll: true })
    }
    // Turn so the destination sits a little off-centre, away from the card (the card covers a lower corner
    // of the globe on laptops; on phones it sits below the globe, so the destination is centred).
    const wide = matchMedia('(min-width: 1024px)').matches
    const rtl = getComputedStyle(root).direction === 'rtl'
    const dx = wide ? (rtl ? 1 : -1) * (22 / zoom) : 0
    const dy = wide ? 14 / zoom : 0
    flyTo(p.lon - dx, Math.max(-45, Math.min(55, p.lat - dy)), zoom)
    arcT = 0
    if (reduce) arcT = 1
    else {
      tweens = tweens.filter((t) => t.set !== setArc)
      tweens.push({ from: [0], to: [1], start: performance.now() + 250, ms: 800, ease: easeInOut, set: setArc })
      request()
    }
  }
  function setArc(v: number[]) {
    arcT = Math.max(0, v[0])
  }
  function close() {
    selected = null
    arcT = 0
    for (const q of pins) q.el.setAttribute('aria-pressed', 'false')
    if (card) card.hidden = true
    draw()
  }
  for (const p of pins) p.el.addEventListener('click', () => open(p))
  root.querySelector('[data-globe-close]')?.addEventListener('click', () => {
    const was = selected
    close()
    was?.el.focus({ preventScroll: true })
  })
  const step = (dir: 1 | -1) => {
    const list = pins.filter((p) => region === 'all' || p.region === region)
    if (!list.length) return
    const i = selected ? list.indexOf(selected) : -1
    open(list[(i + dir + list.length) % list.length], true)
  }
  root.querySelector('[data-globe-prev]')?.addEventListener('click', () => step(-1))
  root.querySelector('[data-globe-next]')?.addEventListener('click', () => step(1))
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && selected) close()
  })

  // ── Start: one turn from the west to Baghdad ───────────────────────────
  root.classList.add('is-ready')
  resize()
  if (!reduce) {
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((en) => en.isIntersecting)) return
      io.disconnect()
      tweens.push({ from: [lon0], to: [homeView.lon], start: performance.now(), ms: 800, ease: easeOut, set: (v) => (lon0 = v[0]) })
      request()
    })
    io.observe(stage)
  }
}

export {}
