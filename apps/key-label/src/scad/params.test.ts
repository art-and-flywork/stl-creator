import { describe, expect, it } from 'vitest'
import { clampParams, cutterSize, DEFAULTS, fileName, holeRange, labelSize, toDefines } from './params'

describe('DEFAULTS', () => {
  it('come from key-label.scad', () => {
    expect(DEFAULTS).toEqual({ part: 'both', paper_width: 38, paper_height: 18, slot_thickness: 0.4, open_back: false, hole_size: 5 })
  })
})

describe('clampParams', () => {
  it('keeps valid settings as they are', () => {
    const params = { ...DEFAULTS, open_back: true }
    expect(clampParams(params)).toEqual(params)
  })

  it('keeps sizes within what prints and holds paper', () => {
    expect(clampParams({ ...DEFAULTS, paper_width: 500, paper_height: 1, slot_thickness: 5, hole_size: 20 })).toEqual({
      part: 'both',
      paper_width: 90,
      paper_height: 10,
      slot_thickness: 2,
      open_back: false,
      hole_size: 5,
    })
  })
})

describe('part', () => {
  it('falls back to the label for older saved settings and unknown parts', () => {
    expect(clampParams({ ...DEFAULTS, part: undefined as never }).part).toBe('both')
    expect(clampParams({ ...DEFAULTS, part: 'closed' as never }).part).toBe('both')
    expect(clampParams({ ...DEFAULTS, part: 'cutter' }).part).toBe('cutter')
  })

  it('names the download', () => {
    expect(fileName('both')).toBe('key-label.stl')
    expect(fileName('cutter')).toBe('key-label-paper-cutter.stl')
  })
})

describe('cutterSize', () => {
  it('counts the frame around the paper and the teeth', () => {
    const size = cutterSize(DEFAULTS)
    expect(size.width).toBeCloseTo(56)
    expect(size.height).toBeCloseTo(36)
    expect(size.thickness).toBeCloseTo(4.4)
  })
})

describe('holeRange', () => {
  it('allows a smaller hole in a low label', () => {
    expect(holeRange(10).max).toBe(5)
    expect(holeRange(18).max).toBe(8)
  })
})

describe('labelSize', () => {
  it('counts the frame, the play and the key ring hole', () => {
    const size = labelSize(DEFAULTS)
    expect(size.width).toBeCloseTo(52.5)
    expect(size.height).toBeCloseTo(24.5)
    expect(size.thickness).toBeCloseTo(2.6)
  })

  it('gets thicker with a thicker slot', () => {
    expect(labelSize({ ...DEFAULTS, slot_thickness: 1 }).thickness).toBeCloseTo(3.2)
  })
})

describe('toDefines', () => {
  it('passes every setting', () => {
    expect(toDefines({ ...DEFAULTS, open_back: true })).toEqual([
      'part="both"',
      'paper_width=38',
      'paper_height=18',
      'slot_thickness=0.4',
      'open_back=true',
      'hole_size=5',
    ])
  })
})
