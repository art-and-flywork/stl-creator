import { describe, expect, it } from 'vitest'
import { isFontsourceFont, loadFont } from './fonts'

describe('isFontsourceFont', () => {
  it('accepts Fontsource ids', () => {
    expect(isFontsourceFont({ id: 'source-sans-3', weight: 400 })).toBe(true)
  })

  it('rejects ids and weights that would change the URL', () => {
    expect(isFontsourceFont({ id: '../../gh/someone/repo', weight: 400 })).toBe(false)
    expect(isFontsourceFont({ id: 'roboto?x=', weight: 400 })).toBe(false)
    expect(isFontsourceFont({ id: 'roboto', weight: '400/../x' as unknown as number })).toBe(false)
  })
})

it('loadFont refuses an unknown font before fetching anything', async () => {
  await expect(loadFont({ id: '../x', family: 'x', weight: 400, italic: false })).rejects.toThrow('Unknown font')
})
