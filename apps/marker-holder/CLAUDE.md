# Angled marker holder app

Browser app around the OpenSCAD model in `models/marker-holder` at the root
of the monorepo. Built on `@stl-creator/stl-kit` (render worker, viewer, form
fields, shared CSS).

- Model changes go in `models/marker-holder/` as their own change; the app
  never patches or copies the `.scad` files.
- The model includes `models/honeycomb-tray/clip.scad`; the app loads both
  folders (see `src/scad/files.ts`). A change to the clip changes both
  creators.
- Never use `minkowski()` in the model — it hangs the browser WASM render.
- Pass all settings to OpenSCAD as `-D` overrides.
- `holderSize()` in `src/scad/params.ts` mirrors the model's sizes; keep them
  in step.
- Native reference render: `PIECES=2 ../../scripts/smoke-render.sh ../../models/marker-holder/marker-holder.scad`
- Visitors don't use CAD: plain words and mm in the UI, no OpenSCAD jargon.
- Docs and comments in English.
