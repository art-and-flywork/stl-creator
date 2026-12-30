# Key tag with text creator

Browser app for the OpenSCAD model in `models/key-tag/`. Settings are
passed as `-D` overrides; the `.scad` file is not patched by the app.

## Settings

| UI | OpenSCAD | Notes |
| --- | --- | --- |
| Lines of text | `line_count` | 1 or 2 |
| First line, Second line | `text_1`, `text_2` | up to 20 characters each; empty lines are left out |
| Font | `font` | one of the kit's 30 fonts, Fredoka SemiBold by default |
| Tag thickness | `thickness` | 1–5 mm, 2 by default; the filament change is at this height |
| Raised text and edge | `raised` | 0.4–2 mm, 0.8 by default |
| Length | `length` | 35–120 mm, triangle included |
| Width | `width` | 14–50 mm |
| Triangle | `point_length` | at least the hole with its ring and the edge, at most 40 mm |
| Round corners | `corner_radius` | 1–20 mm, less on a small tag |
| Edge width | `rim_width` | 1–3 mm, 1 by default; less on a narrow tag |
| Key ring hole | `hole_size` | 3–8 mm across, less on a small tag. The raised ring around it stays 1 mm from the edge |

Everything raised starts at the same height, so a printer with one nozzle prints
two colours with one filament change. The 3D view shows those two colours; the STL
has none.

The app measures both lines in the chosen font and passes their size
(`line_sizes`). They get the same letter size, as big as fits,
with 4 mm free behind the last letter and 2 mm on the other sides.

The site has two other tags: `key-label` ("Key tag for paper") holds a paper card,
`keychain` follows the shape of a name.

## Dev

```bash
pnpm --filter key-tag dev    # http://localhost:5183/key-tag/
```
