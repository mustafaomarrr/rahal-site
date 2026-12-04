import type { ServiceId } from '../content/site'
import type { IconName } from '../components/ui/Icon'

/** Which icon each service uses (cards and the service sheet). */
export const serviceIcon: Record<ServiceId, IconName> = {
  flights: 'plane',
  hotels: 'hotel',
  esim: 'sim',
}
