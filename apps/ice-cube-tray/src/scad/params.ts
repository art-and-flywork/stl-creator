import { loadStored, saveStored, toScad, type Range } from '@stl-creator/stl-kit'
import { scadDefaults } from './files'

export interface Params {
  cube_width: number
  cube_length: number
  cube_height: number
  columns: number
  rows: number
}

const SETTINGS: readonly string[] = ['cube_width', 'cube_length', 'cube_height', 'columns', 'rows']

const scad = scadDefaults()

/** Defaults read from ice-cube-tray.scad itself (only the settings, not its internals). */
export const DEFAULTS = Object.fromEntries(
  Object.entries(scad).filter(([name]) => SETTINGS.includes(name)),
) as unknown as Params

// fixed sizes of the model, for the size of the whole tray
const WALL = scad.wall as number
const FLOOR = scad.floor_t as number
const RIM = scad.rim_h as number

/** Longest side of a tray that still fits a big printer (mm). */
export const MAX_TRAY = 420
const MAX_COUNT = 10

export const RANGES = {
  cube_width: { min: 15, max: 60, step: 1, unit: 'mm' },
  cube_length: { min: 15, max: 60, step: 1, unit: 'mm' },
  cube_height: { min: 10, max: 50, step: 1, unit: 'mm' },
} satisfies Record<string, Range>

/** How many ice cubes of this size fit next to each other. */
export function countRange(cubeSize: number): Range {
  return { min: 1, max: Math.min(MAX_COUNT, Math.floor((MAX_TRAY - WALL) / (cubeSize + WALL))), step: 1 }
}

function clampRange(n: number, range: Range): number {
  return Math.min(range.max, Math.max(range.min, n))
}

/** Keep every setting in a valid range, and the tray on the printer. */
export function clampParams(params: Params): Params {
  const cube_width = clampRange(params.cube_width, RANGES.cube_width)
  const cube_length = clampRange(params.cube_length, RANGES.cube_length)
  return {
    cube_width,
    cube_length,
    cube_height: clampRange(params.cube_height, RANGES.cube_height),
    columns: clampRange(Math.round(params.columns), countRange(cube_width)),
    rows: clampRange(Math.round(params.rows), countRange(cube_length)),
  }
}

/** Outside of the whole tray in mm. */
export function traySize(params: Params): { width: number; length: number; height: number } {
  const p = clampParams(params)
  return {
    width: p.columns * (p.cube_width + WALL) + WALL,
    length: p.rows * (p.cube_length + WALL) + WALL,
    height: FLOOR + p.cube_height + RIM,
  }
}

/** `-D name=value` overrides for every setting. */
export function toDefines(params: Params): string[] {
  return Object.entries(clampParams(params)).map(([name, value]) => `${name}=${toScad(value)}`)
}

const STORAGE_KEY = 'ice-cube-tray-stl:params'

export function loadParams(): Params {
  return loadStored(STORAGE_KEY, { ...DEFAULTS }, (defaults, saved) =>
    clampParams({
      ...defaults,
      ...Object.fromEntries(Object.entries(saved as object).filter(([k]) => k in defaults)),
    }),
  )
}

export function saveParams(params: Params) {
  saveStored(STORAGE_KEY, clampParams(params))
}
