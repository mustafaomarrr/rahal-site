import { ImageIcon, Smartphone } from "lucide-react"
import { cn } from "cn"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { site } from "@/content/site"

/**
 * Real assets only (brief §5):
 * - Brand photos come from assets/brand/<slot>.(jpg|webp|png|avif). Until a file exists, the slot is a
 *   plain labelled placeholder that says what photo it needs.
 * - Destination photos are the imported Rahal guide images (src/assets/live/guides/<slug>-photo.webp),
 *   cropped from the top so the baked "rahal.net" mark and the bottom bar stay out of frame.
 * - App screens are crops of the real screenshots from rahal.net, or a labelled placeholder.
 */

const brandPhotos = import.meta.glob("@brand/*.{jpg,jpeg,png,webp,avif}", { eager: true, import: "default" }) as Record<string, string>
const guidePhotos = import.meta.glob("@live/guides/*-photo.webp", { eager: true, import: "default" }) as Record<string, string>
const appShots = import.meta.glob("@live/app/screen-*.webp", { eager: true, import: "default" }) as Record<string, string>

const find = (map: Record<string, string>, name: string) =>
  Object.entries(map).find(([path]) => path.split("/").pop()?.replace(/\.[a-z]+$/, "") === name)?.[1]

function Placeholder({ label, need, slot, icon: Icon = ImageIcon }: { label: string; need: string; slot: string; icon?: typeof ImageIcon }) {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-1 bg-muted p-4 text-center text-muted-foreground">
      <Icon className="size-5" aria-hidden />
      <span className="text-sm">
        {label}: {need}
      </span>
      <span className="text-xs" dir="ltr">
        {slot}
      </span>
    </div>
  )
}

/** A brand photo slot (assets/brand). */
export function PhotoSlot({ slot, need, alt, ratio = 4 / 3, className }: { slot: string; need: string; alt: string; ratio?: number; className?: string }) {
  const src = find(brandPhotos, slot)
  return (
    <AspectRatio ratio={ratio} className={cn("overflow-hidden rounded-2xl", className)}>
      {src ? <img src={src} alt={alt} className="size-full object-cover" /> : <Placeholder label={site.media.photo} need={need} slot={`assets/brand/${slot}.jpg`} />}
    </AspectRatio>
  )
}

/** Guides whose photo crop still shows a letter of the baked title at the right edge. */
const TITLE_AT_EDGE = new Set(["azerbaijan", "indonesia", "maldives", "mexico", "russia"])

/** An imported Rahal guide photo, cropped from the top. Whole card links carry the name in text. */
export function GuidePhoto({ slug, alt, ratio = 4 / 3, className }: { slug: string; alt: string; ratio?: number; className?: string }) {
  const src = find(guidePhotos, `${slug}-photo`)
  return (
    <AspectRatio ratio={ratio} className={cn("overflow-hidden rounded-2xl bg-muted", className)}>
      {src ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={cn("size-full object-cover object-top", TITLE_AT_EDGE.has(slug) && "origin-top-left scale-[1.18]")}
        />
      ) : (
        <Placeholder label={site.media.photo} need={alt} slot={`guides/${slug}`} />
      )}
    </AspectRatio>
  )
}

/** Named crops of the real app screenshots, in percent of the source (900×1868, phone frame included). */
const CROPS = {
  /** Flights tab: service switch, trip type, from/to, dates, travellers, search button. No offer banner (Q34). */
  "flight-search": { file: "screen-flight-search", x: 3.6, y: 12.6, w: 92.8, h: 44.2 },
  /** Hotels tab: destination, dates, guests, search button. */
  "hotel-search": { file: "screen-hotel-search", x: 3.6, y: 12.6, w: 92.8, h: 30.5 },
} as const

export function AppScreen({ crop, alt, className }: { crop: keyof typeof CROPS; alt: string; className?: string }) {
  const c = CROPS[crop]
  const src = find(appShots, c.file)
  const ratio = (c.w * 900) / (c.h * 1868)
  return (
    <AspectRatio ratio={ratio} className={cn("overflow-hidden rounded-2xl border bg-muted", className)}>
      {src ? (
        <img
          src={src}
          alt={alt}
          className="absolute max-w-none"
          style={{ width: `${(100 / c.w) * 100}%`, left: `${-(c.x / c.w) * 100}%`, top: `${-(c.y / c.h) * 100}%` }}
        />
      ) : (
        <Placeholder label={site.media.screen} need={alt} slot={`app-screens/${crop}`} icon={Smartphone} />
      )}
    </AspectRatio>
  )
}

/** A screen the team still has to supply (assets/app-screens/, Q34). */
export function ScreenSlot({ need, slot, ratio = 9 / 16, className }: { need: string; slot: string; ratio?: number; className?: string }) {
  return (
    <AspectRatio ratio={ratio} className={cn("overflow-hidden rounded-2xl", className)}>
      <Placeholder label={site.media.screen} need={need} slot={`assets/app-screens/${slot}.png`} icon={Smartphone} />
    </AspectRatio>
  )
}
