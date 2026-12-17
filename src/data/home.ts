/**
 * Homepage set-up: what each row shows and how many. Banners are in src/data/home-banners.ts,
 * places in src/data/places.ts.
 */

/** Destination cards, in order: place codes from src/data/places.ts. */
export const HOME_DESTINATIONS = ['IST', 'DXB', 'CAI', 'DOH', 'BEY', 'AQJ', 'DPS', 'LHR'] as const

/** How many placeholder cards the hotels and eSIM rows show until real ones are ready. */
export const HOME_HOTEL_CARDS = 8
export const HOME_ESIM_CARDS = 6

/** Airline logos in the partners row (from src/data/site.json, in that order). */
export const HOME_AIRLINES = 12

/** "Our journey in numbers", from the live rahal.net homepage. Labels per language are in home-layout numbers.labels. */
export const HOME_STATS = [500000, 700, 190]

/** "Why Rahal" icons, in the order of home-layout why.points. */
export const HOME_WHY_ICONS = ['person', 'chat', 'shield', 'smartphone'] as const

/** Questions in the homepage FAQ: ids from src/data/faq.json (answers stay on /help). */
export const HOME_FAQ = [
  'bbbbbbbb-0001-0001-0001-000000000001', // What is Rahal?
  'bbbbbbbb-0001-0001-0001-000000000004', // How do I book a ticket?
  'bbbbbbbb-0001-0001-0001-000000000007', // Payment methods
  'what-is-rahal-esim-1', // How do I buy a Rahal eSIM?
  'what-is-rahal-esim-2', // When can I activate the eSIM?
  'bbbbbbbb-0001-0001-0001-000000000010', // How can I contact support?
]
