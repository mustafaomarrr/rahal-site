import { Globe, Menu, X } from "lucide-react"
import { cn } from "cn"
import { Logo } from "@engine/components/ui/Logo"
import { Button } from "@/components/ui/button"
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "@/components/ui/navigation-menu"
import { Separator } from "@/components/ui/separator"
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { site, type NavId } from "@/content/site"
import { usePrimaryOnScreen } from "@/lib/use-media"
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
  return (
    <header data-site-header className="dark z-40 border-b bg-background text-foreground lg:sticky lg:top-0">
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
          <Globe className="size-4 text-muted-foreground" aria-hidden />
          {site.langs.map((l) => (
            <Button key={l.lang} variant="ghost" asChild>
              <a href={l.href} lang={l.lang}>
                {l.label}
              </a>
            </Button>
          ))}
          <div
            data-header-cta
            aria-hidden={primaryOnScreen || undefined}
            className={cn("transition-opacity duration-200", primaryOnScreen && "invisible opacity-0")}
          >
            <HandoffButton page={page} placement="header">
              {site.cta.open}
            </HandoffButton>
          </div>
        </div>

        <Sheet>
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
              {site.nav.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={item.id === current ? "page" : undefined}
                  className="flex min-h-14 items-center rounded-2xl px-4 text-lg font-medium hover:bg-muted aria-[current=page]:bg-muted"
                >
                  <Bidi text={item.label} />
                </a>
              ))}
            </nav>
            <Separator className="my-4" />
            <div className="flex items-center gap-2 px-4" aria-label={site.menu.langs}>
              <Globe className="size-4 text-muted-foreground" aria-hidden />
              {site.langs.map((l) => (
                <Button key={l.lang} variant="ghost" asChild>
                  <a href={l.href} lang={l.lang}>
                    {l.label}
                  </a>
                </Button>
              ))}
            </div>
            <div className="mt-auto p-4">
              <HandoffButton page={page} placement="menu" size="lg" className="w-full">
                {site.cta.open}
              </HandoffButton>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
