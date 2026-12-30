import { describe, expect, it } from 'vitest'
import {
  clampParams,
  cornerRange,
  DEFAULTS,
  fileName,
  fitLines,
  pointRange,
  rimRange,
  swapLayer,
  textBox,
  textLines,
  toDefines,
} from './params'

describe('DEFAULTS', () => {
  it('come from key-tag.scad', () => {
    expect(DEFAULTS).toEqual({
      text_1: 'Bike',
      text_2: 'shed',
      length: 62,
      width: 26,
      point_length: 15,
      corner_radius: 4,
      hole_size: 5,
      thickness: 2,
      raised: 0.8,
      rim_width: 1.5,
    })
  })

  it('are within their own ranges', () => {
    expect(clampParams(DEFAULTS)).toEqual(DEFAULTS)
  })
})

describe('clampParams', () => {
  it('makes the triangle long enough for the hole', () => {
    expect(pointRange({ length: 62, hole_size: 8 }).min).toBe(14)
    expect(clampParams({ ...DEFAULTS, hole_size: 8, point_length: 9 }).point_length).toBe(14)
  })

  it('leaves room for the text on the smallest tag', () => {
    const small = clampParams({
      ...DEFAULTS,
      length: 1,
      width: 1,
      point_length: 99,
      corner_radius: 99,
      hole_size: 99,
      rim_width: 99,
    })
    expect(small).toMatchObject({ length: 35, width: 14, point_length: 15, corner_radius: 6, hole_size: 8, rim_width: 2 })
    expect(textBox(small).width).toBeGreaterThan(5)
    expect(textBox(small).height).toBeGreaterThan(5)
  })

  it('keeps the corners and the edge in proportion', () => {
    expect(cornerRange({ length: 62, width: 26, point_length: 15 }).max).toBe(12)
    expect(rimRange(14).max).toBe(2)
    expect(rimRange(50).max).toBe(4)
  })
})

describe('fitLines', () => {
  const ink = (width: number, height: number, offset = 0) => ({ width, height, offset })

  it('fits one line both ways', () => {
    expect(textBox(DEFAULTS)).toEqual({ width: 40, height: 19 })
    expect(fitLines(DEFAULTS, [ink(400, 50, 10)])).toEqual([[40, 5, 1]])
    expect(fitLines(DEFAULTS, [ink(100, 100)])).toEqual([[19, 19, 0]])
  })

  it('gives two lines the same letter size, with a gap between them', () => {
    const [first, second] = fitLines(DEFAULTS, [ink(100, 100), ink(50, 100)])
    expect(first[0]).toBeCloseTo(second[0] * 2, 1)
    expect(first[1] * 2.3).toBeCloseTo(19, 1)
  })

  it('is empty without text', () => {
    expect(fitLines(DEFAULTS, [])).toEqual([])
  })
})

describe('toDefines', () => {
  it('passes every setting, with the font and sizes of the text', () => {
    expect(toDefines(DEFAULTS, { font: 'Fredoka:style=SemiBold', sizes: [[20, 8, 0], [21, 8, 0.1]] })).toEqual([
      'text_1="Bike"',
      'text_2="shed"',
      'length=62',
      'width=26',
      'point_length=15',
      'corner_radius=4',
      'hole_size=5',
      'thickness=2',
      'raised=0.8',
      'rim_width=1.5',
      'font="Fredoka:style=SemiBold"',
      'line_sizes=[[20, 8, 0], [21, 8, 0.1]]',
    ])
  })

  it('leaves out blank lines, and all text without a font', () => {
    expect(textLines({ text_1: '  ', text_2: 'shed' })).toEqual(['shed'])
    expect(toDefines({ ...DEFAULTS, text_1: '  ' }, { font: 'x', sizes: [[1, 1, 0]] })).toContain('text_1=""')
    expect(toDefines(DEFAULTS)).toContain('text_1=""')
  })
})

describe('swapLayer', () => {
  it('is the first layer above the tag', () => {
    expect(swapLayer(2)).toBe(11)
    expect(swapLayer(1.4)).toBe(8)
    expect(swapLayer(2.2)).toBe(12)
  })
})

describe('fileName', () => {
  it('has the text in plain letters', () => {
    expect(fileName({ text_1: 'Bike', text_2: 'shed' })).toBe('Bike-shed-key-tag.stl')
    expect(fileName({ text_1: 'Café 2', text_2: '' })).toBe('Cafe-2-key-tag.stl')
    expect(fileName({ text_1: ' ', text_2: '' })).toBe('text-key-tag.stl')
  })
})
