import { describe, expect, it } from 'vitest'
import { clampParams, DEFAULTS, fileName, holderSize, RANGES, toDefines } from './params'

describe('DEFAULTS', () => {
  it('come from marker-holder.scad', () => {
    expect(DEFAULTS).toEqual({
      part: 'both',
      columns: 3,
      rows: 4,
      angle: 30,
      marker_size: 16,
      divider: 1.6,
      cell_depth: 45,
    })
  })
})

describe('clampParams', () => {
  it('keeps counts whole and inside their range', () => {
    const p = clampParams({ ...DEFAULTS, columns: 30.4, rows: 0, angle: 5 })
    expect(p).toMatchObject({ columns: RANGES.columns.max, rows: 1, angle: 25 })
  })

  it('falls back to both parts for an unknown part', () => {
    expect(clampParams({ ...DEFAULTS, part: 'roof' as never }).part).toBe('both')
  })
})

describe('holderSize', () => {
  it('matches the model for the defaults', () => {
    // 3 × 18.6 − 1.6 + 4.8 = 59 wide; cells 47.4 mm deep at 30°, 4 rows and the raised top in front
    expect(holderSize(DEFAULTS)).toEqual({ width: 59, depth: 52, height: 133 })
  })

  it('gets taller and shallower when steeper', () => {
    expect(holderSize({ ...DEFAULTS, angle: 60 })).toEqual({ width: 59, depth: 37, height: 219 })
  })
})

describe('toDefines', () => {
  it('passes every setting', () => {
    expect(toDefines(DEFAULTS)).toEqual([
      'part="both"',
      'columns=3',
      'rows=4',
      'angle=30',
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
