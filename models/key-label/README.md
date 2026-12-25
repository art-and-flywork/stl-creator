# Key label

A tag for a paper name card, with a hole for a key ring. Prints flat on its
back, as exported.

- **Paper sizes** are those of the paper you cut; the pocket is 0.5 mm bigger.
- **Holding the paper**: both long sides lean 1.2 mm over the paper at 45°.
  Bend the paper a little and tuck it under. The short ends are upright.
- **Back**: closed, or with a window that leaves a 2 mm ledge for the paper.
- **Printing**: no supports; nothing overhangs beyond 45° and there are no
  bridges.

| Variable | Meaning |
| --- | --- |
| `paper_width`, `paper_height` | the paper (mm) |
| `open_back` | window in the back |
| `hole_size` | hole for the key ring, across (mm) |

Do not use `minkowski()`: it is too slow for in-browser OpenSCAD.

```bash
openscad --backend=manifold -o key-label.stl -D open_back=true key-label.scad
```

© Art & Flywork, AGPL-3.0-or-later, like the rest of the repository. See
[`LICENSE`](../../LICENSE).
