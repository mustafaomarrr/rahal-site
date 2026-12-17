/**
 * Travel guide globe v2 (Dec 17 2026): the user's earth map on a WebGL sphere, no library.
 *
 *  - The sphere is drawn per pixel in a fragment shader (orthographic view), so the map stays sharp at any size.
 *    Ocean white is tinted mint; a light limb shade gives depth.
 *  - Routes from Baghdad to each city are drawn on a 2D canvas on top; the active one is volt.
 *  - Pins are real buttons placed over the canvas; pins on the back of the globe are hidden.
 *  - Hover (fine pointer, laptops) opens a card beside the pin; a tap or Enter opens it (a bottom sheet on phones).
 *  - Drag to spin (mouse: both ways; touch: sideways so the page still scrolls), arrow keys when focused.
 *  - Idle: a slow sway around Baghdad. It pauses while the pointer is over the globe, a card is open, the globe
 *    is off screen or the tab is hidden. Reduced motion: no sway, no inertia.
 *
 * Markup (GuideGlobe.astro): [data-gg] with data-home-lat/lon and data-texture, canvas[data-gg-earth],
 * canvas[data-gg-routes], [data-gg-home], button[data-gg-pin][data-lat][data-lon], [data-gg-card] with
 * [data-gg-body] and [data-gg-close], one template[data-gg-tpl] per city.
 */
const root = document.querySelector<HTMLElement>('[data-gg]')
if (root) init(root)

const VERT = `#version 300 es
in vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }`

const FRAG = `#version 300 es
precision highp float;
uniform sampler2D tex;
uniform vec2 res;     // canvas size in device pixels
uniform float R;      // sphere radius in device pixels
uniform mat3 rot;     // view -> world
uniform float D;      // camera distance in sphere radii (perspective: the middle is magnified, like the design)
out vec4 o;
const float PI = 3.141592653589793;
void main() {
  vec2 q = (gl_FragCoord.xy - res * 0.5) / R;
  float r = length(q);
  float edge = 1.0 - smoothstep(1.0 - 1.5 / R, 1.0, r);
  if (edge <= 0.0) { o = vec4(0.0); return; }
  // Ray from a camera at (0, 0, D) through this pixel, hitting the unit sphere.
  vec3 dir = normalize(vec3(q * inversesqrt(D * D - 1.0), -1.0));
  float b = D * dir.z;
  float t = -b - sqrt(max(0.0, b * b - (D * D - 1.0)));
  vec3 p = vec3(0.0, 0.0, D) + t * dir;
  float z = clamp((p.z - 1.0 / D) / (1.0 - 1.0 / D), 0.0, 1.0);
  vec3 w = rot * p;
  float lat = asin(clamp(w.y, -1.0, 1.0));
  float lon = atan(w.x, w.z);
  vec2 uv = vec2(lon / (2.0 * PI) + 0.5, 0.5 - lat / PI);
  // Seam-free mip selection across the antimeridian (Tarini's trick).
  float u2 = fract(uv.x + 0.5) - 0.5;
  vec2 dx1 = dFdx(uv), dy1 = dFdy(uv);
  vec2 dx2 = vec2(dFdx(u2), dx1.y), dy2 = vec2(dFdy(u2), dy1.y);
  bool second = abs(dx2.x) + abs(dy2.x) < abs(dx1.x) + abs(dy1.x) - 1e-6;
  vec3 c = textureGrad(tex, uv, second ? dx2 : dx1, second ? dy2 : dy1).rgb;
  c *= 0.88 + 0.12 * sqrt(z);
  // Thin forest rim.
  float rim = smoothstep(1.0 - 3.0 / R, 1.0 - 1.0 / R, r);
  c = mix(c, vec3(0.0, 0.243, 0.169), rim * 0.25);
  o = vec4(c * edge, edge);
}`

function init(root: HTMLElement) {
  const stage = root.querySelector<HTMLElement>('[data-gg-stage]')
  const earth = root.querySelector<HTMLCanvasElement>('[data-gg-earth]')
  const routes = root.querySelector<HTMLCanvasElement>('[data-gg-routes]')
  const card = root.querySelector<HTMLElement>('[data-gg-card]')
  const body = root.querySelector<HTMLElement>('[data-gg-body]')
  if (!stage || !earth || !routes || !card || !body) return
  const ctx = routes.getContext('2d')
  if (!ctx) {
    root.hidden = true
    return
  }

  const rad = Math.PI / 180
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const fine = matchMedia('(hover: hover) and (pointer: fine)')
  const wide = matchMedia('(min-width: 64rem)')
  const home = { lat: Number(root.dataset.homeLat), lon: Number(root.dataset.homeLon) }
  const homeView = { lon: home.lon + 10, lat: 30 }
  const homeEl = root.querySelector<HTMLElement>('[data-gg-home]')
  const pins = [...root.querySelectorAll<HTMLButtonElement>('[data-gg-pin]')].map((el) => ({ el, slug: el.dataset.ggPin ?? '', lat: Number(el.dataset.lat), lon: Number(el.dataset.lon), x: 0, y: 0, front: false }))

  let lon0 = reduce ? homeView.lon : homeView.lon - 50
  let lat0 = homeView.lat
  let W = 0
  let dpr = 1
  let active: (typeof pins)[number] | null = null
  let pinned = false
  let texReady = false
  // Camera distance: 2 radii shows a 60° cap with the middle about 1.7× larger than a flat-on globe.
  const CAM = 2
  const LENS = Math.sqrt(CAM * CAM - 1)

  // ── Earth renderer: WebGL2 when it works, a plain canvas otherwise ───
  type Earth = { maxTexture: number; size: (px: number) => number; paint: (M: number[], R: number) => void; load: (img: HTMLImageElement) => void }
  let canvas = earth
  const renderer: Earth = webgl(canvas) ?? cpu((canvas = swapCanvas(canvas)))
  function swapCanvas(c: HTMLCanvasElement) {
    // A canvas that once held a WebGL context can't give a 2D one, so use a fresh copy.
    const n = c.cloneNode(false) as HTMLCanvasElement
    c.replaceWith(n)
    return n
  }

  function webgl(c: HTMLCanvasElement): Earth | null {
    const gl = c.getContext('webgl2', { premultipliedAlpha: true, antialias: false })
    if (!gl) return null
    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      return s
    }
    const prog = gl.createProgram()!
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT))
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null
    gl.useProgram(prog)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'p')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    const U = { D: gl.getUniformLocation(prog, 'D'), res: gl.getUniformLocation(prog, 'res'), R: gl.getUniformLocation(prog, 'R'), rot: gl.getUniformLocation(prog, 'rot') }
    gl.uniform1f(U.D, CAM)
    const tex = gl.createTexture()
    return {
      maxTexture: gl.getParameter(gl.MAX_TEXTURE_SIZE) as number,
      size: (px) => px,
      load(img) {
        gl.bindTexture(gl.TEXTURE_2D, tex)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
        gl.generateMipmap(gl.TEXTURE_2D)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
        const af = gl.getExtension('EXT_texture_filter_anisotropic')
        if (af) gl.texParameterf(gl.TEXTURE_2D, af.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(af.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))
      },
      paint(M, R) {
        gl.viewport(0, 0, c.width, c.height)
        gl.clearColor(0, 0, 0, 0)
        gl.clear(gl.COLOR_BUFFER_BIT)
        if (!texReady) return
        gl.uniform2f(U.res, c.width, c.height)
        gl.uniform1f(U.R, R)
        gl.uniformMatrix3fv(U.rot, false, M)
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      },
    }
  }

  // Fallback: the same maths per pixel in JS, at a capped size (browsers or devices without WebGL2).
  function cpu(c: HTMLCanvasElement): Earth {
    const g = c.getContext('2d')!
    let src: Uint8ClampedArray | null = null
    let tw = 0
    let th = 0
    let out: ImageData | null = null
    return {
      maxTexture: 2048,
      size: (px) => Math.min(px, 720),
      load(img) {
        tw = 2048
        th = 1024
        const t = document.createElement('canvas')
        t.width = tw
        t.height = th
        const tg = t.getContext('2d')!
        tg.drawImage(img, 0, 0, tw, th)
        src = tg.getImageData(0, 0, tw, th).data
      },
      paint(M, R) {
        const S = c.width
        if (!out || out.width !== S) out = g.createImageData(S, S)
        const d = out.data
        d.fill(0)
        if (src) {
          const h = S / 2
          for (let py = 0; py < S; py++) {
            const qy = -(py + 0.5 - h) / R
            for (let px = 0; px < S; px++) {
              const qx = (px + 0.5 - h) / R
              const r2 = qx * qx + qy * qy
              if (r2 >= 1) continue
              const r = Math.sqrt(r2)
              const edge = Math.min(1, (1 - r) * R / 1.5)
              const dl = Math.hypot(qx / LENS, qy / LENS, 1)
              const dx = qx / LENS / dl
              const dy = qy / LENS / dl
              const dz = -1 / dl
              const bb = CAM * dz
              const t = -bb - Math.sqrt(Math.max(0, bb * bb - (CAM * CAM - 1)))
              const vx = t * dx
              const vy = t * dy
              const vz = CAM + t * dz
              const z = Math.min(1, Math.max(0, (vz - 1 / CAM) / (1 - 1 / CAM)))
              const wx = M[0] * vx + M[3] * vy + M[6] * vz
              const wy = M[1] * vx + M[4] * vy + M[7] * vz
              const wz = M[2] * vx + M[5] * vy + M[8] * vz
              const u = Math.atan2(wx, wz) / (2 * Math.PI) + 0.5
              const v = 0.5 - Math.asin(Math.max(-1, Math.min(1, wy))) / Math.PI
              const si = ((Math.min(th - 1, (v * th) | 0) * tw + (((u * tw) | 0) % tw)) * 4)
              const shade = (0.88 + 0.12 * Math.sqrt(z)) * edge
              const o = (py * S + px) * 4
              d[o] = src[si] * shade
              d[o + 1] = src[si + 1] * shade
              d[o + 2] = src[si + 2] * shade
              d[o + 3] = 255 * edge
            }
          }
        }
        g.putImageData(out, 0, 0)
      },
    }
  }

  // His 8K earth map in three sizes: a light one paints first, then the sharp one replaces it.
  // Phones and the plain canvas stop at 4096 / 2048 to save memory.
  const base = root.dataset.texture ?? '/globe/earth'
  const big = renderer.maxTexture >= 8192 && Math.min(screen.width, screen.height) >= 700 ? 8192 : renderer.maxTexture >= 4096 ? 4096 : 2048
  const fetchTexture = (size: number, then?: () => void) => {
    const img = new Image()
    img.decoding = 'async'
    img.onload = () => {
      renderer.load(img)
      texReady = true
      root.classList.add('is-ready')
      request()
      then?.()
    }
    img.src = `${base}-${size}.webp`
  }
  fetchTexture(2048, big > 2048 ? () => fetchTexture(big) : undefined)

  // ── Projection ───────────────────────────────────────────────────────
  const radius = () => W * 0.47
  // world = Ry(lon0) · Rx(-lat0) · view, column-major for WebGL.
  function matrix(): number[] {
    const cb = Math.cos(lon0 * rad)
    const sb = Math.sin(lon0 * rad)
    const ca = Math.cos(-lat0 * rad)
    const sa = Math.sin(-lat0 * rad)
    return [cb, 0, -sb, sb * sa, ca, cb * sa, sb * ca, -sa, cb * ca]
  }
  const toVec = (lat: number, lon: number) => [Math.cos(lat * rad) * Math.sin(lon * rad), Math.sin(lat * rad), Math.cos(lat * rad) * Math.cos(lon * rad)]
  // view = Mᵀ · world → CSS pixels in the stage (perspective from the camera), plus depth: > 0 faces the camera.
  function project(w: number[], M: number[]): [number, number, number] {
    const x = M[0] * w[0] + M[1] * w[1] + M[2] * w[2]
    const y = M[3] * w[0] + M[4] * w[1] + M[5] * w[2]
    const z = M[6] * w[0] + M[7] * w[1] + M[8] * w[2]
    const k = (radius() * LENS) / (CAM - z)
    return [W / 2 + k * x, W / 2 - k * y, z - 1 / CAM]
  }

  // ── Drawing ──────────────────────────────────────────────────────────
  function draw() {
    const M = matrix()
    renderer.paint(M, radius() * (canvas.width / W || dpr))

    // Routes: a great-circle arc from Baghdad to each city, lifted off the surface, front side only.
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx!.clearRect(0, 0, W, W)
    if (texReady) {
      const a = toVec(home.lat, home.lon)
      const order = active ? [...pins.filter((p) => p !== active), active] : pins
      for (const p of order) {
        const b = toVec(p.lat, p.lon)
        // A route whose city has rolled behind the globe would end in mid-air, so skip it.
        if (project(b, M)[2] <= 0.06) continue
        const omega = Math.acos(Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])))
        const on = p === active
        ctx!.lineWidth = on ? 3.5 : 1.5
        ctx!.lineCap = 'round'
        ctx!.strokeStyle = on ? '#00FF99' : 'rgba(0, 62, 43, 0.75)'
        ctx!.beginPath()
        let pen = false
        const steps = 48
        for (let s = 0; s <= steps; s++) {
          const t = s / steps
          const k1 = Math.sin((1 - t) * omega) / Math.sin(omega)
          const k2 = Math.sin(t * omega) / Math.sin(omega)
          const lift = 1 + 0.08 * Math.sin(Math.PI * t) * Math.min(1, omega / 0.9)
          const v = [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2]
          const z = project(v, M)[2]
          const [X, Y] = project(v.map((c) => c * lift), M)
          if (z > 0.02) {
            if (pen) ctx!.lineTo(X, Y)
            else ctx!.moveTo(X, Y)
            pen = true
          } else pen = false
        }
        ctx!.stroke()
      }
    }

    for (const p of pins) {
      const [x, y, z] = project(toVec(p.lat, p.lon), M)
      p.x = x
      p.y = y
      p.front = texReady && z > 0.06
      p.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`
      p.el.classList.toggle('is-back', !p.front)
      p.el.tabIndex = p.front ? 0 : -1
    }
    if (homeEl) {
      const [x, y, z] = project(toVec(home.lat, home.lon), M)
      homeEl.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`
      homeEl.classList.toggle('is-back', !texReady || z < 0.04)
    }
    declutter()
    if (active && !active.front) close()
    else if (active) place()
  }

  // Close cities (Beirut and Cairo, Baku and Tbilisi) can put their names on top of each other, more so on small
  // screens. Keep the first name that fits and fade the ones it would cover; the pin stays, and its name comes back
  // on hover, focus or when it is open. Order: open pin, Baghdad, pins matching the filters, then the rest.
  const homePill = homeEl?.querySelector<HTMLElement>('.gg-pill') ?? null
  function declutter() {
    const taken: DOMRect[] = []
    if (homePill && homeEl && !homeEl.classList.contains('is-back')) taken.push(homePill.getBoundingClientRect())
    const rank = (p: (typeof pins)[number]) => (p === active ? 0 : p.el.classList.contains('is-off') ? 2 : 1)
    const order = [...pins].sort((a, b) => rank(a) - rank(b))
    for (const p of order) {
      const pill = p.el.querySelector<HTMLElement>('.gg-pill')
      if (!pill || !p.front) {
        p.el.classList.remove('is-crowded')
        continue
      }
      const r = pill.getBoundingClientRect()
      const hit = taken.some((t) => r.left < t.right - 2 && r.right > t.left + 2 && r.top < t.bottom - 2 && r.bottom > t.top + 2)
      const keep = !hit || p === active
      p.el.classList.toggle('is-crowded', !keep)
      if (keep) taken.push(r)
    }
  }

  // ── Frame loop ───────────────────────────────────────────────────────
  type Tween = { from: number[]; to: number[]; start: number; ms: number; set: (v: number[]) => void }
  let tweens: Tween[] = []
  let frame = 0
  let vel = 0
  let velLat = 0
  let dragging = false
  let hovering = false
  let visible = true
  let lastInput = performance.now()
  let swayT0 = 0
  let wake = 0
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
  const swaying = () => !reduce && texReady && !dragging && !hovering && !active && visible && !document.hidden && !tweens.length && performance.now() - lastInput > 5000

  function tick(now: number) {
    frame = 0
    tweens = tweens.filter((tw) => {
      const t = Math.min(1, Math.max(0, (now - tw.start) / tw.ms))
      tw.set(tw.from.map((f, i) => f + (tw.to[i] - f) * ease(t)))
      return t < 1
    })
    const coasting = !dragging && (Math.abs(vel) > 0.005 || Math.abs(velLat) > 0.005)
    if (coasting) {
      lon0 += vel
      lat0 = clampLat(lat0 + velLat)
      vel *= 0.93
      velLat *= 0.93
      lastInput = now
    }
    let more = tweens.length > 0 || coasting
    if (swaying()) {
      // Back to Baghdad first, then sway ±10° around it, once every 24 s.
      const d = ((((homeView.lon - lon0) % 360) + 540) % 360) - 180
      if (!swayT0 && (Math.abs(d) > 0.5 || Math.abs(lat0 - homeView.lat) > 0.5)) flyTo(homeView.lon, homeView.lat, 1400)
      else {
        if (!swayT0) swayT0 = now
        lon0 = homeView.lon + 10 * Math.sin(((now - swayT0) / 24000) * Math.PI * 2)
      }
      more = true
    } else if (swayT0 && (dragging || active || hovering)) swayT0 = 0
    draw()
    if (more) request()
    else {
      clearTimeout(wake)
      wake = window.setTimeout(() => swaying() && request(), 5200)
    }
  }
  function request() {
    if (!frame) frame = requestAnimationFrame(tick)
  }
  const clampLat = (v: number) => Math.max(-60, Math.min(70, v))
  function flyTo(lon: number, lat: number, ms = 800) {
    vel = 0
    velLat = 0
    const d = ((((lon - lon0) % 360) + 540) % 360) - 180
    const to = [lon0 + d, clampLat(lat)]
    tweens = []
    if (reduce || !ms) {
      ;[lon0, lat0] = to
      draw()
      return
    }
    tweens.push({ from: [lon0, lat0], to, start: performance.now(), ms, set: (v) => ([lon0, lat0] = v) })
    request()
  }

  // ── Size ─────────────────────────────────────────────────────────────
  function resize() {
    W = stage!.getBoundingClientRect().width
    dpr = Math.min(2, window.devicePixelRatio || 1)
    const px = Math.round(W * dpr)
    routes!.width = routes!.height = px
    canvas.width = canvas.height = renderer.size(px)
    draw()
  }
  new ResizeObserver(resize).observe(stage)
  new IntersectionObserver((en) => {
    visible = en.some((e) => e.isIntersecting)
    if (visible) request()
  }).observe(stage)
  document.addEventListener('visibilitychange', () => !document.hidden && request())

  // ── Drag ─────────────────────────────────────────────────────────────
  let last = { x: 0, y: 0, t: 0 }
  stage.addEventListener('pointerdown', (e) => {
    if ((e.target as HTMLElement).closest('button')) return
    stage!.setPointerCapture(e.pointerId)
    dragging = true
    vel = velLat = 0
    tweens = []
    last = { x: e.clientX, y: e.clientY, t: performance.now() }
    root.classList.add('is-dragging')
  })
  stage.addEventListener('pointermove', (e) => {
    if (!dragging) return
    const k = (CAM - 1) / (radius() * LENS * rad)
    const dx = e.clientX - last.x
    const dy = e.clientY - last.y
    lon0 -= dx * k
    if (e.pointerType === 'mouse') lat0 = clampLat(lat0 + dy * k)
    const now = performance.now()
    const dt = Math.max(1, now - last.t)
    vel = reduce ? 0 : (-dx * k * 16) / dt
    velLat = reduce || e.pointerType !== 'mouse' ? 0 : (dy * k * 16) / dt
    last = { x: e.clientX, y: e.clientY, t: now }
    lastInput = now
    request()
  })
  const end = () => {
    if (!dragging) return
    dragging = false
    root.classList.remove('is-dragging')
    if (performance.now() - last.t > 80) vel = velLat = 0
    lastInput = performance.now()
    request()
  }
  stage.addEventListener('pointerup', end)
  stage.addEventListener('pointercancel', end)
  stage.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') hovering = true
  })
  stage.addEventListener('pointerleave', () => {
    hovering = false
    lastInput = performance.now()
    request()
  })
  stage.addEventListener('keydown', (e) => {
    if (e.target !== stage) return
    const m: Record<string, [number, number]> = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, 10], ArrowDown: [0, -10] }
    const d = m[e.key]
    if (!d) return
    e.preventDefault()
    lastInput = performance.now()
    flyTo(lon0 + d[0], lat0 + d[1], 260)
  })

  // ── Card ─────────────────────────────────────────────────────────────
  const asSheet = () => !(fine.matches && wide.matches)
  let hideTimer = 0
  function open(p: (typeof pins)[number], how: 'hover' | 'pin') {
    clearTimeout(hideTimer)
    if (how === 'pin') pinned = true
    if (active === p) return
    active = p
    for (const q of pins) q.el.setAttribute('aria-expanded', String(q === p))
    const tpl = root.querySelector<HTMLTemplateElement>(`template[data-gg-tpl="${p.slug}"]`)
    if (tpl) body!.replaceChildren(tpl.content.cloneNode(true))
    card!.hidden = false
    card!.classList.remove('is-in')
    void card!.offsetWidth
    card!.classList.add('is-in')
    draw()
  }
  function close() {
    clearTimeout(hideTimer)
    if (!active) return
    active = null
    pinned = false
    for (const q of pins) q.el.setAttribute('aria-expanded', 'false')
    card!.hidden = true
    lastInput = performance.now()
    draw()
    request()
  }
  // Laptops: the card sits above the pin (below it when the pin is high), inside the globe's box.
  function place() {
    if (!active || card!.hidden) return
    if (asSheet()) {
      card!.style.left = ''
      card!.style.top = ''
      return
    }
    const box = root.getBoundingClientRect()
    const st = stage!.getBoundingClientRect()
    const cw = card!.offsetWidth
    const ch = card!.offsetHeight
    const px = st.left - box.left + active.x
    const py = st.top - box.top + active.y
    const left = Math.max(0, Math.min(box.width - cw, px - cw / 2))
    // Above the pin when it fits under the site header (the card may rise past the globe's top), else below.
    const above = py - 40 - ch
    const top = box.top + above >= 68 ? above : py + 30
    card!.style.left = `${left}px`
    card!.style.top = `${top}px`
  }

  for (const p of pins) {
    p.el.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse' && !asSheet() && !pinned) open(p, 'hover')
    })
    p.el.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse' && !pinned) hideTimer = window.setTimeout(close, 280)
    })
    p.el.addEventListener('focus', () => {
      if (!asSheet() && !pinned && p.el.matches(':focus-visible')) open(p, 'hover')
    })
    p.el.addEventListener('click', () => {
      if (active === p && pinned) return close()
      if (active !== p) close()
      open(p, 'pin')
      if (asSheet()) card!.querySelector<HTMLElement>('a')?.focus({ preventScroll: true })
    })
  }
  card.addEventListener('pointerenter', () => clearTimeout(hideTimer))
  card.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse' && !pinned) hideTimer = window.setTimeout(close, 280)
  })
  root.querySelector('[data-gg-close]')?.addEventListener('click', () => {
    const was = active
    close()
    was?.el.focus({ preventScroll: true })
  })
  document.addEventListener('pointerdown', (e) => {
    const t = e.target as HTMLElement
    if (active && !card.contains(t) && !t.closest?.('[data-gg-pin]')) close()
  })
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !active) return
    const was = active
    close()
    was.el.focus({ preventScroll: true })
  })
  root.addEventListener('focusout', (e) => {
    const to = e.relatedTarget as Node | null
    if (active && !pinned && (!to || !root.contains(to))) close()
  })

  // The page's filters dim pins that no longer match.
  document.addEventListener('guide:match', (e) => {
    const shown = (e as CustomEvent<string[]>).detail
    for (const p of pins) p.el.classList.toggle('is-off', !shown.includes(p.slug))
  })

  // ── Start: one turn from the west to Baghdad ─────────────────────────
  resize()
  if (!reduce) tweens.push({ from: [lon0], to: [homeView.lon], start: performance.now() + 300, ms: 1600, set: (v) => (lon0 = v[0]) })
  request()
}

export {}
