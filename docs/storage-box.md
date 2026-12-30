# Storage box creator

Browser app for the OpenSCAD model in `models/storage-box/`. Settings are
passed as `-D` overrides; the `.scad` files are not patched by the app.

## Settings

| UI | OpenSCAD | Notes |
| --- | --- | --- |
| Length | `length` | 20–420 mm, outside of the lid; the text runs along it |
| Width | `width` | 20–420 mm, outside of the lid |
| Height | `height` | 10–500 mm, closed, lid included |
| Round corners | `corner_radius` | 1–30 mm, less on a narrow box |
| Wall thickness | `wall` | 0.8–4 mm, side walls of the box |
| Room around the lid | `lid_play` | 0.1–0.6 mm on every side |
| Text | `label_text`, `font`, `label_width`, `label_shift` | Max 24 characters, in one of the kit's 30 fonts. The app measures the text in the loaded font and passes the width that fits the lid both ways and the shift that centres it |
| Text depth | `label_depth` | 0.2–1.2 mm; the lid is 2 mm thick |
| Download | `part` | Box + lid, box only, or lid only; also sets the file name |

**View** switches the 3D view between the closed box (`part="closed"`)
and the parts as they print. The download is always the parts as they print;
from the closed view they are rendered when you press Download.

## Dev

```bash
pnpm --filter storage-box dev    # http://localhost:5177/storage-box/
```
