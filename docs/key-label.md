# Key label creator

Browser app for the OpenSCAD model in `models/key-label/`. Settings are
passed as `-D` overrides; the `.scad` file is not patched by the app.

## Settings

| UI | OpenSCAD | Notes |
| --- | --- | --- |
| Width | `paper_width` | 20–90 mm, the paper itself |
| Height | `paper_height` | 10–50 mm, the paper itself |
| Slot thickness | `slot_thickness` | 0.4–2 mm, 0.6 by default; well over the thickness of the paper, so it slides in easily |
| Open back | `open_back` | window in the back, off by default |
| Key ring hole | `hole_size` | 3–8 mm across, smaller when the paper is lower than 13 mm |
| Add a paper cutter | `paper_cutter` | on by default; one cutter does for many labels |

The label comes with a cap that closes it after the paper is in. The key ring
goes through both.

The paper cutter is a frame with teeth around a window of exactly the paper
size. Pressed on paper on corrugated cardboard, it perforates the outline; the
text shows through the window, so it is easy to centre. The window also guides a
craft knife. A handwritten note in the 3D view marks it as optional; it is not in
the STL.

The edges and the cap reach 3 mm over the paper, less on paper lower than 18 mm.
The label is 2.7 mm thick plus the slot, a bit thinner with those narrower edges. That and the edges that hold the paper are fixed in the model on
purpose: they decide whether it prints without supports and keeps the paper in.

## Dev

```bash
pnpm --filter key-label dev    # http://localhost:5181/key-label/
```
