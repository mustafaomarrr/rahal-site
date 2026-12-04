import { motion } from 'motion/react'
import { site } from '../../content/site'
import { formatNumber } from '../../lib/config'
import { fadeUp, staggerParent } from '../../lib/motion'
import { Bidi } from '../ui/Bidi'
import { Icon } from '../ui/Icon'
import { Reveal } from '../motion/Reveal'

/** Trust: why Rahal, in the live site's own four points, plus the IATA accreditation. */
export function Why() {
  return (
    <section id="why" aria-labelledby="why-title" className="bg-mint px-5 py-16">
      <div className="mx-auto max-w-screen-sm">
        <Reveal>
          <h2 id="why-title" className="text-h1 font-bold">
            {site.why.title}
          </h2>
        </Reveal>

        <motion.ol
          variants={staggerParent(0.07)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-8 grid gap-3 md:grid-cols-2"
        >
          {site.why.items.map((item, i) => (
            <motion.li key={item.title} variants={fadeUp} className="flex gap-4 rounded-card bg-paper p-4">
              <span className="pt-0.5 text-small font-medium tabular-nums text-ink-60" aria-hidden>
                {formatNumber(i + 1, { minimumIntegerDigits: 2 })}
              </span>
              <div>
                <h3 className="text-body font-bold">
                  <Bidi text={item.title} />
                </h3>
                <p className="mt-1 text-small text-ink-60">
                  <Bidi text={item.body} />
                </p>
              </div>
            </motion.li>
          ))}
        </motion.ol>

        <Reveal className="surface-dark mt-3 flex min-h-16 items-center gap-3 rounded-card bg-forest p-4 text-paper">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-volt text-forest">
            <Icon name="check" className="size-5" />
          </span>
          <p className="font-bold">
            <Bidi text={site.why.iata} />
          </p>
        </Reveal>
      </div>
    </section>
  )
}
