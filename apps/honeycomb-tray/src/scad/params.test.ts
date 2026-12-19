import { describe, expect, it } from 'vitest'
import { clampParams, clipSpan, DEFAULTS, maxBottomHole, RANGES, toDefines } from './params'

describe('DEFAULTS', () => {
  it('come from honeycomb-tray.scad', () => {
    expect(DEFAULTS).toEqual({ width: 112, height: 175, depth: 41, bottom_hole: 70 })
  })
})

describe('maxBottomHole', () => {
  it('is the inside width', () => {
    expect(maxBottomHole(112)).toBe(106)
  })
})

describe('clampParams', () => {
  it('caps the bottom opening at the inside width', () => {
    expect(clampParams({ ...DEFAULTS, width: 80, bottom_hole: 200 }).bottom_hole).toBe(74)
  })

  it('keeps the box big enough for four clips', () => {
    const p = clampParams({ width: 10, height: 10, depth: 1, bottom_hole: -5 })
    expect(p).toEqual({ width: RANGES.width.min, height: RANGES.height.min, depth: RANGES.depth.min, bottom_hole: 0 })
    expect(clipSpan(p)).toEqual({ across: 1, up: 1 })
  })
})

describe('clipSpan', () => {
  it('puts the default clips 2 holes apart across and 3 up', () => {
    expect(clipSpan(DEFAULTS)).toEqual({ across: 2, up: 3 })
  })
})

describe('toDefines', () => {
  it('passes every setting', () => {
    expect(toDefines(DEFAULTS)).toEqual(['width=112', 'height=175', 'depth=41', 'bottom_hole=70'])
  })
})
