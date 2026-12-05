# Home promo banners

Rahal designs app banners every week. Each one shows on the home page, directly under the search, and a tap opens the Rahal app inside SuperQi. **Adding a banner = drop the image here + add one entry to the list.** No code changes.

## 1. Drop the image here
| File | Size | Notes |
|---|---|---|
| Desktop image (required) | **3:1**, export at 1800×600 | `.webp` or `.jpg`, under 200 KB |
| Phone image (optional) | **2:1**, export at 1200×600 | A taller crop of the same banner, so its text stays readable on a phone. Without it, phones show the 3:1 image |

- Name files with lowercase letters, numbers and dashes, for example `aqsati-new-year.webp` and `aqsati-new-year-phone.webp`.
- Keep the banner's own button inside the artwork. The whole banner is the button on the site.

### Design the artwork so it reads on a phone
- **Size on screen:** on a 390px phone a banner shows about 300px wide.
  - For a 3:1 file exported at 1800×600, that's a sixth of its size: text needs to be about **90px tall in the file** to read at 15px.
  - The 2:1 phone crop (1200×600) shows at about a quarter: about **60px** is enough there.
- **When to supply the 2:1 phone crop:** whenever the banner has more than a short headline. `banners-check` warns when an entry has none.
- **Safe zone:** keep text and the button away from the outer 5% on every side. The corners are rounded on the site.
- **Flat colour,** like the rest of the site: no gradients, glows or drop shadows. One clear headline, one button.

## 2. Add one entry
The list is `design/kit/src/data/banners.json` for now. After the boards are approved it moves to `src/data/banners.json` unchanged.

```json
{
  "id": "aqsati-new-year",
  "image": "aqsati-new-year.webp",
  "mobileImage": "aqsati-new-year-phone.webp",
  "alt": "All the Arabic text that is written on the banner, word for word",
  "link": "https://link.qi.iq/app/3488020199034012/h5/%2Findex.html",
  "utm_campaign": "aqsati_new_year",
  "startDate": "2026-12-20",
  "endDate": "2027-01-10",
  "locale": "ar"
}
```

| Field | What it is |
|---|---|
| `id` | A short unique name (lowercase, dashes). It is also used in the tracking tag |
| `image` | The desktop file's name in this folder |
| `mobileImage` | Optional: the phone file's name |
| `alt` | **All the Arabic text in the image**, so screen readers and search engines get the offer too |
| `link` | The SuperQi deep link the banner opens (`https://link.qi.iq/app/…`). The site adds the tracking tags itself |
| `utm_campaign` | The campaign's name in analytics |
| `startDate`, `endDate` | Baghdad dates, `YYYY-MM-DD`. Both days are included. Outside them the banner doesn't show |
| `locale` | `ar`, `en` or `ku`: the language version of the site that shows it |

## 3. Check it
From the repo root:

```
node scripts/banners-check.mjs
```

It checks:
- every field is there;
- the dates are real and in order;
- the link is a SuperQi link;
- the image file exists;
- no two banners share an id.

It exits with an error if something is wrong.

## How the site uses the list
- Only banners whose dates include today (Baghdad time) and whose `locale` matches the page show, in the list's order. With none, the section disappears.
- One banner fills the row. With more, phones show one and a peek of the next, with dots, and you swipe. From 768px two sit side by side. There is no autoplay.
- **Phone:** a tap opens SuperQi directly.
- **Desktop:** a click shows the QR code of that banner's link, because a computer can't open SuperQi.
- Tracking:
  - `utm_source=website_banner_home_<id>_<locale>`, the site's convention;
  - plus `utm_campaign` from the entry.

  Both go inside the mini-app link.
- The first banner's image loads with the page and the rest when they come close.
