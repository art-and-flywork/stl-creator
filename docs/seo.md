# SEO

Titles, descriptions and share previews for [stl-creator.app](https://www.stl-creator.app).

## Approach

Competitors (LyraMaker, 3D Buddy, mrvarity) lean on loud claims (“No Limits”, long feature lists). We stay
specific and quiet: what you can make, that it is free, that it runs in the browser, that nothing is uploaded.

Each URL has its own:

- `<title>` — primary phrase + `| stl-creator.app`
- `meta description` — one short sentence visitors might search for
- `canonical` — `https://www.stl-creator.app/…`. The address without www redirects there, so every absolute link in
  the pages, `robots.txt` and the sitemap uses www
- Open Graph + Twitter cards + `og.png` (catalog thumbnail, 800×600)
- JSON-LD (`WebSite` on the index, `WebApplication` and `BreadcrumbList` on each creator)
- One `<h1>`: on the index the logo, with what the site is in its `alt`; on a creator its name. The info sheets start at
  `<h2>`. The build stops when a page has no `<h1>` or more than one

Also at the site root:

- `robots.txt` — allow all, AI crawlers included; points at the sitemap (`apps/index/public/`)
- `404.html` — shown by Vercel for unknown addresses, `noindex` (`apps/index/public/`)
- `sitemap.xml` — written by `scripts/assemble-site.mjs`: the index and every creator, with the date of the newest
  version in its changelog

## Prerendering

Most AI crawlers don't run JavaScript, so an empty `<div id="root">` tells them nothing. The `prerender()` plugin in
`packages/stl-kit/vite` puts the app's first render in the built `index.html`: headings, settings, print tips, FAQ and
license. `main.tsx` then renders the app over it with `createRoot`, not `hydrateRoot`: a visitor's saved settings or
shared link differ from the prerendered defaults.

What this asks of an app: its first render also runs in Node, so read `window`, `location` or `localStorage` only in an
effect or event handler, or behind a check. The build stops when the render fails.

## Left out on purpose

- `llms.txt`: Google Search [does not use it](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- `FAQPage` structured data: Google no longer shows FAQ rich results; the FAQ itself is in the HTML

## URLs

| Path | Title |
| --- | --- |
| `/` | Create custom STL files for 3D printing \| stl-creator.app |
| `/vase/` | Custom vase STL generator \| stl-creator.app |
| `/onigiri/` | Onigiri rice mold STL generator \| stl-creator.app |
| `/storage-box/` | Custom storage box with lid STL generator \| stl-creator.app |
| `/stackable-box/` | Custom stackable box STL generator \| stl-creator.app |
| `/ice-cube-tray/` | Custom ice cube tray STL generator \| stl-creator.app |
| `/honeycomb-tray/` | Honeycomb storage wall tray STL generator \| stl-creator.app |
| `/marker-holder/` | Angled marker holder STL generator \| stl-creator.app |
| `/keychain/` | Name keychain STL generator \| stl-creator.app |
| `/key-label/` | Paper insert key tag STL generator \| stl-creator.app |
| `/key-tag/` | Text key tag STL generator \| stl-creator.app |
| `/chair-leg-cap/` | Chair leg cap STL generator \| stl-creator.app |
| `/keycaps/` | Sofle keycap set STL generator \| stl-creator.app |
| `/single-keycap/` | Single keycap STL generator \| stl-creator.app |

## Editing

Change copy in each app’s `index.html` (head) and the matching H1/lead in `src/App.tsx`. A creator's intro
names the STL download. The breadcrumb in the head carries the creator's H1. Catalog card names and
taglines live in `packages/stl-kit/src/catalog/catalog.ts`. When you add a creator, add an
`og.png` (its catalog thumbnail) under that app’s `public/` and a row to the table above. The sitemap follows from
`scripts/assemble-site.mjs`.
