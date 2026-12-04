# Page spec · esim

**Goal:** A Holafly-depth explanation of Rahal eSIM: what it is, whether my phone works, how to install it, then the app.

| # | Section | Content source | Visual | Interaction & motion | Handoff |
|---|---|---|---|---|---|
| 1 | Hero "شنو هي شريحة رحّال eSIM؟" | live eSIM guide title + "190+ دولة" (live) | forest, SIM→QR illustration | two CTAs: check my phone (scroll), get it in the app | `esim_hero` |
| 2 | شلون تشتغل؟ | EDU – review (physical SIM vs embedded; QR; activate on landing per live guide) | paper, scroll-scrubbed 4-beat sequence | GSAP scrub; reduced motion → 4 static panels | — |
| 3 | Why Rahal eSIM | live guide: five reasons (in SuperQi, IQD, activate on landing, track/top-up, calls/texts) | mint, each reason with illustration/fragment | reveal per item | — |
| 4 | Compatibility checker | `src/data/esim-devices.json` (EDU – review, sources + date) + how-to-check (EDU) | paper, search box + result card | type-ahead, yes / no / region answer | result yes → "اشتريها بالتطبيق" |
| 5 | Install guide | live guide steps (choose → check → scan QR → activate on landing) + EDU device steps | forest, tabs iPhone/Android × QR/manual, coded mini-screens | tabs `layoutId`; step advance | — |
| 6 | Coverage search | "190+ دولة" confirmed; per-country data TODO_DATA | mint, flag chips over dotted map | search → country chip → handoff carrying the country name in the summary | `esim_coverage` |
| 7 | SIM vs eSIM | EDU – review | paper, two-column table | — | — |
| 8 | eSIM offers | blog offers tagged eSIM, active only | volt band | copy-code if a code exists | offer handoff |
| 9 | FAQ | live guide FAQ (4) + home FAQ + EDU | <details> accordion | native disclosure | — |
| 10 | App band | as home | forest | — | `esim_app_band` |

**States:** Checker: no match → "ما لگينا الجهاز" + how-to-check steps; region → note. Coverage: data not supplied → honest "تأكد من الباقات والأسعار داخل التطبيق".
