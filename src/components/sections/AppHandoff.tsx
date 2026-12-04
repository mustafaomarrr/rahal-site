import { motion } from 'motion/react'
import { site } from '../../content/site'
import type { HandoffSource } from '../../lib/config'
import { fadeUp, staggerParent } from '../../lib/motion'
import { Bidi } from '../ui/Bidi'
import { Button } from '../ui/Button'
import { Icon, type IconName } from '../ui/Icon'
import { Reveal } from '../motion/Reveal'

const benefitIcon: IconName[] = ['lock', 'ticket', 'chat']

/** Final ask: what you get in the app (live copy), then the handoff CTA. */
export function AppHandoff({ onOpenApp }: { onOpenApp: (source: HandoffSource) => void }) {
  return (
    <section id="app" aria-labelledby="app-title" className="surface-dark bg-forest px-5 py-16 text-paper">
      <div className="mx-auto max-w-screen-sm">
        <Reveal>
          <p className="text-small font-medium text-volt">{site.app.eyebrow}</p>
          <h2 id="app-title" className="mt-2 text-h1 font-bold">
            {site.app.title}
          </h2>
          <p className="mt-3 text-mint/80">
            <Bidi text={site.app.body} />
          </p>
        </Reveal>

        <motion.ul
          variants={staggerParent(0.07)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-8 space-y-3"
        >
          {site.app.benefits.map((b, i) => (
            <motion.li key={b.title} variants={fadeUp} className="flex gap-4 rounded-card border border-mint/15 p-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-volt text-forest">
                <Icon name={benefitIcon[i] ?? 'check'} className="size-5" />
              </span>
              <div>
                <h3 className="font-bold">
                  <Bidi text={b.title} />
                </h3>
                <p className="mt-1 text-small text-mint/80">
                  <Bidi text={b.body} />
                </p>
              </div>
            </motion.li>
          ))}
        </motion.ul>

        <Reveal className="mt-8">
          <Button variant="onDark" full onClick={() => onOpenApp('app')} aria-haspopup="dialog">
            {site.app.cta}
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
