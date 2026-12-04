# References: what V2 takes and what it rejects

Rule for every reference: take **structure, sequencing and interaction ideas**; never take a brand style that breaks Rahal's flat rules (no gradients, glow, shadows, glass, 3D, stock "smiling traveller" photos, character mascots).

| Reference | What we take | What we reject |
|---|---|---|
| **Holafly · "ما هي شريحة eSIM"** (team's reference, captured at 390px on 2026-12-04) | The **depth and order**: definition → how it works → numbered install steps, each with a picture → benefits → SIM vs eSIM → iOS/Android compatibility (compatibility, requirements, setup, several eSIMs) → a long FAQ (10 Qs) → app CTA. Inline notes on device conditions (it flags that auto-install needs iOS 17.4+ / Android 10+, which shows how to word device caveats). | Pastel gradients, cartoon traveller illustrations, plain text-only benefit cards, the red brand colour, Holafly-specific claims (auto-install, "instant delivery") that Rahal hasn't confirmed. |
| **Holafly · home** | Plan finder by **number of days** + destination; a 3-step strip. | Price tables (Rahal has no plan data yet). |
| **Airalo · how it works** | Three plain steps: location → package → install. Device compatibility as **three plain conditions** (carrier-unlocked, eSIM-capable, region variant). App-first CTA. | Airalo's illustration style. |
| **Saily · supported devices** | **Search-first** compatibility checker with brand tabs and **inline caveats** ("depends on region"). "Activates on arrival" reassurance. A QR app band. | Saily's purple gradients. |
| **Almosafer** (Arabic travel) | Service tabs at the top, a payment-options block, "why trust us" stats, category FAQ, popular destinations. Shows Arabic travel UI at scale. | Dense promo banners, autoplay sliders. |
| **Tabby / Klarna** | Installments as **chips on a timeline**: one purchase splitting into equal instalment chips. "How it works" in 3 steps. | Inventing a number of instalments: Rahal's terms come only from the live article (see data-sources). |
| **TravelPerk hero** | **Phone + floating flat UI cards** (flight status, budget) around it; cards tie to features. The model for the App Preview. | Drop shadows on the floating cards. Ours are flat, with forest outlines and colour blocks. |
| **Going** | Palette kinship (deep green + bright green); **illustrated "how it works"** with hands holding objects; warm editorial tone. | Their typeface and gradient-free-but-textured illustrations. Ours are 2px-stroke flat SVG. |
| **Airtasker** | Steps as **solid colour blocks containing real UI fragments**. Fully flat, and the closest match to our rule. | — |
| **Joby** | **Route arc over a photo** with a small app card; a route-arc map section. | Dark cinematic gradients. |
| **Popcorn** | Coverage shown as **flag chips scattered over a dotted map** ("190+ دولة"). | — |
| **Deel / Oyster** | **Country cards with photo + flag + search**. The model for the travel-guide index. | Corporate SaaS copy. |
| **Trawelt** | Green **ticket / postcard shapes** confirm the ticket motif. | — |
| **Klook / Saily / Airalo install screens** | **Mini settings screens** next to each numbered step (Settings → Cellular → Add eSIM). We code them as flat HTML fragments, not screenshots. | Copying their exact UI. Ours mimic iOS/Android settings generically. |
| **Fresha / ElevenLabs app bands** | **QR + phone band** for desktop handoff, with the store badges beside it. | — |
| **Klarna / Zendesk help** | **Category-grouped FAQ** with search on top; categories as large tappable tiles. | — |
| **Mobbin · flight date pickers** (American Airlines, CLEAR, Skyscanner, Fly Delta, Expedia, Agoda; iOS) | A bottom sheet with **two date pills at the top** (outbound / return) and a **nights count** (Agoda, Expedia); **vertically scrolling months** (Delta); range shown as a filled band; a **pinned footer** with the summary and one confirm button (Delta, Expedia). | **Prices inside the calendar** (Skyscanner): we have no price data and must not fake it. Flexible ±days chips (no backend to use them). |

## Decisions that come out of this
- **eSIM page order** follows Holafly's sequence, rebuilt with Rahal's flat illustrations, coded mini-screens and the live guide's five reasons.
- **Date sheet**: Saturday-first week (Iraq), Gregorian months with the Iraqi month names the live blog uses (كانون الثاني، شباط، …), range band in mint, ends in volt, pinned confirm. No prices.
- **App Preview**: phone + 4 floating flat cards; tapping a card jumps the walkthrough (TravelPerk idea, made interactive).
- **Installments**: chip timeline (Klarna idea) whose chip count comes only from the live article. If the article doesn't state a number, the chips show "N" and the copy is `TODO_DATA`.
