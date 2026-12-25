import { clampRange, pickSettings, toScad, type Range } from '@stl-creator/stl-kit'
import { scadDefaults } from './files'

export interface Params {
  paper_width: number
  paper_height: number
  open_back: boolean
  hole_size: number
}

const SETTINGS = ['paper_width', 'paper_height', 'open_back', 'hole_size'] as const

const scad = scadDefaults()

/** Defaults read from key-label.scad itself (only the settings, not its internals). */
export const DEFAULTS = pickSettings<Params>(scad, SETTINGS)

// fixed sizes of the model, for the size of the whole label
const FRAME = scad.frame as number
const PLAY = scad.play as number
const BACK = scad.back_t as number
const SLOT = scad.slot_t as number
const LIP = scad.lip as number
const RAMP = scad.ramp as number
const RING_GAP = scad.ring_gap as number

export const RANGES = {
  paper_width: { min: 20, max: 90, step: 1, unit: 'mm' },
  paper_height: { min: 10, max: 50, step: 1, unit: 'mm' },
  hole_size: { min: 3, max: 8, step: 0.5, unit: 'mm' },
} satisfies Record<string, Range>

/** Keep every setting in a valid range. */
export function clampParams(params: Params): Params {
  return {
    paper_width: clampRange(params.paper_width, RANGES.paper_width),
    paper_height: clampRange(params.paper_height, RANGES.paper_height),
    open_back: params.open_back === true,
    hole_size: clampRange(params.hole_size, RANGES.hole_size),
  }
}

/** Outside of the whole label in mm. */
export function labelSize(params: Params): { width: number; height: number; thickness: number } {
  const p = clampParams(params)
  return {
    width: FRAME + p.paper_width + PLAY + RAMP + RING_GAP + p.hole_size + FRAME,
    height: p.paper_height + PLAY + 2 * FRAME,
    thickness: BACK + SLOT + LIP,
  }
}

/** `-D name=value` overrides for every setting. */
export function toDefines(params: Params): string[] {
  return Object.entries(clampParams(params)).map(([name, value]) => `${name}=${toScad(value)}`)
}
