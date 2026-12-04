import { site } from '../../content/site'
import { Bidi } from '../ui/Bidi'
import { Icon } from '../ui/Icon'
import { Logo } from '../ui/Logo'

/** Contact (live details), social links, privacy and copyright. */
export function Footer() {
  const c = site.contact
  const row = 'flex min-h-12 items-center gap-3 py-1'
  return (
    <footer className="border-t border-line px-5 pb-10 pt-14">
      <div className="mx-auto max-w-screen-sm">
        <Logo className="h-9 w-20 text-forest" />
        <p className="mt-3 text-ink-60">{site.footer.tagline}</p>

        <div id="contact" className="mt-10">
          <h2 className="text-h2 font-bold">{c.title}</h2>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            <li className={row}>
              <Icon name="place" className="size-5 text-ink-60" />
              <span>{c.city}</span>
            </li>
            <li>
              <a href={c.phone.href} className={row}>
                <Icon name="phone" className="size-5 text-ink-60" />
                <bdi dir="ltr">{c.phone.label}</bdi>
              </a>
            </li>
            <li>
              <a href={c.email.href} className={row}>
                <Icon name="mail" className="size-5 text-ink-60" />
                <bdi dir="ltr">{c.email.label}</bdi>
              </a>
            </li>
            <li>
              <a href={c.whatsapp.href} target="_blank" rel="noopener noreferrer" className={row}>
                <Icon name="chat" className="size-5 text-ink-60" />
                <span>{c.whatsapp.label}</span>
              </a>
            </li>
          </ul>

          <ul className="mt-6 flex gap-2">
            {c.social.map((s) => (
              <li key={s.id}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-12 place-items-center rounded-full bg-mint transition-colors duration-200 hover:bg-volt"
                >
                  <Icon name={s.id} className="size-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 border-t border-line pt-4 text-small text-ink-60">
          <a href={site.footer.privacy.href} className="inline-flex min-h-12 items-center underline underline-offset-4">
            {site.footer.privacy.label}
          </a>
          <p className="mt-2">
            <Bidi text={site.footer.copyright} />
          </p>
        </div>
      </div>
    </footer>
  )
}
