# stl-creator

Browser-based STL configurators: OpenSCAD in WebAssembly, sliders, a 3D
preview, and an STL download. Everything runs locally in the browser.

## Layout

```
apps/
  index/       Front page with all creators          :5170
  keycaps/     Sofle split-keyboard keycaps          :5171
  vase/        Vase with bulges in the wall          :5172
  keychain/    Name tag with a ring                  :5173
  onigiri/     Rice mold (base, ring, press)         :5174
  honeycomb-tray/  Tray for the honeycomb wall       :5175
  marker-holder/   Angled marker holder + wall plate :5176
packages/
  stl-kit/     Shared render worker, viewer, fields, catalog
models/
  keycaps/     Keycap OpenSCAD model
  vase/        Vase OpenSCAD model
  keychain/    Keychain OpenSCAD model
  onigiri/     Onigiri mold OpenSCAD model
  honeycomb-tray/  Honeycomb wall tray OpenSCAD model
  marker-holder/   Marker holder OpenSCAD model (uses the tray clip)
scripts/       Model checks, thumbnails, site assembly
```

Dev ports are fixed; the catalog uses them during development.

## Development

Needs Node 24 and pnpm (`corepack enable` picks the version from
`package.json`).

```bash
pnpm install
pnpm dev                    # every app, on its own port
pnpm --filter vase dev      # one app
pnpm build
pnpm lint
pnpm test
```

## License

© Art & Flywork. The apps and the models in this repository are licensed
under the GNU Affero General Public License v3.0 or later
(AGPL-3.0-or-later); see [LICENSE](LICENSE). The apps bundle OpenSCAD (GPL).
STL files made with the creators are free to use, also commercially.
