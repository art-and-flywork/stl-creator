# Honeycomb wall tray creator

Browser app for the OpenSCAD model in `models/honeycomb-tray/`. Settings are
passed as `-D` overrides; the `.scad` files are not patched by the app.

## Settings

| UI | OpenSCAD | Notes |
| --- | --- | --- |
| Width | `width` | Outside width, 72–250 mm. The hint shows how many wall holes (41 mm) the clips are apart |
| Height | `height` | Overall height with the back plate, 80–250 mm. The hint shows the clip steps (47.2 mm) |
| Depth | `depth` | Front to wall with the back plate, 20–150 mm |
| Opening in the bottom | `bottom_hole` | 0 (solid) up to the inside width (`width − 6`) |

The minimum width and height are the smallest tray that still takes four
clips. The wall is the [Honeycomb storage wall](https://www.printables.com/model/152592-honeycomb-storage-wall)
by RostaP, credited in the info sheet.

## Dev

```bash
pnpm --filter honeycomb-tray dev    # http://localhost:5175/honeycomb-tray/
```
