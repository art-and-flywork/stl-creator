import { describe, expect, it } from 'vitest'
import { capSize, clampParams, cutterSize, DEFAULTS, holeRange, labelSize, thicknessRange, toDefines, visiblePaper } from './params'

describe('DEFAULTS', () => {
  it('come from key-label.scad', () => {
    expect(DEFAULTS).toEqual({
      paper_width: 38,
      paper_height: 18,
      slot_thickness: 0.4,
      frame: 3,
      tag_thickness: 3.2,
      slide_tolerance: 0.05,
      open_back: false,
      hole_size: 5,
      paper_cutter: true,
    })
  })
})

describe('clampParams', () => {
  it('keeps valid settings as they are', () => {
    const params = { ...DEFAULTS, open_back: true, paper_cutter: false }
    expect(clampParams(params)).toEqual(params)
  })

  it('keeps sizes within what prints and holds paper', () => {
    expect(clampParams({
        ...DEFAULTS,
        paper_width: 500,
        paper_height: 1,
        slot_thickness: 5,
        frame: 0,
        tag_thickness: 1,
        slide_tolerance: 2,
        hole_size: 20,
      })).toEqual({
      paper_width: 90,
      paper_height: 10,
      slot_thickness: 2,
      frame: 2,
      tag_thickness: 4,
      slide_tolerance: 0.6,
      open_back: false,
      hole_size: 5,
      paper_cutter: true,
    })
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

describe('thicknessRange', () => {
  it('leaves enough of the back behind the paper', () => {
    expect(thicknessRange(18, 0.4).min).toBe(3.2)
    expect(thicknessRange(10, 0.4).min).toBe(2.4)
  })
})

describe('labelSize', () => {
  it('counts the frame, the play and the key ring hole', () => {
    const size = labelSize(DEFAULTS)
    expect(size.width).toBeCloseTo(52.5)
    expect(size.height).toBeCloseTo(24.5)
    expect(size.thickness).toBeCloseTo(3.2)
  })

  it('gets thicker when the paper needs it', () => {
    expect(labelSize({ ...DEFAULTS, slot_thickness: 1.2 }).thickness).toBeCloseTo(4)
    expect(labelSize({ ...DEFAULTS, slot_thickness: 1.2, tag_thickness: 5 }).thickness).toBeCloseTo(5)
  })

  it('grows with the border', () => {
    expect(labelSize({ ...DEFAULTS, frame: 5 })).toMatchObject({ width: 58.5, height: 28.5 })
  })
})

describe('capSize', () => {
  it('counts the hole with its borders and the part over the paper', () => {
    expect(capSize(DEFAULTS)).toEqual({ width: 14, height: 24.5 })
  })
})

describe('visiblePaper', () => {
  it('leaves out what is under the edges and the cap', () => {
    expect(visiblePaper(DEFAULTS)).toEqual({ width: 32.5, height: 12.5 })
  })

  it('keeps more of low paper visible', () => {
    expect(visiblePaper({ ...DEFAULTS, paper_height: 12 }).height).toBeCloseTo(8.5)
  })
})

describe('toDefines', () => {
  it('passes every setting', () => {
    expect(toDefines({ ...DEFAULTS, open_back: true })).toEqual([
      'paper_width=38',
      'paper_height=18',
      'slot_thickness=0.4',
      'frame=3',
      'tag_thickness=3.2',
      'slide_tolerance=0.05',
      'open_back=true',
      'hole_size=5',
      'paper_cutter=true',
    ])
  })
})
