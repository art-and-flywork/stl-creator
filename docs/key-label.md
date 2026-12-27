# Key tag creator

Browser app for the OpenSCAD model in `models/key-label/`. Settings are
passed as `-D` overrides; the `.scad` file is not patched by the app.

## Settings

| UI | OpenSCAD | Notes |
| --- | --- | --- |
| Length | `paper_width` | 20–90 mm, the paper itself |
| Width | `paper_height` | 10–50 mm, the paper itself |
| Paper thickness | `slot_thickness` | 0.2–2 mm, 0.4 by default; a bit more than the paper |
| Border width | `frame` | 2–8 mm, 3 by default; around the paper and the key ring hole |
| Tag thickness | `tag_thickness` | up to 8 mm, 3.2 by default; the minimum depends on the paper. Extra goes into the back |
| Slide tolerance | `slide_tolerance` | 0–0.6 mm on each side of the cap, 0.05 by default; higher is looser |
| Open back | `open_back` | window in the back, off by default |
| Key ring hole | `hole_size` | 3–8 mm across, smaller when the paper is lower than 13 mm |
| Add a paper cutter | `paper_cutter` | on by default; one cutter does for many labels |

The tag comes with a cap that closes it after the paper is in. The key ring
goes through both.

The paper cutter is a frame with teeth around a window of exactly the paper
size. Pressed on paper on corrugated cardboard, it perforates the outline; the
text shows through the window, so it is easy to centre. The window also guides a
craft knife. Handwritten notes in the 3D view mark it as optional and say what the
cap is for; they are not in the STL.

The edges and the cap reach 3 mm over the paper, less on paper lower than 18 mm.
The edges that hold the paper are fixed in the model on
purpose: they decide whether it prints without supports and keeps the paper in.

## Dev

```bash
pnpm --filter key-label dev    # http://localhost:5181/key-label/
```
