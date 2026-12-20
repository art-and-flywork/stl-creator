import { loadStored, saveStored, toScad, type Range } from '@stl-creator/stl-kit'
import { scadDefaults } from './files'

export type Part = 'both' | 'holder' | 'wall'

export interface Params {
  part: Part
  columns: number
  rows: number
  angle: number
  marker_size: number
  divider: number
  cell_depth: number
}

const SETTINGS = ['part', 'columns', 'rows', 'angle', 'marker_size', 'divider', 'cell_depth'] as const

/** Defaults read from marker-holder.scad itself (only the settings, not its internals). */
export const DEFAULTS = Object.fromEntries(
  Object.entries(scadDefaults()).filter(([name]) => (SETTINGS as readonly string[]).includes(name)),
) as unknown as Params

export const PART_OPTIONS: { value: Part; label: string }[] = [
  { value: 'both', label: 'Holder + wall plate' },
  { value: 'holder', label: 'Holder' },
  { value: 'wall', label: 'Wall plate' },
]

export const RANGES = {
  columns: { min: 1, max: 10, step: 1 },
  rows: { min: 1, max: 8, step: 1 },
  angle: { min: 25, max: 60, step: 1, unit: '°' },
  marker_size: { min: 8, max: 30, step: 0.5, unit: 'mm' },
  divider: { min: 1.2, max: 6, step: 0.2, unit: 'mm' },
  cell_depth: { min: 15, max: 80, step: 1, unit: 'mm' },
} satisfies Record<string, Range>

// Fixed sizes in the model, to show the block's size in the app.
const PLAY = 1 // `play`: a cell is this much wider than the marker
const RIM = 2.4 // `rim`, also above the top row
const FLOOR = 2.4 // `floor_t`
const BASE = 3 // `base`
const BACK = 4 + 0.3 + 2 // `back`: dovetail depth + play + 2
const BACK_MIN = 35 // `back_min`

function clampRange(n: number, range: Range): number {
  const v = Number.isFinite(n) ? n : range.min
  return Math.min(range.max, Math.max(range.min, v))
}

/** Keep every setting in a valid range. */
export function clampParams(params: Params): Params {
  return {
    part: PART_OPTIONS.some((o) => o.value === params.part) ? params.part : 'both',
    columns: Math.round(clampRange(params.columns, RANGES.columns)),
    rows: Math.round(clampRange(params.rows, RANGES.rows)),
    angle: clampRange(params.angle, RANGES.angle),
    marker_size: clampRange(params.marker_size, RANGES.marker_size),
    divider: clampRange(params.divider, RANGES.divider),
    cell_depth: clampRange(params.cell_depth, RANGES.cell_depth),
  }
}

/** Outside size of the holder in mm, as the model builds it. */
export function holderSize(params: Params): { width: number; depth: number; height: number } {
  const p = clampParams(params)
  const cell = p.marker_size + PLAY
  const pitch = cell + p.divider
  const along = p.cell_depth + FLOOR
  const a = (p.angle * Math.PI) / 180
  const lowestRow = BASE + along * Math.sin(a) + (cell / 2) * Math.cos(a)
  // the top rises one row above the wall over the top row (room for the lattice)
  const topFront = lowestRow + (p.rows * pitch + cell / 2 + RIM) / Math.cos(a)
  return {
    width: Math.round(p.columns * pitch - p.divider + 2 * RIM),
    depth: Math.round(along * Math.cos(a) + (cell / 2) * Math.sin(a) + BACK),
    height: Math.round(Math.max(topFront, BACK_MIN)),
  }
}

/** `-D name=value` overrides for every setting. */
export function toDefines(params: Params): string[] {
  return Object.entries(clampParams(params)).map(([name, value]) => `${name}=${toScad(value)}`)
}

/** File name for the download, by part. */
export function fileName(part: Part): string {
  return { both: 'marker-holder.stl', holder: 'marker-holder-block.stl', wall: 'marker-holder-wall-plate.stl' }[part]
}

const STORAGE_KEY = 'marker-holder-stl:params'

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
