# Single keycap app

Browser app for one keycap, around `models/keycaps/key.scad` at the root of
the monorepo. The whole Sofle set is `apps/keycaps`.

- What both keycap apps use (settings, panel and info sections, share links)
  is in `packages/keycap-kit`; change it there.
- Both apps share their stored settings (`keycap-stl:params`), so the row
  profile and fit carry over from a test key to the whole set. A reset or a
  shared link leaves what only the other app uses alone.
- Links for a single key made before the split point at `/keycaps/`; that app
  sends them here (`otherCreatorLink`). Keep the `#set=` format working.
- Docs and comments in English.
