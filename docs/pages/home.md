# Page spec · home

**Goal:** Understand Rahal in 5 seconds, sample every capability, and hand off from anywhere. The page is chapters joined by the route-line motif.

| # | Section | Content source | Visual | Interaction & motion | Handoff |
|---|---|---|---|---|---|
| 1 | Hero | H1 + sub from live home; service chips (طيران · فنادق · eSIM) | mint block, large display type, destination photo strip (guide hero photos) | compact Trip Planner (tabs `layoutId`), words rise once | planner → trip card → sheet (`hero_planner`) |
| 2 | رحّال بثواني | live: "خدمة السفر الأونلاين داخل Super Qi", app_showcase features (IQD / installments / support) | 3 facts as illustration + UI fragment (SuperQi tile, IQD chip, chat bubble); not three identical cards | each fragment animates its state once in view | — |
| 3 | Live App Preview | live app_showcase screenshots (4 real screens) + feature copy | forest block, coded phone frame, 4 floating flat cards | walkthrough loops only in view, tap card → jump, pause on tap/reduced motion | `app_preview` |
| 4 | Services explorer | ui-content services (ar/en/ku) + service pages | tabs; each panel photo/illustration + 3 facts + mini demo | tab pill `layoutId`; panel cross-fade | "اعرف أكثر" → service page; "ابدأ بالتطبيق" → sheet |
| 5 | eSIM teaser | live eSIM guide facts (190+ دولة, activate on landing) | volt band, SIM→QR illustration | short explainer loop + inline phone checker | `esim_teaser` |
| 6 | Departures | live `/api/flights` (departures/arrivals) | forest flap board | flips on load/refresh; tabs; row → planner prefill | via planner |
| 7 | Route map + guides | travel-guide index (34 guides, hero photos) | flat dotted map, arcs, guide carousel (peek, indicator) | arcs draw; pin → sheet; list view toggle | guide sheet "خطّط رحلة" |
| 8 | Payments & أقساطي | installments article (3/5/10 months, Rafidain + Qi Card) | mint block, purchase → instalment chips timeline | chips split on view | `payments_teaser` |
| 9 | Offers | blog offers (active first; ended hidden on home) | ticket-shaped offer cards | copy-code micro-interaction | "استخدمه بالتطبيق" carries code |
| 10 | Trust | IATA (live), "جزء من منظومة SuperQi" (live), partner logos (live API), confirmed stats only | forest block, logo wall, counters | count up once | — |
| 11 | Support + help search | travel_squad personas (live render: احمد / ندى), FAQ data | mint block, persona cards with status badge | search as you type → /help | WhatsApp (pre-filled) |
| 12 | App band | app_showcase store links; NEW MICROCOPY for "what happens next" | volt band, QR (desktop), phone | — | sheet / QR / stores |
| 13 | Footer | live footer + new links | forest | language switcher | — |

**States:** Departures: loading (flat mint skeleton rows), error (cached demo snapshot clearly labelled), empty (message). Planner: incomplete fields highlighted, never blocks the sheet.
