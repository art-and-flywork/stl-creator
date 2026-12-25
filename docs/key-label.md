# Key label creator

Browser app for the OpenSCAD model in `models/key-label/`. Settings are
passed as `-D` overrides; the `.scad` file is not patched by the app.

## Settings

| UI | OpenSCAD | Notes |
| --- | --- | --- |
| Width | `paper_width` | 20–90 mm, the paper itself |
| Height | `paper_height` | 10–50 mm, the paper itself |
| Open back | `open_back` | window in the back, off by default |
| Key ring hole | `hole_size` | 3–8 mm across |

Thickness (2.6 mm) and the edges that hold the paper are fixed in the model on
purpose: they decide whether it prints without supports and keeps the paper in.

## Dev

```bash
pnpm --filter key-label dev    # http://localhost:5181/key-label/
```
