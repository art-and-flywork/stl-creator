import react from '@vitejs/plugin-react'
import type { UserConfig } from 'vite'
import { prerender } from './prerender.ts'
import { sharedOpenscad } from './sharedOpenscad.ts'

export { prerender }

/** Vite config of a creator. `base` and `port` are its path and dev port in the catalog. */
export function creatorConfig({ base, port }: { base: string; port: number }): UserConfig {
  return {
    plugins: [react(), sharedOpenscad(), prerender()],
    base,
    server: { port, strictPort: true },
    // the kit is linked from packages/; keep one copy of these
    resolve: { dedupe: ['react', 'react-dom', 'three', '@react-three/fiber'] },
    worker: { format: 'es', plugins: () => [sharedOpenscad()] },
    // pre-bundling would skip the plugin that takes the WebAssembly out
    optimizeDeps: { exclude: ['openscad-wasm-prebuilt'] },
  }
}
