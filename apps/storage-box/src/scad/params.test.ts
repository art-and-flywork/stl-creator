import { describe, expect, it } from 'vitest'
import { modelFiles, MODEL_FILE } from './files'
import {
  clampParams,
  cornerRange,
  DEFAULTS,
  fitLabelWidth,
  FLOOR,
  insideSize,
  LABEL_MARGIN,
  LABEL_SHARE,
  labelBox,
  LID_TOP,
  LID_WALL,
  toClosedDefines,
  toDefines,
} from './params'

describe('DEFAULTS', () => {
  it('come from storage-box.scad', () => {
    expect(DEFAULTS).toEqual({
      part: 'both',
      length: 160,
      width: 80,
      height: 130,
      corner_radius: 4,
      wall: 1.6,
      lid_play: 0.2,
      label_text: 'Crackers',
      label_depth: 0.6,
    })
  })
})

describe('fixed sizes', () => {
  it('are the same as in the model', () => {
    const source = modelFiles[MODEL_FILE]
    for (const [name, value] of Object.entries({
      floor_t: FLOOR,
      lid_top: LID_TOP,
      lid_wall: LID_WALL,
      label_margin: LABEL_MARGIN,
      label_share: LABEL_SHARE,
    }))
      expect(source).toContain(`\n${name} = ${value};`)
  })
})

describe('clampParams', () => {
  it('allows boxes from 10 mm high', () => {
    expect(clampParams({ ...DEFAULTS, height: 10 }).height).toBe(10)
    expect(clampParams({ ...DEFAULTS, height: 3 }).height).toBe(10)
  })

  it('keeps the corners smaller than half the shortest side', () => {
    expect(cornerRange(160, 21).max).toBe(9)
    expect(clampParams({ ...DEFAULTS, width: 20, corner_radius: 30 }).corner_radius).toBe(9)
  })

  it('falls back to both parts for an unknown part', () => {
    expect(clampParams({ ...DEFAULTS, part: 'closed' as never }).part).toBe('both')
  })
})

describe('insideSize', () => {
  it('leaves out the walls, the lid and the bottom', () => {
    expect(insideSize(DEFAULTS)).toEqual({ length: 154, width: 74, height: 126.4 })
  })
})

describe('label', () => {
  it('fits the lid both ways', () => {
    expect(labelBox(DEFAULTS)).toEqual({ width: 148, height: 48 })
    expect(fitLabelWidth(DEFAULTS, 2)).toBe(96)
    expect(fitLabelWidth(DEFAULTS, 10)).toBe(148)
  })
})

describe('toDefines', () => {
  const fit = { font: 'Playwrite NL:style=Regular', width: 40, shift: -1.5 }

  it('passes every setting, with the font and width of the text', () => {
    expect(toDefines(DEFAULTS, fit)).toEqual([
      'part="both"',
      'length=160',
      'width=80',
      'height=130',
      'corner_radius=4',
      'wall=1.6',
      'lid_play=0.2',
      'label_text="Crackers"',
      'label_depth=0.6',
      'font="Playwrite NL:style=Regular"',
      'label_width=40',
      'label_shift=-1.5',
    ])
  })

  it('leaves the text out when it is blank or has no font', () => {
    expect(toDefines(DEFAULTS)).toContain('label_text=""')
    expect(toDefines({ ...DEFAULTS, label_text: '  ' }, fit)).toContain('label_text=""')
  })
})

describe('toClosedDefines', () => {
  it('only changes the part', () => {
    const defines = toDefines({ ...DEFAULTS, part: 'lid' })
    expect(toClosedDefines(defines)).toEqual(['part="closed"', ...defines.slice(1)])
  })
})
