# stl-creator

Monorepo of browser-based OpenSCAD STL configurators: pnpm workspaces +
Turborepo. See `README.md` for the layout and `PLAN.md` for the roadmap; each
app has its own `CLAUDE.md` and `PLAN.md`.

- Use pnpm, never npm or yarn. Run app commands with `pnpm --filter <app>`.
- Models live in `models/<name>` as plain folders (no submodules). Change a
  model there, as a model change; apps never patch or copy the `.scad` files.
- Apps are client-only Vite apps. Pass settings to OpenSCAD as `-D`
  overrides; the `.scad` files stay untouched.
- Shared code lives in `packages/stl-kit` (render worker, viewer, fields,
  fonts, share links, base CSS, creator catalog). Don't move things there
  speculatively; do it when a second app needs the same thing.
- An app holds only what is its own: `src/scad/params.ts` (settings, ranges,
  defines), `src/settings.ts` (`createSettings`: storage key, link name,
  default font), `src/Info.tsx`, and `src/App.tsx` with the sections inside
  `CreatorPage`. Saving, share links and undo come from `useSettings`, fonts
  from `useFont`, rendering from `useLiveRender`. Never change a creator's
  storage key or link name: visitors lose their settings and shared links.
- Fonts: every creator with text uses the kit's `FontPicker`, with one short list
  of 30 fonts (`packages/stl-kit/src/fonts/fontList.ts`). A creator's default font
  must be in that list. Fonts from older links and saved settings must keep working.
- `packages/keycap-kit` holds what `apps/keycaps` (the Sofle set) and
  `apps/single-keycap` share: settings, panel sections, info sections, share
  links. Both use the model in `models/keycaps`.
- All apps deploy as one site (Vercel project stl-creator): index at `/`,
  each creator under its own path. A new creator: add it to the catalog in
  `packages/stl-kit/src/catalog/catalog.ts` (fixed dev port + path), set the
  same path and port in its `vite.config.ts` (`creatorConfig`), add it to
  `scripts/assemble-site.mjs` and `scripts/thumbnails.sh`, and add a config
  to `.claude/launch.json`.
- Code that runs in the render worker imports from
  `@stl-creator/stl-kit/scad`, never the main entry (that pulls React and
  three.js into the worker).
- OpenSCAD's WebAssembly is one file for all creators, `/shared/openscad-<hash>.wasm`:
  the Vite plugin in `packages/stl-kit/vite` takes it out of the npm package.
- The build prerenders every page (`packages/stl-kit/vite/prerender.ts`), so an
  app's first render also runs in Node: no bare `window` or `location` there.
  Titles, canonicals and the rest are in `docs/seo.md`.
- Visitors don't use CAD: plain words and mm in the UI, no OpenSCAD jargon.
- Every creator has an info sheet (`InfoSheet` from the kit, opened by the
  "Print tips, FAQ & license" link): its own print tips and FAQ, plus the
  shared `usageSection()` and `COMMON_FAQ`, and "Made with ❤️ by Art &
  Flywork" (`MadeBy`, with the Ko-fi tip control) at the bottom of the panel.
- Every creator has a changelog in `src/changelog.ts` (newest first). Its
  newest version shows in the info sheet's title block, the list on the
  sheet's own "Version history" page. Add an entry for every change a visitor can see or print:
  patch for fixes, minor for new settings, major for a new design.
- Free to use, also commercially; tips go through Ko-fi (`SupportLink`
  opens the tip panel in a dialog; `KOFI_URL` / `KOFI_EMBED_URL` in the kit).
- License: the whole repository, apps and models, is (c) Art & Flywork under
  AGPL-3.0-or-later (`LICENSE`). Only add outside code or models whose
  license is compatible with that (e.g. GPL-3.0, AGPL-3.0, MIT), and credit
  them in the creator's info sheet.
- Button shapes: choices (segmented controls like Both / Left / Right)
  are rounded; action buttons (Add bulge, Back to all models) have square
  corners, except the coffee button on the start page (slightly rounded).
- Analytics (Umami, cookie-free): count actions with `track(event, { creator })`
  from the kit. Never send what visitors type (names, legends).
- Docs and comments in English.
