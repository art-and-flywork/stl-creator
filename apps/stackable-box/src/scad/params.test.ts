import { describe, expect, it } from 'vitest'
import { modelFiles, MODEL_FILE } from './files'
import { clampParams, DEFAULTS, fileName, FIXED, insideSize, stackStep, toDefines, toStackDefines } from './params'

describe('DEFAULTS', () => {
  it('come from stackable-box.scad', () => {
    expect(DEFAULTS).toEqual({
      part: 'box',
      width: 164,
      length: 240,
      height: 122,
      corner_radius: 8,
      wall: 1.6,
      floor_t: 3,
      bottom_grooves: true,
      holes: true,
      hole_size: 12,
      front_grip: true,
      label: true,
      label_width: 70,
      label_height: 30,
      stack_play: 0.3,
    })
  })

  it('are all within their ranges', () => {
    expect(clampParams(DEFAULTS)).toEqual(DEFAULTS)
  })

  it('hold 3 × 2 standard food cans of 76.2 × 112.7 mm without the front grip, with a box on top', () => {
    const inside = insideSize(DEFAULTS)
    expect(inside.length).toBeGreaterThan(3 * 76.2)
    expect(inside.width).toBeGreaterThan(2 * 76.2)
    // and room for a bottom that sags a little
    expect(inside.height).toBeGreaterThan(112.7 + 2)
  })
})

describe('fixed sizes', () => {
  it('are the same as in the model', () => {
    for (const [name, value] of Object.entries(FIXED)) expect(modelFiles[MODEL_FILE]).toContain(`\n${name} = ${value};`)
  })
})

describe('sizes', () => {
  it('leave out the walls, the ledge, the bottom and the foot of the next box', () => {
    expect(insideSize(DEFAULTS)).toEqual({ width: 156, length: 232, height: 115.2 })
    expect(stackStep(DEFAULTS)).toBe(118.2)
  })
})

describe('clampParams', () => {
  it('keeps sizes in range and repairs an unknown part', () => {
    const p = clampParams({ ...DEFAULTS, part: 'stack' as never, width: 5, height: 9999 })
    expect(p).toMatchObject({ part: 'box', width: 50, height: 400 })
  })
})

describe('hole size', () => {
  it('goes from 4 mm for small things to 16 mm', () => {
    expect(clampParams({ ...DEFAULTS, hole_size: 1 }).hole_size).toBe(4)
    expect(clampParams({ ...DEFAULTS, hole_size: 30 }).hole_size).toBe(16)
  })
})

describe.each(['bottom_grooves', 'front_grip'] as const)('%s', (name) => {
  it('is on by default and can be turned off', () => {
    expect(toDefines(DEFAULTS)).toContain(`${name}=true`)
    expect(toDefines({ ...DEFAULTS, [name]: false })).toContain(`${name}=false`)
  })
})

describe('defines', () => {
  it('pass every setting', () => {
    const defines = toDefines(DEFAULTS)
    expect(defines).toHaveLength(Object.keys(DEFAULTS).length)
    expect(defines).toEqual(expect.arrayContaining(['part="box"', 'width=164', 'holes=true', 'stack_play=0.3']))
  })

  it('only change the part for the stacked view', () => {
    const defines = toDefines({ ...DEFAULTS, part: 'lid' })
    expect(toStackDefines(defines)).toEqual(['part="stack"', ...defines.slice(1)])
  })
})

describe('the front opening of 1.0', () => {
  it('is ignored in older settings and links', () => {
    expect(clampParams({ ...DEFAULTS, front_opening: true } as never)).toEqual(DEFAULTS)
  })
})

describe('fileName', () => {
  it('names the parts', () => {
    expect(['box', 'lid', 'both'].map((p) => fileName(p as never))).toEqual([
      'stackable-box.stl',
      'stackable-box-lid.stl',
      'stackable-box-with-lid.stl',
    ])
  })
})
