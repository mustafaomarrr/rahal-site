/**
 * Where "Continue booking" goes after signing in. Checkout sends its own path and query in ?next=, so the picked
 * trip isn't lost. Only this site's checkout page is ever accepted; anything else gives null.
 */
const CHECKOUT = /^\/(?:(?:en|ku)\/)?checkout\/?$/

export function checkoutReturn(raw: string | null, origin: string): string | null {
  if (!raw?.startsWith('/')) return null
  let u: URL
  // Read the way a browser would: "//other.site" and its look-alikes come out with another origin.
  try { u = new URL(raw, origin) } catch { return null }
  return u.origin === origin && CHECKOUT.test(u.pathname) ? u.pathname + u.search : null
}
