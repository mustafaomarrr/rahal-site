/**
 * Live hotel map (MapLibre GL, free and open source) with OpenFreeMap tiles built from OpenStreetMap data,
 * credited in the map's attribution. Loaded only when someone opens the map view, so the results page
 * stays light. The price pins are the page's own buttons, moved onto the map as markers, so every pin
 * keeps its click, hover and filter behaviour. If the map can't start (no WebGL, tiles blocked),
 * the pins go back on the flat sample map and nothing breaks.
 */
import { Map as GlMap, Marker, LngLatBounds, setWorkerUrl, type ExpressionSpecification } from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'

const STYLE = 'https://tiles.openfreemap.org/styles/positron'

export type HotelMap = {
  /** Fit the view to these pins (the ones the filters leave). */
  fit: (ids: string[], animate?: boolean) => void
  /** Move the view so this pin sits in the open part of the map. */
  focus: (id: string) => void
  /** Call after the map box changes size. */
  resize: () => void
}

type Opts = {
  box: HTMLElement
  /** Buttons with data-pin (an id) and data-at ([longitude, latitude]). */
  pins: HTMLElement[]
  /** Page language, for place names on the map (ar, en, ckb or ku). */
  lang: string
  /** The map's own labels in the page language. */
  ui: { title: string; marker: string; credit: string; feedback: string }
  reduce: boolean
  /** Extra space at the bottom (the phone card row) and the top (the phone bar), in px. */
  pad: () => { top: number; bottom: number }
  /** A map inside a page that scrolls: the wheel, and one finger on a touch screen, keep scrolling the page. */
  inPage?: boolean
}

/** Place names in the page language, then Latin, then the local name. */
const nameField = (lang: string): ExpressionSpecification => {
  const keys = /^(ckb|ku)/.test(lang) ? ['name:ckb', 'name:ar'] : lang.startsWith('ar') ? ['name:ar'] : ['name:en', 'name:latin']
  return ['coalesce', ...keys.map((k) => ['get', k] as ExpressionSpecification), ['get', 'name']] as ExpressionSpecification
}

export async function mountHotelMap(o: Opts): Promise<HotelMap | null> {
  setWorkerUrl(workerUrl)
  const host = document.createElement('div')
  host.className = 'map-gl'
  // After the phone bar, so its back button stays first in the Tab order.
  const bar = o.box.querySelector('.map-bar')
  if (bar) bar.after(host)
  else o.box.prepend(host)

  const where = new Map<string, [number, number]>()
  for (const p of o.pins) where.set(p.dataset.pin!, JSON.parse(p.dataset.at!) as [number, number])

  let map: GlMap
  try {
    map = new GlMap({
      container: host,
      style: STYLE,
      center: [...where.values()][0],
      zoom: 13,
      minZoom: 9,
      maxZoom: 18,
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
  if (o.inPage) {
    map.scrollZoom.disable()
    if (matchMedia('(pointer: coarse)').matches) map.dragPan.disable()
  }

  const ok = await new Promise<boolean>((done) => {
    // Only a style that can't load counts; a single missing tile doesn't stop the map.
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

  // Names in the page language. Road number signs keep their number: a street name doesn't fit in one.
  const field = nameField(o.lang)
  for (const layer of map.getStyle().layers ?? []) {
    if (layer.type === 'symbol' && JSON.stringify(layer.layout?.['text-field'] ?? '').includes('name')) map.setLayoutProperty(layer.id, 'text-field', field)
  }

  // The flat map's pins become map markers.
  o.box.classList.add('has-gl')
  for (const p of o.pins) {
    p.removeAttribute('style')
    // MapLibre labels every marker "Map marker"; put the pin's own label (hotel and price) back after.
    const label = p.getAttribute('aria-label')
    new Marker({ element: p, anchor: 'center' }).setLngLat(where.get(p.dataset.pin!)!).addTo(map)
    if (label) p.setAttribute('aria-label', label)
  }

  const padding = () => {
    const { top, bottom } = o.pad()
    const side = Math.min(64, o.box.clientWidth * 0.12)
    return { top: top + 48, bottom: bottom + 40, left: side, right: side }
  }
  const api: HotelMap = {
    fit(ids, animate = true) {
      const pts = ids.map((i) => where.get(i)).filter(Boolean) as [number, number][]
      if (!pts.length) return
      const b = pts.reduce((acc, pt) => acc.extend(pt), new LngLatBounds(pts[0], pts[0]))
      map.fitBounds(b, { padding: padding(), maxZoom: o.inPage ? 14.5 : 15, duration: animate && !o.reduce ? 600 : 0 })
    },
    focus(id) {
      const pt = where.get(id)
      if (!pt) return
      const { top, bottom } = o.pad()
      map.easeTo({ center: pt, padding: { top, bottom, left: 0, right: 0 }, duration: o.reduce ? 0 : 450 })
    },
    resize: () => map.resize(),
  }
  return api
}
