# Honeycomb wall tray app

Browser app around the OpenSCAD tray in `models/honeycomb-tray` at the root
of the monorepo. Built on `@stl-creator/stl-kit` (render worker, viewer, form
fields, shared CSS).

- Model changes go in `models/honeycomb-tray/` as their own change; the app
  never patches or copies the `.scad` files.
- Never use `minkowski()` in the model — it hangs the browser WASM render.
- Pass all settings to OpenSCAD as `-D` overrides.
- The clip grid (41 × 47.2 mm) and the smallest sizes live in the model and
  in `src/scad/params.ts`; keep them in step.
- Native reference render: `../../scripts/smoke-render.sh ../../models/honeycomb-tray/honeycomb-tray.scad`
- Visitors don't use CAD: plain words and mm in the UI, no OpenSCAD jargon.
- Docs and comments in English.
