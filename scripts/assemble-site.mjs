// Put the built apps together into one static site in site/: the index at
// the root, each creator under its own path (its Vite `base`, listed in the
// catalog in packages/stl-kit). What all creators share (OpenSCAD itself, in
// each app's dist/shared) goes in /shared once. Also writes sitemap.xml, dated
// from the creators' changelogs. Run after `turbo run build`.
import { cpSync, existsSync, rmSync, writeFileSync } from 'node:fs'

const SITE = 'https://www.stl-creator.app'

const apps = { index: '', keycaps: 'keycaps', 'single-keycap': 'single-keycap', vase: 'vase', keychain: 'keychain', onigiri: 'onigiri', 'honeycomb-tray': 'honeycomb-tray', 'marker-holder': 'marker-holder', 'storage-box': 'storage-box', 'stackable-box': 'stackable-box', 'ice-cube-tray': 'ice-cube-tray', 'key-label': 'key-label', 'key-tag': 'key-tag', 'chair-leg-cap': 'chair-leg-cap' }

rmSync('site', { recursive: true, force: true })
for (const [app, path] of Object.entries(apps)) {
  const dist = `apps/${app}/dist`
  if (!existsSync(dist)) throw new Error(`${dist} is missing; build the apps first`)
  const shared = `${dist}/shared`
  cpSync(dist, `site/${path}`, { recursive: true, filter: (source) => source !== shared })
  if (existsSync(shared)) cpSync(shared, 'site/shared', { recursive: true })
}

/** Path on the site and date of the newest version, per creator. */
const pages = await Promise.all(
  Object.entries(apps)
    .filter(([app]) => app !== 'index')
    .map(async ([app, path]) => {
      const { CHANGELOG } = await import(`../apps/${app}/src/changelog.ts`)
      return { path: `/${path}/`, date: CHANGELOG[0].date }
    }),
)
const newest = pages.map((page) => page.date).sort().at(-1)
const urls = [{ path: '/', date: newest }, ...pages].map(
  ({ path, date }) => `  <url>\n    <loc>${SITE}${path}</loc>\n    <lastmod>${date}</lastmod>\n  </url>\n`,
)
writeFileSync(
  'site/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('')}</urlset>\n`,
)
console.log('site/ assembled:', Object.values(apps).map((p) => `/${p}`).join(' '))
