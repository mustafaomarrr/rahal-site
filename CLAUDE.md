# rahal.net: the new website

Rahal is an Iraqi online travel company. Its product also lives as a mini app inside SuperQi. This is its new public website: real flows and interactions, not only layouts.

## What the site does
- People **search, choose and book here**: flights, hotels, eSIM and visas. The path is search, results, choice, traveller details, payment, confirmation. Nothing gets in its way.
- Payment is through SuperQi only, in full or in instalments.
- **Not real yet:** payment is a demo and takes no money, prices are samples and say so, and live flights exist for Baghdad and Erbil airports only.
- Audience: Iraq, mostly on phones. Arabic at `/` (right to left), English at `/en`, Kurdish Sorani at `/ku`.

## Design rules
For anything people see, follow `.claude/skills/rahal-ui/SKILL.md`. It has the colours, buttons, icons, patterns and the ideas already refused.

`PRODUCT.md`, `README.md`, `docs/` and `design/` describe earlier versions (no booking, no visas, Vite). Where they disagree with this file, the skill or the code, they are wrong.

## Working with the designer
1. Before a visual change, show a picture and get a yes. Research first (Rahal's own app, then Mobbin), build once, show one picture of the new version.
2. One page at a time.
3. Ask before using background agents or anything else that costs a lot of tokens.
4. Reply in short, plain English. Show results, not plans or documents.
5. If a fact or a text is missing, ask. Never fill the gap.

## Git
- Newest work: `site-upgrade`. Each piece gets its own branch from it. No pull requests.
- Push, or join a piece into another branch, only after a clear yes each time. `main` is the live site and needs its own yes.
- Never merge `gh-pages` or `github-copy-tool`: they switch the live site's builds off.
- The repo is public: no people's names, internal messages, customer data, keys or original design exports in files or commits. Graphik Arabic is licensed, so don't copy its files anywhere else.

## Stack
Astro 7 (static), Tailwind 4, TypeScript, React only to draw a few parts at build time. Page behaviour is small plain scripts.

```
src/pages/[...lang]/   one file per page, for all three languages
src/components/astro/  the parts: Header, Footer, HomeFinder (search), Pager, flights/, hotels/, sections/
src/scripts/           what runs in the browser
src/lib/               shared logic: prices, calendar, icons, loader, i18n
src/data/              settings and content: home sections, banners, payments, offers
src/i18n/              every text, in Arabic, English and Kurdish
src/styles/index.css   colours, sizes, corners, buttons
airport/, api/         the live airport times
```

- Text never goes in a component. Write it in `src/i18n/` in all three languages; Arabic fills any gap. New Kurdish is a draft until a Kurdish speaker reads it: say so in a comment.
- Before adding a style, look for the token or class in `index.css`. Before adding a part, look for one to reuse.
- Scripts: 120 KB gzip at most per page, 200 KB for the search pages (`node scripts/budget.mjs` after a build). Ask before adding a package.

## Commands
- `npm run dev`: http://localhost:4321
- `npm run typecheck`, `npm run lint`, `npm test`, `npm run build` (about 2 minutes). All four pass before a piece is done.
- `node scripts/look.mjs <path> --w=390`: a picture in `shots/look/`, plus sideways scroll and console errors. Add `--reduced` for reduced motion. (`npm run shot` is for the old version.)
