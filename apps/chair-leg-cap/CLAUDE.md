# Chair leg cap app

Browser app around the OpenSCAD chair leg cap in `models/chair-leg-cap` at the
root of the monorepo. Built on `@stl-creator/stl-kit` (render worker, viewer,
form fields, shared CSS).

- Model changes go in `models/chair-leg-cap/` as their own change; the app never
  patches or copies the `.scad` files.
- Visitors measure the leg itself, square to its length. The model works out
  the longer shape on the floor and the tighter fit.
- The model must print in TPU without supports, standing on its sole.
- Pass all settings to OpenSCAD as `-D` overrides.
- Native reference render: `../../scripts/smoke-render.sh ../../models/chair-leg-cap/chair-leg-cap.scad`
- Visitors don't use CAD: plain words and mm in the UI, no OpenSCAD jargon.
- Docs and comments in English.
