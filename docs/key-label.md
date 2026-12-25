# Key label creator

Browser app for the OpenSCAD model in `models/key-label/`. Settings are
passed as `-D` overrides; the `.scad` file is not patched by the app.

## Settings

| UI | OpenSCAD | Notes |
| --- | --- | --- |
| Width | `paper_width` | 20–90 mm, the paper itself |
| Height | `paper_height` | 10–50 mm, the paper itself |
| Slot thickness | `slot_thickness` | 0.2–2 mm, 0.4 by default; a bit more than the paper |
| Open back | `open_back` | window in the back, off by default |
| Key ring hole | `hole_size` | 3–8 mm across, smaller when the paper is lower than 13 mm |

The STL holds two parts: the label, and a cap that closes it after the paper is
in. The key ring goes through both.

The label is 2.2 mm thick plus the slot. That and the edges that hold the paper are fixed in the model on
purpose: they decide whether it prints without supports and keeps the paper in.

## Dev

```bash
pnpm --filter key-label dev    # http://localhost:5181/key-label/
```
