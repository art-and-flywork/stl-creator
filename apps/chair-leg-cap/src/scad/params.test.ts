import { describe, expect, it } from 'vitest'
import { capSize, clampParams, cornerRange, DEFAULTS, toDefines } from './params'

describe('DEFAULTS', () => {
  it('come from chair-leg-cap.scad', () => {
    expect(DEFAULTS).toEqual({
      leg_width: 45.5,
      leg_thickness: 21.5,
      corner_radius: 8,
      angle: 25,
      height: 25,
      sole: 5,
      rib_depth: 0.4,
      wall: 2,
      squeeze: 0.4,
    })
  })
})

describe('clampParams', () => {
  it('keeps valid settings as they are', () => {
    expect(clampParams(DEFAULTS)).toEqual(DEFAULTS)
  })

  it('keeps the lean within what prints without supports', () => {
    expect(clampParams({ ...DEFAULTS, angle: 60 }).angle).toBe(40)
  })

  it('makes the corners fit a thinner leg', () => {
    expect(clampParams({ ...DEFAULTS, leg_thickness: 12 }).corner_radius).toBe(6)
  })
})

describe('cornerRange', () => {
  it('goes up to a round leg', () => {
    expect(cornerRange(25, 25).max).toBe(12.5)
    expect(cornerRange(40, 20).max).toBe(10)
  })
})

describe('capSize', () => {
  it('adds the walls to a straight leg', () => {
    const size = capSize({ ...DEFAULTS, angle: 0 })
    expect(size.length).toBeCloseTo(49.1)
    expect(size.width).toBeCloseTo(25.1)
    expect(size.height).toBe(30)
  })

  it('is longer on the floor when the leg leans', () => {
    expect(capSize(DEFAULTS).length).toBeCloseTo(54.2, 1)
  })
})

describe('toDefines', () => {
  it('passes every setting', () => {
    expect(toDefines(DEFAULTS)).toEqual([
      'leg_width=45.5',
      'leg_thickness=21.5',
      'corner_radius=8',
      'angle=25',
      'height=25',
      'sole=5',
      'rib_depth=0.4',
      'wall=2',
      'squeeze=0.4',
    ])
  })
})
