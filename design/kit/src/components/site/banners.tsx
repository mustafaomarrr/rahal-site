import * as React from "react"
import { ChevronLeft, ChevronRight, ImageIcon } from "lucide-react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel"
import { site } from "@/content/site"
import { bannerHref, type Banner } from "@/lib/banners"
import { useReducedMotion } from "@/lib/motion"
import { plain } from "./bidi"
import { useHandoffLink } from "./handoff"

/**
 * Home promo banners (MERGE-PLAN §4). System: shadcn Carousel (Embla), direction-aware after the system pass.
 * - Phones: one banner and a peek of the next (it sits to the left in RTL), dot indicators, swipe.
 *   From 768px: two side by side; arrows appear only when there is more to see.
 * - No autoplay (rahal-ui rule 5; a pause control would add UI, and the peek and dots already say there's more).
 * - Each banner is one link, the whole image, named by its alt (the full Arabic text in the image). It follows the
 *   hand-off rule: a phone opens SuperQi directly (one tap); desktop opens the dialog with the QR of that banner's link.
 * - Banners are a quiet hand-off (data-cta-quiet): the phone bar steps aside while one is on screen, and they never
 *   count as a second main button next to the search.
 * - Images: explicit width and height, so nothing shifts; the first loads eagerly, the rest lazily.
 */
const images = import.meta.glob("@banners/*.{jpg,jpeg,png,webp,avif}", { eager: true, import: "default" }) as Record<string, string>
const imageFor = (file?: string) => (file ? Object.entries(images).find(([path]) => path.endsWith(`/${file}`))?.[1] : undefined)

const position = (n: number, total: number) => site.banners.slide.replace("{n}", String(n)).replace("{total}", String(total))

export function BannerCarousel({ page, banners }: { page: string; banners: readonly Banner[] }) {
  const [api, setApi] = React.useState<CarouselApi>()
  const [snaps, setSnaps] = React.useState(0)
  const [selected, setSelected] = React.useState(0)
  const [can, setCan] = React.useState({ prev: false, next: false })
  const [status, setStatus] = React.useState("")
  const reduced = useReducedMotion()

  React.useEffect(() => {
    if (!api) return
    const read = () => {
      setSnaps(api.scrollSnapList().length)
      setSelected(api.selectedScrollSnap())
      setCan({ prev: api.canScrollPrev(), next: api.canScrollNext() })
    }
    // Announced only when the position changes, never on load.
    const announce = () => setStatus(position(api.selectedScrollSnap() + 1, api.scrollSnapList().length))
    read()
    api.on("reInit", read).on("select", read).on("select", announce)
    return () => {
      api.off("reInit", read).off("select", read).off("select", announce)
    }
  }, [api])

  if (!banners.length) return null
  const scrollable = snaps > 1

  return (
    <Carousel setApi={setApi} opts={{ align: "start", containScroll: "trimSnaps" }} aria-label={site.banners.label}>
      <CarouselContent className="-ms-3 md:-ms-4">
        {banners.map((b, i) => (
          <CarouselItem key={b.id} aria-label={position(i + 1, banners.length)} className="basis-[84%] ps-3 md:basis-1/2 md:ps-4">
            <BannerLink banner={b} page={page} eager={i === 0} />
          </CarouselItem>
        ))}
      </CarouselContent>

      {scrollable && (
        <div className="mt-3 flex items-center justify-center gap-3">
          <Button
            variant="outline"
            size="icon"
            className="hidden md:inline-flex"
            aria-label={site.banners.prev}
            disabled={!can.prev}
            onClick={() => api?.scrollPrev(reduced)}
          >
            <ChevronLeft className="rtl:-scale-x-100" />
          </Button>
          {/* Position dots: indicators only (the banners themselves are reachable by swipe, Tab and arrow keys). */}
          <div aria-hidden className="flex items-center gap-2">
            {Array.from({ length: snaps }, (_, i) => (
              <span key={i} className={cn("h-2 rounded-full transition-colors duration-200 ease-out", i === selected ? "w-4 bg-foreground" : "w-2 bg-foreground/55")} />
            ))}
          </div>
          <Button
            variant="outline"
            size="icon"
            className="hidden md:inline-flex"
            aria-label={site.banners.next}
            disabled={!can.next}
            onClick={() => api?.scrollNext(reduced)}
          >
            <ChevronRight className="rtl:-scale-x-100" />
          </Button>
        </div>
      )}
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {status}
      </p>
    </Carousel>
  )
}

function BannerLink({ banner, page, eager }: { banner: Banner; page: string; eager: boolean }) {
  const alt = plain(banner.alt)
  // On desktop the dialog shows the banner's own words above the QR, so the code has a subject (critique).
  const link = useHandoffLink({ page, placement: "banner", href: bannerHref(banner, page), note: alt })
  const desktop = imageFor(banner.image)
  const phone = imageFor(banner.mobileImage)
  return (
    <a
      href={link.href}
      onClick={link.onClick}
      data-cta-quiet=""
      // The whole banner is the target; press feedback as a card (0.98); the focus ring sits inside the edge so the
      // carousel's frame never clips it.
      className="block rounded-2xl outline-none transition-transform duration-120 ease-out focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-ring active:scale-[0.98]"
    >
      {desktop ? (
        <picture>
          {phone && <source media="(max-width: 767px)" srcSet={phone} width={1200} height={600} />}
          <img
            src={desktop}
            alt={alt}
            width={1800}
            height={600}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            className={cn("w-full rounded-2xl object-cover", phone ? "aspect-[2/1] md:aspect-[3/1]" : "aspect-[3/1]")}
          />
        </picture>
      ) : (
        // No file yet: a plain labelled slot at the banner's size, naming the file it waits for.
        <div className="flex aspect-[3/1] w-full flex-col items-center justify-center gap-1 rounded-2xl bg-muted p-3 text-center text-sm text-muted-foreground">
          <ImageIcon className="size-5" aria-hidden />
          <span>{site.media.banner} 3:1</span>
          <span dir="ltr">assets/banners/{banner.image}</span>
          <span className="sr-only">{alt}</span>
        </div>
      )}
    </a>
  )
}
