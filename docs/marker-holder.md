# Angled marker holder creator

Browser app for the OpenSCAD model in `models/marker-holder/`. Settings are
passed as `-D` overrides; the `.scad` files are not patched by the app.

The model includes the wall clip from `models/honeycomb-tray/clip.scad`, so
the app loads both model folders into the render worker under `/models/`
(see `src/scad/files.ts`).

## Settings

| UI | OpenSCAD | Notes |
| --- | --- | --- |
| Side by side | `columns` | 1–10 markers |
| Rows | `rows` | 1–8 rows, front to back |
| Angle | `tilt` | 0–45°; the markers lean forward |
| Marker thickness | `marker_d` | 8–30 mm; the hole is 1 mm wider |
| Space between | `spacing` | 1.5–10 mm of material between holes |
| Hole depth | `hole_depth` | 15–80 mm |
| Parts | `part` | Holder + wall plate, holder only, or wall plate only; also sets the file name |

Under Parts the app shows the holder's outside size (`holderSize()` in
`src/scad/params.ts` mirrors the model; keep them in step).

## Dev

```bash
pnpm --filter marker-holder dev    # http://localhost:5176/marker-holder/
```
