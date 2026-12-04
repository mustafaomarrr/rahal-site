import { site } from '../../content/site'
import { CountUp } from '../motion/CountUp'
import { Reveal } from '../motion/Reveal'

/** Renders only when the team has confirmed real numbers in content/site.ts. */
export function Stats() {
  if (site.stats.length === 0) return null
  return (
    <section className="px-5 py-12">
      <div className="mx-auto grid max-w-screen-sm grid-cols-2 gap-3">
        {site.stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06} className="rounded-card bg-mint p-5">
            <p className="text-h1 font-bold"><CountUp to={s.value} suffix={s.suffix} /></p>
            <p className="mt-1 text-small text-ink-60">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
