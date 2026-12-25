# Ice cube tray app

Browser app around the OpenSCAD ice cube tray in `models/ice-cube-tray` at
the root of the monorepo. Built on `@stl-creator/stl-kit` (render worker,
viewer, form fields, shared CSS).

- Model changes go in `models/ice-cube-tray/` as their own change; the app
  never patches or copies the `.scad` files.
- Keep the settings to the size and number of ice cubes. Walls, taper and rim
  are fixed in the model on purpose.
- The model must print without supports: no overhang beyond 45°.
- Pass all settings to OpenSCAD as `-D` overrides.
- Native reference render: `../../scripts/smoke-render.sh ../../models/ice-cube-tray/ice-cube-tray.scad`
- Visitors don't use CAD: plain words and mm in the UI, no OpenSCAD jargon.
- Docs and comments in English.
