import { describe, expect, it } from 'vitest'
import { clampParams, DEFAULTS, fileName, holderSize, RANGES, toDefines } from './params'

describe('DEFAULTS', () => {
  it('come from marker-holder.scad', () => {
    expect(DEFAULTS).toEqual({
      part: 'both',
      columns: 4,
      rows: 3,
      tilt: 30,
      marker_d: 16,
      spacing: 3,
      hole_depth: 45,
    })
  })
})

describe('clampParams', () => {
  it('keeps counts whole and inside their range', () => {
    const p = clampParams({ ...DEFAULTS, columns: 30.4, rows: 0, tilt: 80 })
    expect(p).toMatchObject({ columns: RANGES.columns.max, rows: 1, tilt: 45 })
  })

  it('falls back to both parts for an unknown part', () => {
    expect(clampParams({ ...DEFAULTS, part: 'roof' as never }).part).toBe('both')
  })
})

describe('holderSize', () => {
  it('matches the model for the defaults', () => {
    // 4 × 20 − 3 + 6 = 83 wide; slope 63 mm, markers 48 mm deep at 30°
    expect(holderSize(DEFAULTS)).toEqual({ width: 83, depth: 86, height: 76 })
  })

  it('is a plain box when upright', () => {
    expect(holderSize({ ...DEFAULTS, tilt: 0 })).toEqual({ width: 83, depth: 70, height: 51 })
  })
})

describe('toDefines', () => {
  it('passes every setting', () => {
    expect(toDefines(DEFAULTS)).toEqual([
      'part="both"',
      'columns=4',
      'rows=3',
      'tilt=30',
      'marker_d=16',
      'spacing=3',
      'hole_depth=45',
    ])
  })
})

describe('fileName', () => {
  it('names the part', () => {
    expect(fileName('wall')).toBe('marker-holder-wall-plate.stl')
  })
})
