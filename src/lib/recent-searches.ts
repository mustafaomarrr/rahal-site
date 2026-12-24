/** A search the visitor made before, as saved in their own browser (src/scripts/recent-searches.ts). */
export type Recent = { service: 'flights' | 'hotels' | 'esim' | 'visa'; href: string; label: string; detail: string }

/** Today in the visitor's own calendar, as the search links write a day (2026-12-25). */
export const todayIso = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

/** A search for a day that has passed can't be run again, so it isn't shown. Searches with no date (eSIM, visa) stay. */
export const stillAhead = (href: string, today = todayIso()) => {
  const day = /[?&]dates=(\d{4}-\d{2}-\d{2})/.exec(href)?.[1]
  return !day || day >= today
}

/** What the saved list holds that can still be used: our own links, days still ahead, newest first. */
export const usable = (saved: unknown, today = todayIso()): Recent[] =>
  Array.isArray(saved) ? saved.filter((r) => r && typeof r.href === 'string' && r.href.startsWith('/') && !r.href.startsWith('//') && stillAhead(r.href, today)) : []
