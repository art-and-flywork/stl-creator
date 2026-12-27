// Puts the first render of the page in the built index.html. Crawlers that
// don't run JavaScript (most AI assistants) and visitors on a slow connection
// then get the texts, settings, print tips and FAQ right away. In the browser
// main.tsx renders the app afresh over it, with the visitor's own settings.
import react from '@vitejs/plugin-react'
import { rm } from 'node:fs/promises'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build, type Plugin, type ResolvedConfig } from 'vite'
import { sharedOpenscad } from './sharedOpenscad.ts'

const ROOT = '<div id="root"></div>'
const ENTRY = 'virtual:prerender'

const entry: Plugin = {
  name: 'prerender-entry',
  resolveId: (id) => (id === ENTRY ? `\0${ENTRY}` : undefined),
  load: (id) =>
    id === `\0${ENTRY}`
      ? `import { createElement } from 'react'
         import { renderToStaticMarkup } from 'react-dom/server'
         import App from '/src/App.tsx'
         export const render = () => renderToStaticMarkup(createElement(App))`
      : undefined,
}

/** Fills the empty root element of a page with the app's markup. */
export function fillRoot(html: string, markup: string): string {
  if (!html.includes(ROOT)) throw new Error(`index.html has no ${ROOT} to prerender into`)
  const headings = markup.match(/<h1[\s>]/g)?.length ?? 0
  if (headings === 0) throw new Error('The prerendered page has no h1; did the app fail to render?')
  if (headings > 1) throw new Error(`The prerendered page has ${headings} h1s; keep one per page`)
  // a function, so that $ in the texts is left alone
  return html.replace(ROOT, () => `<div id="root">${markup}</div>`)
}

async function renderApp({ root, base }: ResolvedConfig): Promise<string> {
  // inside the app, so that Node finds React and the other packages
  const outDir = join(root, 'node_modules/.prerender')
  await build({
    root,
    base,
    configFile: false,
    logLevel: 'warn',
    publicDir: false,
    plugins: [react(), entry],
    worker: { format: 'es', plugins: () => [sharedOpenscad()] },
    build: { ssr: true, outDir, emptyOutDir: true, rolldownOptions: { input: ENTRY, output: { entryFileNames: 'app.mjs' } } },
  })
  const { render } = await import(pathToFileURL(join(outDir, 'app.mjs')).href)
  const markup = render()
  await rm(outDir, { recursive: true })
  return markup
}

export function prerender(): Plugin {
  let config: ResolvedConfig
  return {
    name: 'prerender',
    apply: 'build',
    configResolved: (resolved) => void (config = resolved),
    transformIndexHtml: { order: 'post', handler: async (html) => fillRoot(html, await renderApp(config)) },
  }
}
