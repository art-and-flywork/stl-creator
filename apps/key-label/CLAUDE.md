# Key label app

Browser app around the OpenSCAD key label in `models/key-label` at the root
of the monorepo. Built on `@stl-creator/stl-kit` (render worker, viewer, form
fields, shared CSS).

- Model changes go in `models/key-label/` as their own change; the app never
  patches or copies the `.scad` files.
- Keep the settings to the paper size, the back and the key ring hole.
  Thickness and the edges that hold the paper are fixed in the model.
- The model must print without supports: no overhang beyond 45°, no bridges.
- Not the same as `apps/keychain`, which prints a name in plastic.
- Pass all settings to OpenSCAD as `-D` overrides.
- Native reference render: `../../scripts/smoke-render.sh ../../models/key-label/key-label.scad`
- Visitors don't use CAD: plain words and mm in the UI, no OpenSCAD jargon.
- Docs and comments in English.
