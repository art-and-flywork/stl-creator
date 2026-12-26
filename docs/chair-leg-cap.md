# Chair leg cap creator

Browser app for the OpenSCAD model in `models/chair-leg-cap/`. Settings are
passed as `-D` overrides; the `.scad` file is not patched by the app.

## Settings

| UI | OpenSCAD | Notes |
| --- | --- | --- |
| Width | `leg_width` | 10–80 mm, square to the leg |
| Thickness | `leg_thickness` | 10–80 mm, square to the leg |
| Corner rounding | `corner_radius` | 0 to half the smallest side |
| Lean | `angle` | 0–40° from straight up, along the width |
| Height | `height` | 10–60 mm above the sole |
| Sole | `sole` | 2–10 mm, with a rounded edge |
| Ribs | `rib_depth` | grooves of 0–0.8 mm under the sole, 0 is smooth |
| Wall | `wall` | 1.2–5 mm |
| Grip | `squeeze` | 0–1.5 mm smaller than the leg |

The STL holds one cap. It fits every leg of the chair: turn it to match the lean.

## Dev

```bash
pnpm --filter chair-leg-cap dev    # http://localhost:5182/chair-leg-cap/
```
