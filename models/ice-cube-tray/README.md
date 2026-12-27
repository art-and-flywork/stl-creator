# Ice cube tray

A grid of ice cube cups under one raised rim, printed with the open side up.

- **Sizes** are those of the ice at the top of a cup. The walls lean out 8°
  (less on tall, narrow cubes), so the ice lets go.
- **Separate cups**: each cup stands on its own bottom and meets its
  neighbours near the top. The tray can twist, and the bottoms can be pushed.
- **Rim**: 3 mm above the dividers, so water spreads to every cup and has room
  to grow when it freezes. It sticks out 5 mm around the tray, so the tray
  bends less. The underside slopes back to the cups at 45°.
- **Printing**: no supports; nothing overhangs beyond 45°. One size of wall
  (1.2 mm) suits both PETG and TPU.

| Variable | Meaning |
| --- | --- |
| `cube_width`, `cube_length` | one ice cube, at the top (mm) |
| `cube_height` | depth of the ice, up to the top of the dividers (mm) |
| `columns`, `rows` | number of ice cubes left to right and front to back |

Do not use `minkowski()`: it is too slow for in-browser OpenSCAD.

```bash
openscad --backend=manifold -o tray.stl -D columns=6 -D rows=2 ice-cube-tray.scad
```

© Art & Flywork, AGPL-3.0-or-later, like the rest of the repository. See
[`LICENSE`](../../LICENSE).
