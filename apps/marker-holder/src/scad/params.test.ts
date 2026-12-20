import { describe, expect, it } from 'vitest'
import { clampParams, DEFAULTS, fileName, holderSize, RANGES, toDefines } from './params'

describe('DEFAULTS', () => {
  it('come from marker-holder.scad', () => {
    expect(DEFAULTS).toEqual({
      part: 'both',
      columns: 3,
      rows: 4,
      tilt: 45,
      marker_size: 16,
      divider: 1.6,
      cell_depth: 45,
    })
  })
})

describe('clampParams', () => {
  it('keeps counts whole and inside their range', () => {
    const p = clampParams({ ...DEFAULTS, columns: 30.4, rows: 0, tilt: 80 })
    expect(p).toMatchObject({ columns: RANGES.columns.max, rows: 1, tilt: 60 })
  })

  it('falls back to both parts for an unknown part', () => {
    expect(clampParams({ ...DEFAULTS, part: 'roof' as never }).part).toBe('both')
  })
})

describe('holderSize', () => {
  it('matches the model for the defaults', () => {
    // 3 × 18.6 − 1.6 + 4.8 = 59 wide; open face 77.6 mm, cells 47.4 mm deep at 45°
    expect(holderSize(DEFAULTS)).toEqual({ width: 59, depth: 95, height: 91 })
  })

  it('is a plain box when upright', () => {
    expect(holderSize({ ...DEFAULTS, tilt: 0 })).toEqual({ width: 59, depth: 84, height: 50 })
  })
})

describe('toDefines', () => {
  it('passes every setting', () => {
    expect(toDefines(DEFAULTS)).toEqual([
      'part="both"',
      'columns=3',
      'rows=4',
      'tilt=45',
      'marker_size=16',
      'divider=1.6',
      'cell_depth=45',
    ])
  })
})

describe('fileName', () => {
  it('names the part', () => {
    expect(fileName('wall')).toBe('marker-holder-wall-plate.stl')
  })
})
