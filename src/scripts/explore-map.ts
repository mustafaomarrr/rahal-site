/**
 * Explore map for laptops (MapLibre GL with OpenFreeMap tiles from OpenStreetMap, credited on the map).
 * Loaded by explore.ts only at 64rem and up. Shows the picked Iraqi airport, a thin line to every destination
 * the filters leave, and a price pin for each. Pins are buttons: Enter or a click jumps to that card in the list.
 * Returns null when the map can't start (no WebGL, tiles blocked), and the list carries on alone.
 */
import { Map as GlMap, Marker, LngLatBounds, setWorkerUrl, type ExpressionSpecification, type GeoJSONSource } from 'maplibre-gl'
// The map's CSS as a file link added on mount, so phones (which never get the map) don't download it.
import cssUrl from 'maplibre-gl/dist/maplibre-gl.css?url'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'

const STYLE = 'https://tiles.openfreemap.org/styles/positron'
const FOREST = '#003E2B'

export type Pin = { code: string; at: [number, number]; text: string; label: string; on: boolean; cheap: boolean }
export type ExploreMap = {
  update: (origin: [number, number], originLabel: string, pins: Pin[]) => void
  highlight: (code: string | null) => void
  resize: () => void
}
type Opts = {
  box: HTMLElement
  lang: string
  ui: { title: string; marker: string; credit: string; feedback: string }
  reduce: boolean
  onPick: (code: string) => void
  /** A pin is hovered (or left: null), so the list can light up the same card. */
  onHover: (code: string | null) => void
}

/** Place names in the page language, then Latin, then the local name. */
const nameField = (lang: string): ExpressionSpecification => {
  const keys = /^(ckb|ku)/.test(lang) ? ['name:ckb', 'name:ar'] : lang.startsWith('ar') ? ['name:ar'] : ['name:en', 'name:latin']
  return ['coalesce', ...keys.map((k) => ['get', k] as ExpressionSpecification), ['get', 'name']] as ExpressionSpecification
}

export async function mountExploreMap(o: Opts): Promise<ExploreMap | null> {
  setWorkerUrl(workerUrl)
  if (!document.querySelector(`link[href="${cssUrl}"]`)) {
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = cssUrl
    await new Promise<void>((done) => {
      link.onload = link.onerror = () => done()
      document.head.append(link)
    })
  }
  const host = document.createElement('div')
  host.className = 'map-gl'
  const scope = [...o.box.attributes].find((a) => a.name.startsWith('data-astro-cid'))?.name
  if (scope) host.setAttribute(scope, '')
  o.box.append(host)

  let map: GlMap
  try {
    map = new GlMap({
      container: host,
      style: STYLE,
      center: [44.4, 33.3],
      zoom: 2.4,
      minZoom: 1,
      maxZoom: 8,
      renderWorldCopies: false,
      attributionControl: { compact: true },
      dragRotate: false,
      pitchWithRotate: false,
      touchPitch: false,
      fadeDuration: o.reduce ? 0 : 300,
      locale: {
        'Map.Title': o.ui.title,
        'Marker.Title': o.ui.marker,
        'AttributionControl.ToggleAttribution': o.ui.credit,
        'AttributionControl.MapFeedback': o.ui.feedback,
      },
    })
  } catch {
    host.remove()
    return null
  }
  map.touchZoomRotate.disableRotation()
  map.keyboard.disableRotation()

  const ok = await new Promise<boolean>((done) => {
    const fail = () => {
      if (!map.isStyleLoaded()) done(false)
    }
    map.once('load', () => {
      map.off('error', fail)
      done(true)
    })
    map.on('error', fail)
    setTimeout(() => done(map.loaded()), 12000)
  })
  if (!ok) {
    map.remove()
    host.remove()
    return null
  }

  const field = nameField(o.lang)
  for (const layer of map.getStyle().layers ?? []) {
    if (layer.type === 'symbol' && layer.layout?.['text-field']) map.setLayoutProperty(layer.id, 'text-field', field)
  }

  // Routes from the airport: one straight line per destination shown.
  map.addSource('routes', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } })
  map.addLayer({ id: 'routes', type: 'line', source: 'routes', paint: { 'line-color': FOREST, 'line-opacity': 0.28, 'line-width': 1.25, 'line-dasharray': [2, 2] } })
  map.addLayer({
    id: 'route-hot',
    type: 'line',
    source: 'routes',
    filter: ['==', ['get', 'code'], ''],
    paint: { 'line-color': FOREST, 'line-opacity': 0.9, 'line-width': 2.5 },
  })

  const originEl = document.createElement('div')
  originEl.className = 'ex-origin'
  originEl.setAttribute('role', 'img')
  if (scope) originEl.setAttribute(scope, '')
  const origin = new Marker({ element: originEl, anchor: 'center' }).setLngLat([44.23, 33.26]).addTo(map)

  const pins = new Map<string, { el: HTMLButtonElement; marker: Marker }>()
  let last: Pin[] = []
  let lastOrigin: [number, number] = [44.23, 33.26]
  let lastKey = ''
  let firstFit = true

  function update(at: [number, number], originLabel: string, list: Pin[]) {
    last = list
    lastOrigin = at
    origin.setLngLat(at)
    originEl.setAttribute('aria-label', originLabel)
    for (const p of list) {
      let pin = pins.get(p.code)
      if (!pin) {
        const el = document.createElement('button')
        el.type = 'button'
        el.className = 'ex-pin tabular-nums'
        // The list is the keyboard path; pins are for pointers only, so they stay out of the Tab order.
        el.tabIndex = -1
        if (scope) el.setAttribute(scope, '')
        el.addEventListener('click', () => o.onPick(p.code))
        el.addEventListener('pointerenter', () => o.onHover(p.code))
        el.addEventListener('pointerleave', () => o.onHover(null))
        const marker = new Marker({ element: el, anchor: 'center' }).setLngLat(p.at).addTo(map)
        pin = { el, marker }
        pins.set(p.code, pin)
      }
      pin.el.textContent = p.text
      // MapLibre labels every marker "Map marker"; the pin's own label (city and fare) goes back on after.
      pin.el.setAttribute('aria-label', p.label)
      pin.el.hidden = !p.on
      pin.el.classList.toggle('is-cheap', p.cheap)
    }
    const shown = list.filter((p) => p.on)
    ;(map.getSource('routes') as GeoJSONSource).setData({
      type: 'FeatureCollection',
      features: shown.map((p) => ({ type: 'Feature', properties: { code: p.code }, geometry: { type: 'LineString', coordinates: [at, p.at] } })),
    })
    // The list comes in price order: keep the pins in that reading order too, cheapest first.
    for (const p of shown) {
      const el = pins.get(p.code)!.el
      el.parentElement?.append(el)
    }

    // Refit only when the set of destinations or the airport changes.
    const key = `${at.join()}|${shown.map((p) => p.code).sort().join()}`
    if (key !== lastKey) {
      lastKey = key
      fit(!firstFit)
      firstFit = false
    }
  }

  function fit(animate = true) {
    const b = new LngLatBounds(lastOrigin, lastOrigin)
    for (const p of last) if (p.on) b.extend(p.at)
    map.fitBounds(b, { padding: { top: 56, bottom: 56, left: 64, right: 64 }, maxZoom: 5, duration: animate && !o.reduce ? 600 : 0 })
  }

  function highlight(code: string | null) {
    for (const [c, p] of pins) p.el.classList.toggle('is-hot', c === code)
    map.setFilter('route-hot', ['==', ['get', 'code'], code ?? ''])
  }

  return {
    update,
    highlight,
    resize: () => {
      map.resize()
      fit(false)
    },
  }
}
