# Sofle keycap set

Web app to configure the
[Sofle DCS-based keycaps](https://github.com/mcbrwr/sofle-optimized-DCS-keycaps),
preview them in 3D and download STLs. OpenSCAD runs in the browser via
WebAssembly.

Type the legends, drag the sliders, choose a legend font from Google Fonts,
and download the STL of the whole set or one half. For one key, see
[single-keycap](../single-keycap). See
[PLAN.md](PLAN.md) for what is done and what is next.

## Development

From the root of the monorepo:

```bash
pnpm install
pnpm --filter keycaps dev
```

The keycap model lives in `models/keycaps` at the root of the monorepo.

## License

GPL-3.0, like OpenSCAD and the keycap model. See [LICENSE.md](LICENSE.md).
