import { site, type Service } from '../../content/site'
import { formatNumber, superQiHref, type HandoffSource } from '../../lib/config'
import { serviceIcon } from '../../lib/serviceIcon'
import { Bidi } from './Bidi'
import { Button } from './Button'
import { Icon } from './Icon'
import { Sheet } from './Sheet'

export type HandoffState = { open: boolean; source: HandoffSource; service?: Service }

/**
 * The last screen before leaving the website for Rahal inside SuperQi.
 * Opened from any CTA (generic) or from a service card (with that service's details).
 * One primary action (a real link to SuperQi) and one way back.
 */
export function HandoffSheet({ state, onClose }: { state: HandoffState; onClose: () => void }) {
  const s = state.service
  const h = site.handoff

  return (
    <Sheet
      open={state.open}
      onClose={onClose}
      labelledBy="handoff-title"
      header={
        s ? (
          <div className="flex items-center gap-3 pt-1">
            <span className="grid size-12 shrink-0 place-items-center rounded-card bg-mint">
              <Icon name={serviceIcon[s.id]} />
            </span>
            <div className="min-w-0">
              <h2 id="handoff-title" className="text-h2 font-bold">
                <Bidi text={s.title} />
              </h2>
              <p className="text-small text-ink-60">
                <Bidi text={s.tagline} />
              </p>
            </div>
          </div>
        ) : (
          <h2 id="handoff-title" className="pt-1 text-h2 font-bold">
            <Bidi text={h.title} />
          </h2>
        )
      }
      footer={
        <>
          <p className="text-small text-ink-60">{h.next}</p>
          <div className="mt-3 flex flex-col gap-2">
            <Button full href={superQiHref(state.source)}>
              {h.confirm}
            </Button>
            <Button full variant="ghost" onClick={onClose}>
              {h.cancel}
            </Button>
          </div>
        </>
      }
    >
      {s ? <ServiceDetails service={s} /> : (
        <p className="pb-5 text-ink-60">
          <Bidi text={h.body} />
        </p>
      )}
    </Sheet>
  )
}

function ServiceDetails({ service }: { service: Service }) {
  return (
    <div className="space-y-6 pb-6">
      <p className="font-medium">
        <Bidi text={service.lead} />
      </p>

      {service.steps && (
        <div>
          <h3 className="font-bold">
            <Bidi text={service.steps.title} />
          </h3>
          <ol className="mt-3 space-y-3">
            {service.steps.items.map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-volt text-small font-bold tabular-nums">
                  {formatNumber(i + 1)}
                </span>
                <p className="pt-1 text-ink-60">
                  <Bidi text={step} />
                </p>
              </li>
            ))}
          </ol>
        </div>
      )}

      <ul className="space-y-4">
        {service.points.map((p) => (
          <li key={p.title} className="rounded-card bg-mint p-4">
            <h3 className="font-bold">
              <Bidi text={p.title} />
            </h3>
            <p className="mt-1 text-small text-ink-60">
              <Bidi text={p.body} />
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}
