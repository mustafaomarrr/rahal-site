import { describe, expect, it } from 'vitest'
import { contact, welcomeReady, welcomeRested } from '../../src/lib/welcome'
import { WELCOME, welcomeOn } from '../../src/data/welcome-popup'

const day = 86_400_000
describe('welcome pop-up', () => {
  it('waits for both the scrolling and the time', () => {
    const r = { screens: 1.5, seconds: 8, againAfterDays: 30 }
    expect(welcomeReady(r, 1300, 800, 9)).toBe(true)
    expect(welcomeReady(r, 1100, 800, 9)).toBe(false)
    expect(welcomeReady(r, 5000, 800, 3)).toBe(false)
  })
  it('never shows in the first 10 seconds of scrolling', () => expect(WELCOME.seconds).toBeGreaterThanOrEqual(10))
  it('stays away for the days it was asked to', () => {
    const now = 1_800_000_000_000
    expect(welcomeRested(null, now, 30)).toBe(true)
    expect(welcomeRested('nonsense', now, 30)).toBe(true)
    expect(welcomeRested(String(now - 29 * day), now, 30)).toBe(false)
    expect(welcomeRested(String(now - 30 * day), now, 30)).toBe(true)
  })
  it('opens on the blog only', () => {
    for (const p of ['blog', 'blog_news', 'blog_istanbul-tourist-places', 'offers', 'offer_hello27']) expect(welcomeOn(p)).toBe(WELCOME.on)
    for (const p of ['home', 'services', 'flights', 'esim', 'offers_page', 'travel-guide', 'guide_turkiye', 'about', 'checkout', 'bookings', 'sign-in', 'search-flights', 'hotel-detail', 'flight-fare', 'travellers', 'account', 'privacy']) expect(welcomeOn(p)).toBe(false)
  })
  it('takes a mobile or an email, in any digits', () => {
    expect(contact('phone', '0770 123 4567')).toBe('0770 123 4567')
    expect(contact('phone', '٠٧٧٠١٢٣٤٥٦٧')).toBe('07701234567')
    expect(contact('phone', '0770 123')).toBeNull()
    expect(contact('email', ' name@example.com ')).toBe('name@example.com')
    expect(contact('email', 'name@')).toBeNull()
  })
})
