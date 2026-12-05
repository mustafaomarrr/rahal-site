# Product

<!-- impeccable:product-schema 1 -->

> Written autonomously on 2026-12-05 from the project briefs and the live rahal.net, without an interview (the brief allows one stop only, at the end of the design-first section 6). Facts marked *(inferred)* came from the repo or briefs and still need a yes from the Rahal team.

## Platform

web

## Users

- **Iraqi travellers**, Arabic first (Iraqi dialect), right-to-left; Kurdish Sorani (`/ku`, RTL) and English (`/en`) too. Mostly on mid-range phones; many arrive inside the SuperQi app's webview. Source: CLAUDE.md, V2 brief §1–2.
- Many are **first-time online bookers** who are used to booking through a travel office or by phone *(inferred from the Maktab Rahal pages and the live site's step-by-step guides)*.
- Job: find out what Rahal is and whether they can trust it, learn how a service works (flight, hotel, eSIM, installments) before they open the app, then continue in the app.
- Secondary: frequent travellers who already know what they want and only need the fastest way into the app.

## Product Purpose

Rahal (رحّال) is "خدمة السفر الأونلاين داخل Super Qi": flights, hotels and eSIM, booked and paid **only inside the Rahal mini-app in SuperQi**. The website has **no booking**. It explains Rahal, builds trust, and hands the visitor off to Rahal in SuperQi. Success = a visitor at 390px understands within 3 seconds what Rahal is and what they can do, and reaches the hand-off with one tap. Source: CLAUDE.md; design-first brief §1.

The one-line answer the site must give (from the design-first brief §1, written by Mustafa): «رحّال: احجز طيران، فنادق و eSIM داخل تطبيق SuperQi، وادفع بالدينار أو بالأقساط.»

## Positioning

- Lives **inside SuperQi**, part of the SuperQi / Qi Card ecosystem: no new app or account to set up for Qi users. Source: live site.
- **Pay in Iraqi dinar** inside SuperQi (wallet, Qi Card / Qi Mastercard), and **zero-fee installments (أقساطي)** over 3, 5 or 10 months for eligible users (salary at Rafidain Bank, Qi Card with installments switched on). Source: live article `/blog/installments-with-zero-fees`; the campaign's end date is unknown (QUESTIONS Q31).
- **IATA-accredited agent**, HQ in Baghdad. Source: live site footer and IATA badge.
- Iraq-specific help: Iraqi-passport entry requirements (information only), local airports, Iraqi dialect support on WhatsApp.

## Operating Context

- The hand-off opens SuperQi (deep link `link.qi.iq/...`, `/openapp/rahal`); without SuperQi, the visitor goes to the App Store or Google Play. On desktop the hand-off shows a QR code.
- Support: in-app and WhatsApp (+964 780 502 2222; personas عمر and ليلى), email hello@rahal.net. Source: live site.
- Content runs in Arabic, Kurdish Sorani and English; the live site's English and Kurdish pages are older than the Arabic (QUESTIONS Q29, Q30).

## Capabilities and Constraints

- Services on the site: **Flights, Hotels, eSIM** (eSIM must stay). **No visa service**: visa pages are entry-requirement information only.
- Built with Astro + React islands + Tailwind v4, static, three locales (ar default without prefix, `/en`, `/ku`). JS budget ≤120 KB gzip on content pages, ≤200 KB on the heaviest. WCAG 2.2 AA.
- Every string comes from the live rahal.net or is approved by the Rahal team; new educational copy is marked for review. Undecided facts live in `docs/QUESTIONS.md`.

## Brand Commitments

- Colours: forest `#003E2B`, volt `#00FF99` (flat accent, never as text on white), mint `#E5FFE4`, white. **Flat colour only**: no gradients, glow, neon, drop shadows, bevels, 3D or sticker badges. Source: CLAUDE.md.
- Font: **Graphik Arabic** (licensed; files not yet in the repo, so a fallback renders today — QUESTIONS Q11).
- Logo: the رحّال wordmark (volt on forest in the app); a «RAHAL eSIM» sub-brand lockup appears in the app.
- Voice: Iraqi dialect, warm and direct («شنو هي شريحة رحّال eSIM؟», «شلون تشتغل؟»). Source: live site.
- Design level the team expects: a big, trusted company (Booking.com, Airbnb, Skyscanner, Careem, Revolut, Almosafer): restraint and consistency, photography-led and product-led. Source: design-first brief §1.

## Evidence on Hand

- IATA badge: `src/assets/live/brand/iata.svg`.
- Real app screenshots (from the live site, in phone frames): `src/assets/live/app/screen-home-page.webp`, `screen-flight-search.webp`, `screen-hotel-search.webp`, `screen-rahal-esim.webp`, `mockup.webp`. More real screens expected in `assets/app-screens/` (not there yet).
- Destination photos for 34 travel guides: `src/assets/live/guides/` (`*-photo.webp` are clean crops); blog and offer images: `src/assets/live/posts/`; 6 Instagram images: `src/assets/live/instagram/`; mountain hero: `src/assets/live/misc/mountain-hero.webp`.
- Airline logos used on the live site (partner network); support persona images `src/assets/live/team/`.
- Social-media visuals from the team expected in `assets/brand/` (not there yet).
- **Absent, never fabricate:** statistics (`site.stats` stays empty until confirmed; the live site's numbers conflict, Q9), customer reviews, testimonials, ratings, press mentions, hotel or airline counts, prices.

## Product Principles

1. **Clarity before delight.** The visitor knows what Rahal is in 3 seconds, then each service in enough depth to act; nothing competes with that.
2. **One core path.** Every section supports the hand-off to Rahal in SuperQi, and nothing gets in its way.
3. **Truth only.** Real facts, real photos, real app screens; missing facts become marked placeholders and questions, never invented claims.
4. **Built for Iraq.** Arabic and RTL first, Iraqi dialect, IQD and installments, phones and the SuperQi webview first.

## Accessibility & Inclusion

WCAG 2.2 AA; touch targets ≥ 48px; correct RTL (logical properties, mirrored directional icons, isolated Latin text); reduced-motion support; legible on mid-range Android screens in bright light. Source: CLAUDE.md, V2 brief.
