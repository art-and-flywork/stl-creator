# Angled marker holder

A marker holder in two parts:

- **Holder**: a block with a flat bottom and an upright back. The top slopes
  down to the front, and the holes for the markers go in square to that
  slope, so the markers lean forward by `tilt` and you see their caps.
- **Wall plate**: hangs on the [Honeycomb storage wall](https://www.printables.com/model/152592-honeycomb-storage-wall)
  by RostaP with the four clips of the honeycomb tray
  (`../honeycomb-tray/clip.scad`), and has dovetail rails on the front.

The back of the holder has dovetail slots that are open at the bottom. The
holder slides down over the rails until the closed top of each slot rests on
its rail; then the bottoms of both parts line up. The dovetail keeps the
holder against the wall when the markers pull it forward. Off the wall the
holder stands on the table.

Both parts are modelled standing, as they print: bottom on the bed, front
toward -y. With `part = "both"` they stand side by side, holder on the left.

- **Holes** sit on a square grid in the tilted top face: `marker_d + play`
  wide, `spacing` apart, with a 1 mm bevel at the top.
- **Size**: the block follows the grid. Behind the holes there is room for
  the slots (`back`), under them a base of `floor_t`.
- **Rails**: as many as needed to stay at most `dt_spacing` apart, 14 mm in
  from the sides; one rail on a narrow holder. 0.3 mm of play all round.
- **Wall plate**: as wide and tall as the holder, but never smaller than four
  clips need (72 × 80 mm).

| Variable | Meaning |
| --- | --- |
| `part` | `"both"`, `"holder"` or `"wall"` |
| `columns` | markers side by side, 1–12 |
| `rows` | markers front to back, 1–12 |
| `tilt` | how far the markers lean forward, 0–45° |
| `marker_d` | thickness of a marker (mm); the hole gets `play` (1 mm) extra |
| `spacing` | material between two holes (mm) |
| `hole_depth` | how deep a marker goes in (mm) |

Wall thicknesses, dovetail size and clip margins are fixed in the model.
Do not use `minkowski()` — it is too slow for in-browser OpenSCAD.

```bash
openscad --backend=manifold -o marker-holder.stl -D tilt=35 -D columns=5 marker-holder.scad
```

© Art & Flywork, CC BY-NC 4.0: free for personal use, commercial use needs a
license. See [`../LICENSE.md`](../LICENSE.md).
