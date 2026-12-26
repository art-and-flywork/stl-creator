# Chair leg cap

A soft cap that slides over the end of a chair leg, so it does not damage the
floor. One part, made for TPU, printed as exported.

- **Leg**: any rectangle with rounded corners. Half the thickness as
  `corner_radius` makes a flat tube with round sides; equal width and thickness
  with that radius makes a round leg.
- **Angle**: for legs that lean along their width and are cut off level with the
  floor. The cap follows the leg and its sole lies flat. All legs of a chair use the
  same cap: turn it to face the other way.
- **Sizes** are measured square to the leg. On the floor a leaning leg is longer:
  45.5 mm wide at 25° becomes 50 mm.
- **Grip**: the opening is `squeeze` smaller than the leg; TPU stretches over it.
- **Sole**: rounded edges and shallow grooves across the leg.
- **Printing**: on its sole, no supports. The walls lean as far as the leg does. The
  rounding starts at 50° from upright instead of flat, and the grooves close with a
  0.8 mm bridge.

| Variable | Meaning |
| --- | --- |
| `leg_width`, `leg_thickness` | the leg, square to its length (mm) |
| `corner_radius` | rounding of the leg (mm) |
| `angle` | how far the leg leans from straight up (degrees, under 45) |
| `height` | how far the cap reaches up the leg, measured straight up (mm) |
| `sole` | material between the leg and the floor (mm) |
| `rib_depth` | depth of the grooves in the sole, 0 for a smooth sole (mm) |
| `wall` | material around the leg (mm) |
| `squeeze` | how much smaller the opening is than the leg (mm) |

Do not use `minkowski()`: it is too slow for in-browser OpenSCAD.

```bash
openscad --backend=manifold -o chair-leg-cap.stl -D leg_width=30 -D angle=15 chair-leg-cap.scad
```

© Art & Flywork, AGPL-3.0-or-later, like the rest of the repository. See
[`LICENSE`](../../LICENSE).
