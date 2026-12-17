/**
 * Icons for vanilla scripts without shipping the whole set (src/lib/icons.ts) to the browser.
 * The page prints only the paths a script needs with <IconPaths names={[...]} />; this reads them.
 * Type-only import, so none of the icon data ends up in the script bundle.
 */
import type { IconName } from './icons'

let paths: Record<string, [d: string, dir: boolean]> | null = null
const load = () => {
  if (paths) return paths
  paths = {}
  document.querySelectorAll<HTMLScriptElement>('script[data-icon-paths]').forEach((s) => {
    try { Object.assign(paths!, JSON.parse(s.textContent || '{}')) } catch { /* ignore a broken block */ }
  })
  return paths
}

/** Same markup as iconSvg() in lib/icons.ts. Empty string when the page didn't print that icon. */
export function iconSvg(name: IconName, cls = 'size-5') {
  const i = load()[name]
  if (!i) return ''
  return `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" focusable="false" class="${cls} shrink-0${i[1] ? ' rtl:-scale-x-100' : ''}"><path d="${i[0]}"/></svg>`
}

/** Bare path data, for scripts that build their own <svg>. */
export const iconPath = (name: IconName) => load()[name]?.[0] ?? ''
