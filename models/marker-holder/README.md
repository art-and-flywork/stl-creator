# Angled marker holder

A marker holder in two parts:

- **Holder**: a block with a grid of square cells, separated by dividers, so
  round and square markers both fit. Seen from the side it has a flat
  bottom, an upright back, a top that rises to the front, and the open cells
  facing forward and up: the markers lean forward by `tilt`.
- **Wall plate**: hangs on the [Honeycomb storage wall](https://www.printables.com/model/152592-honeycomb-storage-wall)
  by RostaP with the four clips of the honeycomb tray
  (`../honeycomb-tray/clip.scad`), and has two tapered dovetail rails on the
  front: wide at the bottom, narrow at the top.

The back of the holder has matching tapered grooves, open at the bottom. The
holder slides down over the rails and wedges tight; the dovetail keeps it
against the wall when the markers pull it forward. Off the wall the holder
stands on the table.

Both parts are modelled standing, as they print: bottom on the bed, front
toward -y. With `part = "both"` they stand side by side, holder on the left.

- **Cells**: `marker_size + play` square, `divider` apart, `cell_depth` deep,
  with a closed end of `floor_t`.
- **Size**: the block follows the grid. Behind the cells there is room for
  the grooves (`back`), under them a base of `base`. The back is at least
  `back_min` tall, so the rails have room at small angles.
- **Rails**: two, `dt_margin` in from the sides; on a narrow holder they
  merge into one. 0.3 mm of play all round.
- **Wall plate**: as wide and tall as the holder, but never smaller than four
  clips need (72 × 80 mm).

| Variable | Meaning |
| --- | --- |
| `part` | `"both"`, `"holder"` or `"wall"` |
| `columns` | markers side by side, 1–12 |
| `rows` | rows from the top to the bottom of the open face, 1–12 |
| `tilt` | how far the markers lean forward, 0–60° |
| `marker_size` | thickness of a round marker or side of a square one (mm); the cell gets `play` (1 mm) extra |
| `divider` | thickness of the dividers between cells (mm) |
| `cell_depth` | how deep a marker goes in (mm) |

Wall thicknesses, dovetail size and clip margins are fixed in the model.
Do not use `minkowski()` — it is too slow for in-browser OpenSCAD.

```bash
openscad --backend=manifold -o marker-holder.stl -D tilt=50 -D columns=5 marker-holder.scad
```

© Art & Flywork, CC BY-NC 4.0: free for personal use, commercial use needs a
license. See [`../LICENSE.md`](../LICENSE.md).
