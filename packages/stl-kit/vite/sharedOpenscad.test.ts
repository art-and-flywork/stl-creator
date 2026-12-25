import { expect, test } from 'vitest'
import { splitOpenscad } from './sharedOpenscad'

const WASM = Buffer.from([0, 0x61, 0x73, 0x6d, 1, 0, 0, 0])
const source = (base64: string) => `before
function wasm(imports) {
  return _loadWasmModule(0, null, '${base64}', imports)
}
after`

test('takes the WebAssembly out of the JS', () => {
  const { code, wasm, fileName } = splitOpenscad(source(WASM.toString('base64')))
  expect(Buffer.from(wasm)).toEqual(WASM)
  expect(fileName).toMatch(/^shared\/openscad-[0-9a-f]{10}\.wasm$/)
  expect(code).toContain(`fetch('/${fileName}')`)
  expect(code).not.toContain(WASM.toString('base64'))
  expect(code).toMatch(/^before[\s\S]*after$/)
})

test('stops the build when the package looks different', () => {
  expect(() => splitOpenscad('export {}')).toThrow('No inline WebAssembly')
})
