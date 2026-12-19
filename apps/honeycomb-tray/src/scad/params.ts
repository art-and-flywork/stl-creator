import { loadStored, saveStored, toScad, type Range } from '@stl-creator/stl-kit'
import { scadDefaults } from './files'

export interface Params {
  width: number
  height: number
  depth: number
  bottom_hole: number
}

const SETTINGS = ['width', 'height', 'depth', 'bottom_hole'] as const

/** Defaults read from honeycomb-tray.scad itself (only the settings, not its internals). */
export const DEFAULTS = Object.fromEntries(
  Object.entries(scadDefaults()).filter(([name]) => (SETTINGS as readonly string[]).includes(name)),
) as unknown as Params

/** Matches `wall` in models/honeycomb-tray: front, sides and back plate. */
export const WALL = 3

/** Holes in the honeycomb wall: side to side and up and down (as in the model). */
export const CLIP_PITCH_X = 41
export const CLIP_PITCH_Z = 47.2

// The smallest box that still takes four clips (see min_width / min_height
// in the model), rounded up to whole millimetres.
export const RANGES = {
  width: { min: 72, max: 250, step: 1, unit: 'mm' },
  height: { min: 80, max: 250, step: 1, unit: 'mm' },
  depth: { min: 20, max: 150, step: 1, unit: 'mm' },
  bottom_hole: { min: 0, max: 250 - 2 * WALL, step: 1, unit: 'mm' },
} satisfies Record<string, Range>

function clampRange(n: number, range: Range): number {
  return Math.min(range.max, Math.max(range.min, n))
}

/** Widest bottom opening: the whole inside, so the side walls stay as feet. */
export function maxBottomHole(width: number): number {
  return clampRange(width, RANGES.width) - 2 * WALL
}

/** Slider range for the bottom opening, capped by the inside width. */
export function bottomHoleRange(width: number): Range {
  return { ...RANGES.bottom_hole, max: maxBottomHole(width) }
}

/** Keep every setting in a valid range (including the opening vs the width). */
export function clampParams(params: Params): Params {
  const width = clampRange(params.width, RANGES.width)
  return {
    width,
    height: clampRange(params.height, RANGES.height),
    depth: clampRange(params.depth, RANGES.depth),
    bottom_hole: clampRange(params.bottom_hole, bottomHoleRange(width)),
  }
}

/** How many wall holes apart the clips are, side to side and up and down. */
export function clipSpan(params: Params): { across: number; up: number } {
  const p = clampParams(params)
  // clip outline 22.89 × 20.33 mm, margins 3.5 and 6 mm (see the model)
  return {
    across: Math.floor((p.width - 2 * 3.5 - 22.89) / CLIP_PITCH_X),
    up: Math.floor((p.height - 2 * 6 - 20.33) / CLIP_PITCH_Z),
  }
}

/** `-D name=value` overrides for every setting. */
export function toDefines(params: Params): string[] {
  return Object.entries(clampParams(params)).map(([name, value]) => `${name}=${toScad(value)}`)
}

const STORAGE_KEY = 'honeycomb-tray-stl:params'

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
