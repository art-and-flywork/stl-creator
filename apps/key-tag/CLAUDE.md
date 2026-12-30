# Key tag with text app

Browser app around the OpenSCAD key tag in `models/key-tag` at the root of
the monorepo. Built on `@stl-creator/stl-kit` (render worker, viewer, form
fields, fonts, shared CSS).

- Model changes go in `models/key-tag/` as their own change; the app never
  patches or copies the `.scad` files.
- Everything raised starts at one height (`thickness`), so a printer with one
  nozzle needs only one filament change. Keep it that way.
- The two colours are only in the 3D view (`src/TwoColourMesh.tsx`); the STL has
  no colour.
- The app measures the text in its font and passes `line_sizes`; the model only
  guesses when they are missing.
- Not the same as `apps/key-label` (shown as "Key tag for paper", holds a paper
  card) or `apps/keychain` (follows the shape of a name).
- Never use `minkowski()` in the model — it hangs the browser WASM render.
- Pass all settings to OpenSCAD as `-D` overrides.
- Native reference render: `../../scripts/smoke-render.sh ../../models/key-tag/key-tag.scad`
- Visitors don't use CAD: plain words and mm in the UI, no OpenSCAD jargon.
- Docs and comments in English.
