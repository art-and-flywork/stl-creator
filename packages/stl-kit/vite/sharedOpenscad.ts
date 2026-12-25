// The OpenSCAD package carries its 8 MB WebAssembly file as base64 text inside
// its JS. This plugin takes it out and gives it one address on the whole site,
// so visitors download it once and not again for every creator.
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import type { Connect, Plugin } from 'vite'

/** Folder for files that all creators share: `dist/shared` in an app, `/shared` on the site. */
const SHARED_DIR = 'shared'

// `function wasm(imports) { return _loadWasmModule(0, null, '<base64>', imports) }`
const INLINE_WASM = /return _loadWasmModule\(0, null, '([^']+)', imports\)/

export interface SplitOpenscad {
  /** The package's JS, loading the WebAssembly from `url`. */
  code: string
  wasm: Uint8Array
  /** Path on the site, without the leading slash. */
  fileName: string
}

export function splitOpenscad(source: string): SplitOpenscad {
  const match = INLINE_WASM.exec(source)
  if (!match) throw new Error('No inline WebAssembly found in openscad-wasm-prebuilt; did its build change?')
  const wasm = Buffer.from(match[1], 'base64')
  const hash = createHash('sha256').update(wasm).digest('hex').slice(0, 10)
  const fileName = `${SHARED_DIR}/openscad-${hash}.wasm`
  // Compiles while it downloads, once per worker; every render makes its own
  // instance. A failed download is forgotten, so the next render tries again.
  const load = `return (globalThis.__openscadModule ??= WebAssembly.compileStreaming(fetch('/${fileName}')).catch((error) => {
    globalThis.__openscadModule = undefined;
    throw error;
  }))`
  const code = source.slice(0, match.index) + load + source.slice(match.index + match[0].length)
  return { code, wasm, fileName }
}

let split: SplitOpenscad | undefined

function openscad(): SplitOpenscad {
  split ??= splitOpenscad(readFileSync(fileURLToPath(import.meta.resolve('openscad-wasm-prebuilt')), 'utf8'))
  return split
}

const serveWasm: Connect.NextHandleFunction = (request, response, next) => {
  if (request.url?.split('?')[0] !== `/${openscad().fileName}`) return next()
  response.setHeader('Content-Type', 'application/wasm')
  response.end(openscad().wasm)
}

/** Needed in both `plugins` and `worker.plugins`: OpenSCAD runs in the worker. */
export function sharedOpenscad(): Plugin {
  return {
    name: 'shared-openscad',
    transform: {
      filter: { id: /openscad-wasm-prebuilt[\\/]dist[\\/]openscad\.js/ },
      handler: () => ({ code: openscad().code, map: null }),
    },
    generateBundle() {
      const { fileName, wasm } = openscad()
      this.emitFile({ type: 'asset', fileName, source: wasm })
    },
    configureServer: (server) => void server.middlewares.use(serveWasm),
    configurePreviewServer: (server) => void server.middlewares.use(serveWasm),
  }
}
