/**
 * Registry of imported live images (src/assets/live/**, written by the importer) so data files can
 * reference them by path ("live/guides/turkiye.webp") and Astro can optimise them (AVIF/WebP srcset).
 */
import type { ImageMetadata } from 'astro'

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/live/**/*.{webp,png,jpg,jpeg,svg}', { eager: true })

const byPath = new Map<string, ImageMetadata>()
for (const [k, v] of Object.entries(files)) byPath.set(k.replace('/src/assets/', ''), v.default)

/** "live/guides/turkiye.webp" → ImageMetadata (or undefined if the importer didn't fetch it). */
export function liveImage(path: string | null | undefined): ImageMetadata | undefined {
  if (!path) return undefined
  return byPath.get(path.replace(/^\/?(src\/assets\/)?/, ''))
}
