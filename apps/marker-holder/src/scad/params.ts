import { loadStored, saveStored, toScad, type Range } from '@stl-creator/stl-kit'
import { scadDefaults } from './files'

export type Part = 'both' | 'holder' | 'wall'

export interface Params {
  part: Part
  columns: number
  rows: number
  tilt: number
  marker_d: number
  spacing: number
  hole_depth: number
}

const SETTINGS = ['part', 'columns', 'rows', 'tilt', 'marker_d', 'spacing', 'hole_depth'] as const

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
  tilt: { min: 0, max: 45, step: 1, unit: '°' },
  marker_d: { min: 8, max: 30, step: 0.5, unit: 'mm' },
  spacing: { min: 1.5, max: 10, step: 0.5, unit: 'mm' },
  hole_depth: { min: 15, max: 80, step: 1, unit: 'mm' },
} satisfies Record<string, Range>

// Fixed sizes in the model, to show the block's size in the app.
const PLAY = 1 // `play`: a hole is this much wider than the marker
const RIM = 3 // `rim`
const FLOOR = 3 // `floor_t`, also the base under the slope
const BACK = 4 + 0.3 + 3 // `back`: dovetail depth + play + 3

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
    tilt: clampRange(params.tilt, RANGES.tilt),
    marker_d: clampRange(params.marker_d, RANGES.marker_d),
    spacing: clampRange(params.spacing, RANGES.spacing),
    hole_depth: clampRange(params.hole_depth, RANGES.hole_depth),
  }
}

/** Outside size of the holder in mm, as the model builds it. */
export function holderSize(params: Params): { width: number; depth: number; height: number } {
  const p = clampParams(params)
  const pitch = p.marker_d + PLAY + p.spacing
  const across = (n: number) => n * pitch - p.spacing + 2 * RIM
  const along = p.hole_depth + FLOOR
  const a = (p.tilt * Math.PI) / 180
  const round = (n: number) => Math.round(n)
  return {
    width: round(across(p.columns)),
    depth: round(BACK + across(p.rows) * Math.cos(a) + along * Math.sin(a)),
    height: round(FLOOR + across(p.rows) * Math.sin(a) + along * Math.cos(a)),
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
