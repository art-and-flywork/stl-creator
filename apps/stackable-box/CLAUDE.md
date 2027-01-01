# Stackable box app

Browser app around the OpenSCAD box in `models/stackable-box` at the root of
the monorepo. Built on `@stl-creator/stl-kit` (render worker, viewer, form
fields, shared CSS).

- Model changes go in `models/stackable-box/` as their own change; the app
  never patches or copies the `.scad` files.
- Boxes and lids share one rim and one foot. Changing `wall`, `stack_play`
  or the fixed rim sizes changes what fits on what; printed boxes must keep
  fitting, so treat the rim sizes as frozen after release.
- Never use `minkowski()` in the model — it hangs the browser WASM render.
- Pass all settings to OpenSCAD as `-D` overrides.
- Only the view on screen renders live: `part="stack"` to look at, or the
  parts as they print. The download must always be the parts; from the stacked
  view they are rendered when the visitor downloads.
- The fixed sizes of the rim live in the model and in `src/scad/params.ts`;
  a test keeps them in step.
- Native reference render: `../../scripts/smoke-render.sh ../../models/stackable-box/stackable-box.scad`
- Visitors don't use CAD: plain words and mm in the UI, no OpenSCAD jargon.
- Docs and comments in English.
