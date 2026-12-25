# Key label

A tag for a paper name card, with a hole for a key ring. Two parts, the
label and a small cap, print flat next to each other, as exported.

- **Paper sizes** are those of the paper you cut; the pocket is 0.5 mm bigger.
- **Holding the paper**: it slides in from the key ring side, under edges that
  lean 1.2 mm over it at 45° on the other three sides.
- **Cap**: slides into the same groove after the paper, reaches 2 mm over it and
  ends flush with the label. Its wide end stops it there and does not fit into
  the groove, so the cap cannot go in backwards. It has 0.1 mm of room on each
  side; 0.25 mm was loose in a test print. The key ring goes through both parts and locks it.
- **Back**: closed, or with a window that leaves a 2 mm ledge for the paper.
  With an open back either side can be the front.
- **Printing**: no supports; nothing overhangs beyond 45° and there are no
  bridges.

| Variable | Meaning |
| --- | --- |
| `paper_width`, `paper_height` | the paper (mm) |
| `slot_thickness` | room for the thickness of the paper (mm); the label gets as much thicker |
| `open_back` | window in the back |
| `hole_size` | hole for the key ring, across (mm) |
| `part` | `"both"` as printed, `"closed"` put together |

Do not use `minkowski()`: it is too slow for in-browser OpenSCAD.

```bash
openscad --backend=manifold -o key-label.stl -D open_back=true key-label.scad
```

© Art & Flywork, AGPL-3.0-or-later, like the rest of the repository. See
[`LICENSE`](../../LICENSE).
