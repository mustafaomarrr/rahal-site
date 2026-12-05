import { Logo } from "@engine/components/ui/Logo"
import iata from "@live/brand/iata.svg"
import { site } from "@/content/site"
import { Bidi, plain } from "./bidi"

/**
 * Site footer. Source: shadcnblocks footer7 (free): brand column, three link columns, a bordered legal row.
 * Social icons dropped (no confirmed Rahal profile links). On the forest surface (shadcn "dark").
 * Pattern: GetYourGuide/Booking footers (REFERENCES §12): help near the front, languages in their own script.
 */
export function SiteFooter() {
  const f = site.footer
  return (
    <footer className="dark bg-background pt-14 pb-28 text-foreground lg:pt-20 lg:pb-10">
      <div className="container">
        <div className="flex w-full flex-col justify-between gap-10 lg:flex-row lg:items-start">
          <div className="flex w-full flex-col gap-6 lg:max-w-sm">
            <a href="home.html" aria-label={site.brand.homeLabel} className="inline-flex min-h-12 w-fit items-center text-primary">
              <Logo className="h-8 w-[74px]" />
            </a>
            <p className="text-sm text-muted-foreground">{f.about}</p>
            <div className="flex items-center gap-3">
              <img src={iata} alt={plain(f.iata)} className="light h-9 w-auto rounded-sm bg-background p-1" />
              <p className="text-sm">
                <Bidi text={f.iata} />
                <span className="block text-muted-foreground">
                  <Bidi text={f.superqi} />
                </span>
              </p>
            </div>
          </div>
          <div className="grid w-full gap-8 sm:grid-cols-3 lg:gap-12">
            {f.columns.map((col) => (
              <div key={col.title}>
                <h3 className="mb-2 text-base font-semibold">
                  {"href" in col && col.href ? (
                    <a href={col.href} className="inline-flex min-h-12 min-w-12 items-center hover:underline">
                      {col.title}
                    </a>
                  ) : (
                    <span className="inline-flex min-h-12 items-center">{col.title}</span>
                  )}
                </h3>
                <ul className="text-sm text-muted-foreground">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className="inline-flex min-h-12 min-w-12 items-center hover:text-foreground hover:underline">
                        <Bidi text={link.label} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-border pt-6 text-sm text-muted-foreground md:flex-row md:items-center">
          <p>{f.legal}</p>
          <ul className="flex gap-2">
            {f.langs.map((l) => (
              <li key={l.lang}>
                <a href={l.href} lang={l.lang} className="inline-flex min-h-12 items-center px-2 hover:text-foreground hover:underline">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
