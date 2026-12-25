# Ice cube tray creator

Browser app for the OpenSCAD model in `models/ice-cube-tray/`. Settings are
passed as `-D` overrides; the `.scad` file is not patched by the app.

## Settings

| UI | OpenSCAD | Notes |
| --- | --- | --- |
| Width | `cube_width` | 15–60 mm, one ice cube at the top |
| Length | `cube_length` | 15–60 mm, one ice cube at the top |
| Height | `cube_height` | 10–50 mm, up to the top of the dividers |
| Columns | `columns` | 1–10, fewer when the tray would get longer than 420 mm |
| Rows | `rows` | 1–10, fewer when the tray would get longer than 420 mm |

Wall thickness, taper and rim are fixed in the model on purpose: they decide
whether the tray is watertight, prints without supports and lets go of the ice.

## Dev

```bash
pnpm --filter ice-cube-tray dev    # http://localhost:5179/ice-cube-tray/
```
