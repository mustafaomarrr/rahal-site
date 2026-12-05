import * as React from "react"
import { ArrowRight, Globe, Menu, X } from "lucide-react"
import { cn } from "cn"
import { Logo } from "@engine/components/ui/Logo"
import { Button } from "@/components/ui/button"
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "@/components/ui/navigation-menu"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { site, type NavId } from "@/content/site"
import { useHideOnScroll } from "@/lib/motion"
import { DESKTOP, useMediaQuery, usePrimaryOnScreen } from "@/lib/use-media"
import { Bidi } from "./bidi"
import { HandoffButton } from "./handoff"

/**
 * Site header. Source: shadcnblocks navbar1 (free), simplified: no dropdowns, no sign-in.
 * Structure from Booking.com: the brand band (forest, shadcn "dark") carries the logo, the services and one button.
 * Desktop: NavigationMenu + languages + the header hand-off (hidden while a main button is on screen).
 * Phones: logo + menu button; the menu is a Sheet of full-width rows (Fly Delta pattern in REFERENCES §12).
 */
export function SiteHeader({ current, page }: { current?: NavId; page: string }) {
  const primaryOnScreen = usePrimaryOnScreen()
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [focusIn, setFocusIn] = React.useState(false)
  // V2's header (MERGE-PLAN §2): on phones it slides away on scroll down and comes back on scroll up. Desktop keeps
  // it in place, because there the header button is the hand-off.
  const desktop = useMediaQuery(DESKTOP)
  const slidAway = useHideOnScroll(menuOpen || focusIn)
  const hidden = slidAway && !desktop
  return (
    <header
      data-site-header
      data-hidden={hidden || undefined}
      onFocus={() => setFocusIn(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && setFocusIn(false)}
      className={cn(
        "dark sticky top-0 z-40 border-b bg-background text-foreground transition-transform ease-out",
        hidden ? "-translate-y-full duration-200" : "translate-y-0 duration-320"
      )}
    >
      <div className="container flex h-16 items-center justify-between gap-6 lg:h-20">
        <a href="home.html" aria-label={site.brand.homeLabel} className="inline-flex min-h-12 items-center text-primary">
          <Logo className="h-7 w-16" />
        </a>

        <NavigationMenu viewport={false} className="hidden flex-1 justify-start lg:flex" aria-label={site.menu.nav}>
          <NavigationMenuList>
            {site.nav.map((item) => (
              <NavigationMenuItem key={item.id}>
                <NavigationMenuLink
                  href={item.href}
                  aria-current={item.id === current ? "page" : undefined}
                  className="h-12 justify-center px-4 text-base font-medium aria-[current=page]:underline aria-[current=page]:underline-offset-8"
                >
                  <Bidi text={item.label} />
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="hidden items-center gap-2 lg:flex">
          {/* The button sits beside the navigation, so while it is hidden the gap is there, not at the edge (critique). */}
          <div
            data-header-cta
            aria-hidden={primaryOnScreen || undefined}
            className={cn("transition-opacity duration-200", primaryOnScreen && "invisible opacity-0")}
          >
            <HandoffButton page={page} placement="header">
              {site.cta.open}
              <ArrowRight className="rtl:-scale-x-100" />
            </HandoffButton>
          </div>
          {/* One language picker (V2's pattern): the current language shows, the others are one tap away. */}
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="ghost" aria-label={site.menu.langs}>
                <Globe className="text-muted-foreground" aria-hidden />
                {site.langs.find((l) => l.current)?.label}
              </Button>
            </PopoverTrigger>
            <PopoverContent align="end" className="light w-auto min-w-40 p-1">
              <nav aria-label={site.menu.langs} className="flex flex-col">
                {site.langs.map((l) => (
                  <Button key={l.lang} variant="ghost" className="justify-start aria-[current=true]:bg-muted" asChild>
                    <a href={l.href} lang={l.lang} aria-current={l.current ? "true" : undefined}>
                      {l.label}
                    </a>
                  </Button>
                ))}
              </nav>
            </PopoverContent>
          </Popover>
        </div>

        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="lg:hidden" aria-label={site.menu.open}>
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" showCloseButton={false} className="w-full max-w-sm gap-0 overflow-y-auto">
            <SheetHeader className="flex-row items-center justify-between p-4">
              <SheetTitle>{site.menu.title}</SheetTitle>
              <SheetDescription className="sr-only">{site.menu.nav}</SheetDescription>
              <SheetClose asChild>
                <Button variant="ghost" size="icon" aria-label={site.handoff.close}>
                  <X />
                </Button>
              </SheetClose>
            </SheetHeader>
            <nav aria-label={site.menu.nav} className="flex flex-col px-2">
              {site.nav.map((item, i) => (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={item.id === current ? "page" : undefined}
                  // V2's menu stagger, smaller (MERGE-PLAN §2): rows fade up 8px, 40ms apart, at most six steps
                  style={{ animationDelay: `${Math.min(i, 5) * 40}ms` }}
                  className="flex min-h-14 animate-in items-center rounded-2xl px-4 text-lg font-medium duration-320 ease-out fill-mode-both fade-in slide-in-from-bottom-2 hover:bg-muted aria-[current=page]:bg-muted"
                >
                  <Bidi text={item.label} />
                </a>
              ))}
            </nav>
            <Separator className="my-4" />
            <nav className="flex items-center gap-2 px-4" aria-label={site.menu.langs}>
              <Globe className="size-4 text-muted-foreground" aria-hidden />
              {site.langs.map((l) => (
                <Button key={l.lang} variant="ghost" className="aria-[current=true]:bg-muted" asChild>
                  <a href={l.href} lang={l.lang} aria-current={l.current ? "true" : undefined}>
                    {l.label}
                  </a>
                </Button>
              ))}
            </nav>
            <div className="mt-auto p-4">
              <HandoffButton page={page} placement="menu" size="lg" className="w-full">
                {site.cta.open}
                <ArrowRight className="rtl:-scale-x-100" />
              </HandoffButton>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
