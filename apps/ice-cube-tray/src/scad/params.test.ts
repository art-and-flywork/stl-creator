import { describe, expect, it } from 'vitest'
import { clampParams, countRange, DEFAULTS, MAX_TRAY, toDefines, traySize } from './params'

describe('DEFAULTS', () => {
  it('come from ice-cube-tray.scad', () => {
    expect(DEFAULTS).toEqual({ cube_width: 30, cube_length: 30, cube_height: 25, columns: 5, rows: 3 })
  })
})

describe('countRange', () => {
  it('allows up to 10 small ice cubes', () => {
    expect(countRange(15).max).toBe(10)
  })

  it('allows fewer big ones, so the tray fits the printer', () => {
    expect(countRange(60).max).toBe(6)
    // 10 of these are 413 mm without the rim, 423 mm with it
    expect(countRange(40).max).toBe(9)
  })
})

describe('clampParams', () => {
  it('keeps valid settings as they are', () => {
    expect(clampParams(DEFAULTS)).toEqual(DEFAULTS)
  })

  it('drops columns that no longer fit when the ice cubes grow', () => {
    expect(clampParams({ ...DEFAULTS, cube_width: 60, columns: 10 }).columns).toBe(6)
  })

  it('uses whole ice cubes, at least one', () => {
    const p = clampParams({ ...DEFAULTS, columns: 2.4, rows: 0 })
    expect([p.columns, p.rows]).toEqual([2, 1])
  })
})

describe('traySize', () => {
  it('counts the walls, the floor and the rim', () => {
    const size = traySize(DEFAULTS)
    expect(size.width).toBeCloseTo(167.2)
    expect(size.length).toBeCloseTo(104.8)
    expect(size.height).toBeCloseTo(29.2)
  })

  it('never gets bigger than the printer', () => {
    const size = traySize({ cube_width: 60, cube_length: 60, cube_height: 50, columns: 10, rows: 10 })
    expect(Math.max(size.width, size.length)).toBeLessThanOrEqual(MAX_TRAY)
  })
})

describe('toDefines', () => {
  it('passes every setting', () => {
    expect(toDefines(DEFAULTS)).toEqual(['cube_width=30', 'cube_length=30', 'cube_height=25', 'columns=5', 'rows=3'])
  })
})
