# Key tag app

Browser app around the OpenSCAD key tag in `models/key-label` at the root
of the monorepo. Built on `@stl-creator/stl-kit` (render worker, viewer, form
fields, shared CSS).

- Model changes go in `models/key-label/` as their own change; the app never
  patches or copies the `.scad` files.
- Keep the settings to the paper, the tag (border, thickness, fit of the cap,
  open back, key ring hole) and the paper cutter. The edges that hold the paper
  are fixed in the model.
- The panel says length and width; the model and share links keep `paper_width`
  and `paper_height` for them, so old links still work.
- The model must print without supports: no bridges, and no
  overhang flatter than 30° from the bed (the edges over the paper).
- Label and cap come in one STL. The key ring goes through both and locks the
  cap. The paper cutter (`paper_cutter`) is an optional third part.
- The handwritten notes next to the cutter and the cap (`src/MatNote.tsx`) are
  only drawn in the 3D view; they are never part of the STL.
- Visitors see "key tag" everywhere. The path, storage key and share links keep
  `key-label`: changing those breaks links and saved settings.
- Not the same as `apps/keychain`, which prints a name in plastic.
- Pass all settings to OpenSCAD as `-D` overrides.
- Native reference render: `../../scripts/smoke-render.sh ../../models/key-label/key-label.scad`
- Visitors don't use CAD: plain words and mm in the UI, no OpenSCAD jargon.
- Docs and comments in English.
