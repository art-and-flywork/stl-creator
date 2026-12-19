# Honeycomb wall tray

A tray for the [Honeycomb storage wall](https://www.printables.com/model/152592-honeycomb-storage-wall)
by RostaP: a box with a perforated front, a back plate that stands 30 mm
above the tray, and four clips that hook into the wall's holes. The wall is
their design; this model only fits it.

Modelled standing, as it prints: bottom on the bed, front toward -y, clips
toward +y. Seen from the back, each clip is a hexagon with a V at the bottom,
so its overhangs print without supports.

- **Clips** (`clip.scad`) sit on the wall's hole grid: 41 mm apart side to
  side, 47.2 mm up and down, as far apart as the back plate allows. The tray
  is never smaller than four clips need (72 × 80 mm).
- **Perforation**: whole hexagonal holes (3.5 mm to the point, 1.6 mm between
  them), drawn in 2D and cut in one go. That keeps big trays fast in the
  browser.
- **Bottom opening**: cut through the full depth with 45° sides; the side
  walls always stay as feet.

| Variable | Meaning |
| --- | --- |
| `width` | outside width (mm) |
| `height` | overall height, back plate included (mm) |
| `depth` | front to back, back plate included (mm) |
| `bottom_hole` | width of the opening in the bottom; 0 = solid (mm) |

Wall thickness, hole size and clip margins are fixed in the model.
Do not use `minkowski()` — it is too slow for in-browser OpenSCAD.

```bash
openscad --backend=manifold -o tray.stl -D width=150 -D bottom_hole=0 honeycomb-tray.scad
```

© Art & Flywork, CC BY-NC 4.0: free for personal use, commercial use needs a
license. See [`../LICENSE.md`](../LICENSE.md).
