# Storage box app

Browser app around the OpenSCAD box in `models/storage-box` at the root of
the monorepo. Built on `@stl-creator/stl-kit` (render worker, viewer, form
fields, fonts, shared CSS).

- Model changes go in `models/storage-box/` as their own change; the app
  never patches or copies the `.scad` files.
- Never use `minkowski()` in the model — it hangs the browser WASM render.
- Pass all settings to OpenSCAD as `-D` overrides.
- Only the view on screen renders live: `part="closed"` to look at, or the
  parts as they print. The download must always be the parts; from the closed
  view they are rendered when the visitor downloads.
- The fixed sizes (bottom, lid, text area) live in the model and in
  `src/scad/params.ts`; a test keeps them in step.
- Native reference render: `PIECES=2 ../../scripts/smoke-render.sh ../../models/storage-box/storage-box.scad`
- Visitors don't use CAD: plain words and mm in the UI, no OpenSCAD jargon.
- Docs and comments in English.
