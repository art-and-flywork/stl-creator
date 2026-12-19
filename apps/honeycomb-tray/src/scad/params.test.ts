import { describe, expect, it } from 'vitest'
import {
  clampParams,
  clipSpan,
  DEFAULTS,
  fitLabelWidth,
  frontDropRange,
  labelBox,
  maxBottomHole,
  RANGES,
  toDefines,
} from './params'

describe('DEFAULTS', () => {
  it('come from honeycomb-tray.scad', () => {
    expect(DEFAULTS).toEqual({
      width: 112,
      height: 175,
      depth: 41,
      bottom_hole: 70,
      front_drop: 0,
      dividers: 0,
      label_text: '',
    })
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
    const p = clampParams({ ...DEFAULTS, width: 10, height: 10, depth: 1, bottom_hole: -5 })
    expect(p).toMatchObject({ width: RANGES.width.min, height: RANGES.height.min, depth: RANGES.depth.min, bottom_hole: 0 })
    expect(clipSpan(p)).toEqual({ across: 1, up: 1 })
  })
})

describe('lower front', () => {
  it('keeps at least 25 mm of front', () => {
    expect(frontDropRange(175).max).toBe(120)
    expect(clampParams({ ...DEFAULTS, height: 80, front_drop: 100 }).front_drop).toBe(25)
  })
})

describe('dividers', () => {
  it('are a whole number from 0 to 4', () => {
    expect(clampParams({ ...DEFAULTS, dividers: 7.4 }).dividers).toBe(4)
    expect(clampParams({ ...DEFAULTS, dividers: -1 }).dividers).toBe(0)
  })
})

describe('label', () => {
  it('fits between the round corners above the tray', () => {
    expect(labelBox(112)).toEqual({ width: 70, height: 22 })
  })

  it('is limited by height for short words and by width for long ones', () => {
    expect(fitLabelWidth(112, 2)).toBe(44)
    expect(fitLabelWidth(112, 10)).toBe(70)
  })

  it('passes font and width only when there is text', () => {
    const fit = { font: 'Roboto:style=Regular', width: 40 }
    expect(toDefines(DEFAULTS, fit)).not.toContain('label_width=40')
    expect(toDefines({ ...DEFAULTS, label_text: 'Bits' }, fit)).toEqual(
      expect.arrayContaining(['label_text="Bits"', 'font="Roboto:style=Regular"', 'label_width=40']),
    )
  })
})

describe('clipSpan', () => {
  it('puts the default clips 2 holes apart across and 3 up', () => {
    expect(clipSpan(DEFAULTS)).toEqual({ across: 2, up: 3 })
  })
})

describe('toDefines', () => {
  it('passes every setting', () => {
    expect(toDefines(DEFAULTS)).toEqual([
      'width=112',
      'height=175',
      'depth=41',
      'bottom_hole=70',
      'front_drop=0',
      'dividers=0',
      'label_text=""',
    ])
  })
})
