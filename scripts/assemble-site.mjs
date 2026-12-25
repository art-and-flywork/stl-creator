// Put the built apps together into one static site in site/: the index at
// the root, each creator under its own path (its Vite `base`, listed in the
// catalog in packages/stl-kit). What all creators share (OpenSCAD itself, in
// each app's dist/shared) goes in /shared once. Run after `turbo run build`.
import { cpSync, existsSync, rmSync } from 'node:fs'

const apps = { index: '', keycaps: 'keycaps', 'single-keycap': 'single-keycap', vase: 'vase', keychain: 'keychain', onigiri: 'onigiri', 'honeycomb-tray': 'honeycomb-tray', 'marker-holder': 'marker-holder', 'storage-box': 'storage-box', 'ice-cube-tray': 'ice-cube-tray', 'key-label': 'key-label' }

rmSync('site', { recursive: true, force: true })
for (const [app, path] of Object.entries(apps)) {
  const dist = `apps/${app}/dist`
  if (!existsSync(dist)) throw new Error(`${dist} is missing; build the apps first`)
  const shared = `${dist}/shared`
  cpSync(dist, `site/${path}`, { recursive: true, filter: (source) => source !== shared })
  if (existsSync(shared)) cpSync(shared, 'site/shared', { recursive: true })
}
console.log('site/ assembled:', Object.values(apps).map((p) => `/${p}`).join(' '))
