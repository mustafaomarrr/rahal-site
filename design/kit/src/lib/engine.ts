// The V2 engine (src/lib and src/data at the repo root), reused as-is by the boards.
// Deep links, places, search folding and Arabic dates come from the site, not from the kit.
export { superQiLink, storeLink, STORES, MINI_APP_BASE, utmSource, utmToken } from "@engine/lib/handoff"
export { IRAQI_AIRPORTS, PLACES, type Place } from "@engine/data/places"
export { fold, score } from "@engine/lib/search"
export { shortDate, dateRange } from "@engine/lib/dates"
export { toISO, addDays } from "@engine/lib/planner"
