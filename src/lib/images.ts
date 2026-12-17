/**
 * Registry of imported images so data files can reference them by path and Astro can optimise them
 * (AVIF/WebP srcset):
 * - src/assets/live/**     written by the importer ("live/guides/turkiye.webp")
 * - src/assets/banners/**  the design team's homepage banner art ("banners/end-year-ar-phone.webp")
 */
import type { ImageMetadata } from 'astro'

const files = {
  ...import.meta.glob<{ default: ImageMetadata }>('/src/assets/live/**/*.{webp,png,jpg,jpeg,svg}', { eager: true }),
  ...import.meta.glob<{ default: ImageMetadata }>('/src/assets/banners/**/*.{webp,png,jpg,jpeg}', { eager: true }),
}

const byPath = new Map<string, ImageMetadata>()
for (const [k, v] of Object.entries(files)) byPath.set(k.replace('/src/assets/', ''), v.default)

/** "live/guides/turkiye.webp" → ImageMetadata (or undefined if the file isn't there). */
export function liveImage(path: string | null | undefined): ImageMetadata | undefined {
  if (!path) return undefined
  return byPath.get(path.replace(/^\/?(src\/assets\/)?/, ''))
}
