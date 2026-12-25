# Key label app

Browser app around the OpenSCAD key label in `models/key-label` at the root
of the monorepo. Built on `@stl-creator/stl-kit` (render worker, viewer, form
fields, shared CSS).

- Model changes go in `models/key-label/` as their own change; the app never
  patches or copies the `.scad` files.
- Keep the settings to the paper size and thickness, the back and the
  key ring hole. The back and the edges that hold the paper are fixed in the model.
- The model must print without supports: no overhang beyond 45°, no bridges.
- Two parts in one STL: the label and the cap that closes the groove. The key
  ring goes through both and locks the cap.
- Not the same as `apps/keychain`, which prints a name in plastic.
- Pass all settings to OpenSCAD as `-D` overrides.
- Native reference render: `../../scripts/smoke-render.sh ../../models/key-label/key-label.scad`
- Visitors don't use CAD: plain words and mm in the UI, no OpenSCAD jargon.
- Docs and comments in English.
