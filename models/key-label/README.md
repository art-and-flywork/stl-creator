# Key label

A tag for a paper name card, with a hole for a key ring. Two parts, the
label and a small cap, print flat next to each other, as exported. A third,
optional part cuts the paper to size.

- **Paper sizes** are those of the paper you cut; the pocket is 0.5 mm bigger.
- **Holding the paper**: it slides in from the key ring side, under edges that
  reach 3 mm over it on the other three sides, less on paper lower than 18 mm
  (a sixth of its height). Their underside slopes at 30° from flat.
- **Cap**: slides into the same groove after the paper, reaches as far over it and
  ends flush with the label. Its wide end stops it there and does not fit into
  the groove, so the cap cannot go in backwards. It is slightly tapered:
  `slide_tolerance` on each side at the end that goes in first, 0.05 mm less at
  the key ring end. In test prints with the same room all along, 0.25 mm was loose and 0.1 mm still a bit. The key ring goes through both parts and locks it.
- **Back**: closed, or with a window that leaves a ledge as wide as the edges in front for the paper.
  With an open back either side can be the front.
- **Paper cutter**: a frame around a window of exactly the paper size, with
  1.4 mm teeth about every 2 mm along the window and one in every corner. Lay the
  paper on corrugated cardboard, put the frame on it teeth down with the text in
  the window, press all around and tear along the holes. The sides of the teeth
  and the window that face the paper are straight up, so a knife can follow the
  window too. The tips are 0.45 mm wide, one line of a 0.4 mm nozzle. Not test
  printed yet.
- **Printing**: no supports; nothing overhangs flatter than 30° from the bed
  and there are no bridges. The 30° edges are not test printed yet.

| Variable | Meaning |
| --- | --- |
| `paper_width`, `paper_height` | the paper (mm); its length and width in the app |
| `slot_thickness` | room for the thickness of the paper (mm) |
| `frame` | border around the paper and the key ring hole (mm) |
| `tag_thickness` | the whole tag (mm); the back is never thinner than 1 mm, so it can get thicker |
| `slide_tolerance` | room between the cap and the label on each side (mm) |
| `open_back` | window in the back |
| `hole_size` | hole for the key ring, across (mm) |
| `paper_cutter` | print the paper cutter next to the label |
| `part` | `"both"` as printed, `"cutter"` only the paper cutter, `"closed"` label and cap put together |

Do not use `minkowski()`: it is too slow for in-browser OpenSCAD.

```bash
openscad --backend=manifold -o key-label.stl -D open_back=true key-label.scad
```

© Art & Flywork, AGPL-3.0-or-later, like the rest of the repository. See
[`LICENSE`](../../LICENSE).
