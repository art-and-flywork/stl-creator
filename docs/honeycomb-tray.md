# Honeycomb wall tray creator

Browser app for the OpenSCAD model in `models/honeycomb-tray/`. Settings are
passed as `-D` overrides; the `.scad` files are not patched by the app.

## Settings

| UI | OpenSCAD | Notes |
| --- | --- | --- |
| Width | `width` | Outside width, 72–250 mm. The hint shows how many wall holes (41 mm) the clips are apart |
| Height | `height` | Overall height with the back plate, 80–250 mm. The hint shows the clip steps (47.2 mm) |
| Depth | `depth` | Front to wall with the back plate, 20–150 mm |
| Lower front | `front_drop` | 0 up to `height − 55`, so the front keeps 25 mm |
| Opening in the bottom | `bottom_hole` | 0 (solid) up to the inside width (`width − 6`) |
| Dividers | `dividers` | 0–4 (segmented control) |
| Text on the back plate | `label_text`, `font`, `label_width` | Max 24 characters, in one of the kit's 30 fonts. The app measures the text with a canvas in the loaded font and passes the width that fits the label area both ways; the preview shows the plate top to scale |

The minimum width and height are the smallest tray that still takes four
clips. The wall is the [Honeycomb storage wall](https://www.printables.com/model/152592-honeycomb-storage-wall)
by RostaP, credited in the info sheet.

## Dev

```bash
pnpm --filter honeycomb-tray dev    # http://localhost:5175/honeycomb-tray/
```
