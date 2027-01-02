# Stackable box

A box that stacks, with holes in the walls to save filament and an optional
lid. Nothing sticks out above the rim: the foot of a box drops into the rim of
the one below and the outer walls line up.

## Design

- **Flat ledge.** The next box stands on a flat ledge inside the rim, not on a
  slope. A 45° contact would push the long walls apart.
- **Stiff edge.** The same ledge sticks in 2.4 mm and keeps the top of the long
  walls straight.
- **Closed corners.** No holes within 6 mm of the round corners, so each corner
  is an L-shaped column that carries the stack.
- **Bottom with infill.** 3 mm with skins and 15% infill sags far less than a
  1.6 mm solid bottom, for about 20 g more filament.
- **Bottom against warping.** `"diamonds"` has grooves of 1 mm wide and 0.6 mm
  deep, about 20 mm apart. They break up the long lines of the first layers
  that pull at the corners. The idea comes from [one successful
  print](https://forum.snapmaker.com/t/yet-another-adhesion-post-but-more-specific-designing-to-reduce-warpage/16786)
  with 1 mm slots around the corners. With `"lines"` only lines of 2 mm touch the
  print bed, with diamonds of about 5 mm in between, which cuts the contact
  almost in half. Each of those is a small dome: a pyramid with 45° sides, so
  it needs no supports; in a thin bottom it gets a flat top, which is bridged.
  Both keep at least 0.8 mm of bottom and a closed edge, so the box stands on
  the ledge as before. They make the bottom a little less stiff than
  `"smooth"`. Neither has been test printed yet.
- **Front grip.** A notch in the top of the front, up to 90 mm wide
  and 15 mm deep, and a recess of the same size in the bottom edge. Stacked,
  they form one opening of about 26 mm high. The recess runs back at 45°, so it
  needs no supports, and the bottom stays closed over it. Lower boxes get a
  smaller grip (a fifth of the height); below 40 mm high or with less than
  40 mm between the closed corners there is none. It takes up to 14 mm of the
  floor at the front.
- **45° everywhere.** The foot, the underside of the ledge and the tops of the
  holes. Only whole holes, sized to fill each wall.
- **Thinner strips between small holes.** A quarter of the hole size, from
  1.6 to 3 mm. So a box with 4 mm holes takes only 14 g more plastic than one
  with 12 mm holes, and one with the default 6 mm holes takes the same.
- **Lid.** It has the foot and the rim of a box, so boxes stack on lids. It
  prints standing, like the box.
- **Round notches** in the front and back rim, to lift a lid or the next box.

## Calculations

Default box, 164 × 240 × 122 mm, in PETG (1.27 g/cm³). Measured stiffness is
1939 MPa flat and 1711 MPa upright ([Ultimaker data
sheet](https://um-support-files.ultimaker.com/materials/2.85mm/tds/PETG/Ultimaker-PETG-TDS-v1.00.pdf));
we use 1700 MPa, and half of that for loads that stay for months. That half is
an assumption. Load: a stack of 4 boxes with 6 cans each (0.47 kg per can), so
9.4 kg or 92 N on the bottom box. These are hand formulas, not a load test.

| Check | Result |
| --- | --- |
| Pressure in the corners (4 corners carry everything) | 0.5 MPa |
| Corner strip buckles at | 4.6 MPa, 9 × the load; 4.5 × if only two corners carry |
| Stiffness of the top 30 mm of a wall, sideways | 3.4 × a plain 1.6 mm wall |
| Sag of a 3 mm bottom with 2.8 kg of cans, long term | 0.5 mm (stiff edges) to 1.8 mm (loose edges) |
| The same for 1.6 mm, solid | 3.3 to 11 mm |
| Filament for the bottom: 3 mm with 15% infill, or 1.6 mm solid | 95 g or 77 g |
| Box as solid plastic, with and without holes | 256 g and 339 g |
| Lid | 91 g |

Six cans only fit with `front_grip=false`. They are 300 × 407 (76.2 × 112.7 mm over the seams). The room inside, with
a box on top, is 156 × 232 × 115.2 mm.

## Settings

| Variable | Meaning |
| --- | --- |
| `part` | `"box"`, `"lid"` or `"both"` to print; `"stack"` shows boxes on each other |
| `width`, `length`, `height` | outside of one box (mm); the front is along `width` |
| `corner_radius` | round corners, seen from above (mm) |
| `wall`, `floor_t` | walls and bottom (mm) |
| `bottom` | underside of the box and the lid: `"smooth"`, `"lines"` or `"diamonds"` |
| `holes`, `hole_size` | holes in the walls and their width (mm), adjusted to fill the wall |
| `front_grip` | notch in the top and recess in the bottom edge of the front, for a hand |
| `label`, `label_width`, `label_height` | closed field for a sticker, 0.4 mm deep; smaller when the front has no room |
| `stack_play` | gap between a box and the rim it stands in, on every side (mm) |

Boxes and lids fit on each other when `width`, `length`, `corner_radius`,
`wall` and `stack_play` are the same.

Do not use `minkowski()` — it is too slow for in-browser OpenSCAD.

```bash
openscad --backend=manifold -o box.stl -D width=150 -D height=80 stackable-box.scad
```

© Art & Flywork, AGPL-3.0-or-later, like the rest of the repository. See
[`LICENSE`](../../LICENSE).
