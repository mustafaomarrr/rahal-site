# Page spec · offers

**Goal:** Offers center: what is active now, copy the code, use it in the app; archive of ended offers.

| # | Section | Content source | Visual | Interaction & motion | Handoff |
|---|---|---|---|---|---|
| 1 | Hero | blog category "العروض" | volt | — | — |
| 2 | Filters | NEW MICROCOPY chips: الكل · طيران · فنادق · eSIM · بطاقات Qi | chips | `layoutId` | — |
| 3 | Active offers | blog posts offer_status=active and not past their stated end | ticket cards with code | copy-code | carries code |
| 4 | Ended offers | offer_status=finished | muted list | expand | — |

**States:** No active offers → "ماكو عروض فعّالة هسه" + ended list.
