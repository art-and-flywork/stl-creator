# Stackable box creator

Browser app for the OpenSCAD model in `models/stackable-box/`. Settings are
passed as `-D` overrides; the `.scad` files are not patched by the app. The
design choices and strength calculations are in the
[model's README](../models/stackable-box/README.md).

## Settings

| UI | OpenSCAD | Notes |
| --- | --- | --- |
| Width, Length | `width`, `length` | 50–420 mm, outside; the front is along the width |
| Height | `height` | 25–400 mm, one box on its own |
| Round corners | `corner_radius` | 3–20 mm |
| Holes in the walls, Hole size | `holes`, `hole_size` | 4–16 mm, adjusted a little to fill each wall with whole holes |
| Wall thickness | `wall` | 1.2–4 mm |
| Bottom thickness | `floor_t` | 1.2–6 mm |
| Grooves under the bottom | `bottom_grooves` | off by default; also under the lid |
| Room between stacked boxes | `stack_play` | 0.1–0.6 mm on every side |
| Opening to reach in | `front_opening` | off by default: a closed rim is stiffer |
| Grip for your hand | `front_grip` | off by default; takes up to 14 mm of the floor at the front |
| Field for a label | `label`, `label_width`, `label_height` | smaller when the front has no room |
| Download | `part` | Box, lid, or both; also sets the file name |

**View** switches the 3D view between the parts as they print and a stack of
two boxes with a lid (`part="stack"`). The download is always the parts as they
print; from the stacked view they are rendered when you press Download.

## Dev

```bash
pnpm --filter stackable-box dev    # http://localhost:5184/stackable-box/
```
