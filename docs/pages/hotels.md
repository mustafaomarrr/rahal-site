# Page spec · hotels

**Goal:** Show how hotel booking works in Rahal, real staycation deals if any are live, and payment options.

| # | Section | Content source | Visual | Interaction & motion | Handoff |
|---|---|---|---|---|---|
| 1 | Hero + hotel planner | live hotels page | mint | planner hotels tab | trip card → sheet |
| 2 | How it works | live hotels "كيف يعمل الحجز" + "ما الذي تراه قبل الحجز" | paper, coded hotel card fragments | filters demo (stars/price/location chips) | — |
| 3 | Stay types | live: 5★ / 4★ / 3★ / economy descriptions | forest, photo cards | — | — |
| 4 | Destinations | live hotels destinations groups | region chips | tap → planner city | — |
| 5 | UAE staycation deals | only if still live (live URL redirects to home on 2026-12-04) | — | — | — |
| 6 | Payments | live: IQD, installments via أقساطي; "international cards" claim from services meta | mint | chips | `hotels_payments` |
| 7 | FAQ + band | home FAQ | — | — | `hotels_band` |

**States:** No deals data → section hidden (never invented).
