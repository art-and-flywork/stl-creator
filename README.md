# stl-creator

Browser-based STL configurators: OpenSCAD in WebAssembly, sliders, a 3D
preview, and an STL download. Everything runs locally in the browser.

## Layout

```
apps/
  index/       Front page with all creators          :5170
  keycaps/     Keycap set for the Sofle keyboard     :5171
  single-keycap/   One keycap                        :5178
  vase/        Vase with bulges in the wall          :5172
  keychain/    Name tag with a ring                  :5173
  onigiri/     Rice mold (base, ring, press)         :5174
  honeycomb-tray/  Tray for the honeycomb wall       :5175
  marker-holder/   Angled marker holder + wall plate :5176
  storage-box/ Drawer box with a lid + text          :5177
  stackable-box/   Box that stacks, optional lid     :5184
  ice-cube-tray/   Ice cube tray in your own size    :5179
  key-label/   Key tag for a paper name card         :5181
  key-tag/     Key tag with raised text              :5183
  chair-leg-cap/   Soft cap for a chair leg          :5182
packages/
  stl-kit/     Shared render worker, viewer, fields, catalog
  keycap-kit/  Settings, panel and info shared by the two keycap apps
models/
  keycaps/     Keycap OpenSCAD model (one key and the Sofle set)
  vase/        Vase OpenSCAD model
  keychain/    Keychain OpenSCAD model
  onigiri/     Onigiri mold OpenSCAD model
  honeycomb-tray/  Honeycomb wall tray OpenSCAD model
  marker-holder/   Marker holder OpenSCAD model (uses the tray clip)
  storage-box/ Storage box OpenSCAD model
  stackable-box/   Stackable box OpenSCAD model
  ice-cube-tray/   Ice cube tray OpenSCAD model
  key-label/   Key tag OpenSCAD model
  key-tag/     Key tag with text OpenSCAD model
  chair-leg-cap/   Chair leg cap OpenSCAD model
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
