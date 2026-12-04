# Page spec · flights

**Goal:** Plan a flight from an Iraqi airport and understand booking + payment before handing off.

| # | Section | Content source | Visual | Interaction & motion | Handoff |
|---|---|---|---|---|---|
| 1 | Hero + full Trip Planner | live flights page H1/intro; NEW MICROCOPY labels | mint | full planner (chips, search, date sheet, passengers sheet) | trip card → sheet |
| 2 | Airports | BGW/EBL/BSR/NJF/ISU (live: Baghdad, Erbil, Basra, Najaf; ISU in guides) | chips with city photos/illustrations | tap → sets origin | — |
| 3 | شلون تحجز | live flights "كيف يعمل الحجز" + FAQ | forest, 4 steps with coded mini-screens | scroll-scrubbed steps | — |
| 4 | Popular routes | guides + departures destinations | route cards with photos | tap → planner prefill | — |
| 5 | Departures board | /api/flights | flap board strip | as home | — |
| 6 | Payments | installments article + flights payment block | mint | chips | `flights_payments` |
| 7 | Offers (if active) | free eSIM with international booking / Careem pickup: only if active | — | — | — |
| 8 | FAQ | home FAQ booking + payments + flights page | accordion | — | — |
| 9 | Handoff band | — | volt | — | `flights_band` |

**States:** Planner validation inline; destination search no results → "جرّب اسم مدينة ثانية" + popular list.
