# Key tag with text

A flat key tag that is printed whole: a rectangle with round corners that ends
in a triangle with the hole for the key ring. For a tag that holds a paper card,
see [`key-label`](../key-label).

- **Two colours on any printer**: the edge, the text and the ring around the hole
  are raised and all start at `thickness`. Change the filament at that height and
  everything raised prints in the second colour.
- **Ring around the hole**: 1 mm free from the raised edge.
- **Text**: one or two lines, both at the same letter size, as big as fits in the
  rectangle.
- **Printing**: flat, no supports.

| Variable | Meaning |
| --- | --- |
| `text_1`, `text_2` | the lines of text; empty ones are left out |
| `line_count` | 1 or 2; with 1, `text_2` is left out |
| `length`, `width` | the whole tag, triangle included (mm) |
| `point_length` | the triangle's share of the length (mm) |
| `corner_radius` | round corners of the rectangle (mm) |
| `hole_size` | hole for the key ring, across (mm) |
| `thickness` | the tag without the raised parts (mm) |
| `raised` | how far the edge and the text stand out (mm) |
| `rim_width` | width of the raised edge (mm) |
| `font` | font of the text (`"Family:style=Bold"`) |
| `line_sizes` | `[width, height, shift]` of every line, measured by the app (mm) |

Do not use `minkowski()`: it is too slow for in-browser OpenSCAD.

```bash
openscad --backend=manifold -o key-tag.stl -D 'text_1="Garage"' -D 'text_2=""' key-tag.scad
```

© Art & Flywork, AGPL-3.0-or-later, like the rest of the repository. See
[`LICENSE`](../../LICENSE).
