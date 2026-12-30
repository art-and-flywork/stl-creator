import { describe, expect, it } from 'vitest'
import { FONTS, namePreviewUrl, switchFamily } from './fontList'
import { DEFAULT_FONT, isFontsourceFont } from './fonts'

const font = (id: string) => FONTS.find((f) => f.id === id)!

describe('FONTS', () => {
  it('are 30 different fonts that can be loaded', () => {
    expect(new Set(FONTS.map((f) => f.id)).size).toBe(30)
    for (const { id, weights } of FONTS) for (const weight of weights) expect(isFontsourceFont({ id, weight })).toBe(true)
  })

  it('have the default font of every creator', () => {
    const defaults = [
      DEFAULT_FONT, // keycaps
      { id: 'fredoka', weight: 600 }, // keychain, key tag, honeycomb tray
      { id: 'playwrite-nl', weight: 400 }, // storage box
    ]
    for (const { id, weight } of defaults) expect(font(id)?.weights).toContain(weight)
  })
})

describe('switchFamily', () => {
  it('keeps the weight and italic when the font has them', () => {
    expect(switchFamily(font('rubik'), { weight: 600, italic: true })).toEqual({
      id: 'rubik',
      family: 'Rubik',
      weight: 600,
      italic: true,
    })
  })

  it('takes the closest weight otherwise, and drops italic', () => {
    expect(switchFamily(font('kalam'), { weight: 600, italic: true })).toMatchObject({ weight: 700, italic: false })
    expect(switchFamily(font('pacifico'), { weight: 900, italic: false }).weight).toBe(400)
  })
})

it('namePreviewUrl asks for every font once', () => {
  const url = new URL(namePreviewUrl())
  expect(url.searchParams.getAll('family')).toEqual(FONTS.map((f) => f.family))
  expect(url.searchParams.get('text')).toContain('F')
})
