# Storage box with lid

A plain box for a drawer or a shelf, with a loose lid that drops over the rim
and has a text cut into its top.

- **Sizes** are the outside of the closed box, lid included: what you measure
  in the drawer is what you fill in.
- **Lid**: a thin skirt (1.2 mm) with `lid_play` around the box, so it sticks
  out only 1.4 mm per side. It reaches 12 mm down, or half the box if that is
  less.
- **Printing**: the box stands, the lid lies upside down with its top on the
  bed. No supports.
- **Text**: along the length, scaled with `resize()` to `label_width`.

| Variable | Meaning |
| --- | --- |
| `part` | `"both"`, `"box"` or `"lid"` to print; `"closed"` shows the lid on the box |
| `length`, `width` | outside of the lid (mm) |
| `height` | closed, lid included (mm) |
| `corner_radius` | round corners of the lid, seen from above (mm) |
| `wall` | side walls of the box (mm) |
| `lid_play` | gap between the lid and the box, on every side (mm) |
| `label_text` | text cut into the lid; empty for none |
| `label_depth` | how deep the text is cut (mm); leaves at least 0.8 mm of lid |
| `label_width` | width of the text (mm); the app measures the text in its font so it fits both ways; 0 = a rough guess |
| `label_shift` | moves the text left (mm), so letters with long swashes still sit in the middle; the app measures it |
| `font` | font for the text, e.g. `"Roboto:style=Bold"` |

Do not use `minkowski()` — it is too slow for in-browser OpenSCAD.

```bash
openscad --backend=manifold -o box.stl -D length=120 -D 'label_text="Rice"' storage-box.scad
```

© Art & Flywork, CC BY-NC 4.0: free for personal use, commercial use needs a
license. See [`../LICENSE.md`](../LICENSE.md).
