import { clampRange, pickSettings, toScad, type Range } from '@stl-creator/stl-kit'
import { scadDefaults } from './files'

export type Part = 'both' | 'cutter' | 'all'

export const PART_OPTIONS: { value: Part; label: string }[] = [
  { value: 'both', label: 'Label' },
  { value: 'cutter', label: 'Paper cutter' },
  { value: 'all', label: 'All' },
]

export interface Params {
  part: Part
  paper_width: number
  paper_height: number
  slot_thickness: number
  open_back: boolean
  hole_size: number
}

const SETTINGS = ['part', 'paper_width', 'paper_height', 'slot_thickness', 'open_back', 'hole_size'] as const

const scad = scadDefaults()

/** Defaults read from key-label.scad itself (only the settings, not its internals). */
export const DEFAULTS = pickSettings<Params>(scad, SETTINGS)

// fixed sizes of the model, for the size of the whole label
const FRAME = scad.frame as number
const PLAY = scad.play as number
const BACK = scad.back_t as number
const LIP = scad.lip as number
const CUTTER_RIM = scad.cutter_rim as number
const CUTTER_THICKNESS = (scad.cutter_t as number) + (scad.tooth_h as number)

export const RANGES = {
  paper_width: { min: 20, max: 90, step: 1, unit: 'mm' },
  paper_height: { min: 10, max: 50, step: 1, unit: 'mm' },
  // whole layers of 0.2 mm
  slot_thickness: { min: 0.2, max: 2, step: 0.2, unit: 'mm' },
  hole_size: { min: 3, max: 8, step: 0.5, unit: 'mm' },
} satisfies Record<string, Range>

/** Hole sizes that leave enough of the cap on both sides of the hole. */
export function holeRange(paperHeight: number): Range {
  return { ...RANGES.hole_size, max: Math.min(RANGES.hole_size.max, paperHeight - 5) }
}

/** Keep every setting in a valid range. */
export function clampParams(params: Params): Params {
  const paper_height = clampRange(params.paper_height, RANGES.paper_height)
  return {
    part: PART_OPTIONS.some((o) => o.value === params.part) ? params.part : DEFAULTS.part,
    paper_width: clampRange(params.paper_width, RANGES.paper_width),
    paper_height,
    slot_thickness: clampRange(params.slot_thickness, RANGES.slot_thickness),
    open_back: params.open_back === true,
    hole_size: clampRange(params.hole_size, holeRange(paper_height)),
  }
}

/** Outside of the label with its cap in mm. */
export function labelSize(params: Params): { width: number; height: number; thickness: number } {
  const p = clampParams(params)
  return {
    // frame at both ends and between the paper and the key ring hole
    width: p.paper_width + PLAY + p.hole_size + 3 * FRAME,
    height: p.paper_height + PLAY + 2 * FRAME,
    thickness: BACK + p.slot_thickness + LIP,
  }
}

/** Outside of the paper cutter in mm, teeth included. */
export function cutterSize(params: Params): { width: number; height: number; thickness: number } {
  const p = clampParams(params)
  return {
    width: p.paper_width + 2 * CUTTER_RIM,
    height: p.paper_height + 2 * CUTTER_RIM,
    thickness: CUTTER_THICKNESS,
  }
}

/** Download name for the chosen parts. */
export function fileName(part: Part): string {
  return { both: 'key-label.stl', cutter: 'key-label-paper-cutter.stl', all: 'key-label-with-paper-cutter.stl' }[part]
}

/** `-D name=value` overrides for every setting. */
export function toDefines(params: Params): string[] {
  return Object.entries(clampParams(params)).map(([name, value]) => `${name}=${toScad(value)}`)
}
