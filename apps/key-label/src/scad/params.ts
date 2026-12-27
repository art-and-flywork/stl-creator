import { clampRange, pickSettings, toScad, type Range } from '@stl-creator/stl-kit'
import { scadDefaults } from './files'

export interface Params {
  paper_width: number
  paper_height: number
  slot_thickness: number
  frame: number
  tag_thickness: number
  slide_tolerance: number
  open_back: boolean
  hole_size: number
  paper_cutter: boolean
}

const SETTINGS = [
  'paper_width',
  'paper_height',
  'slot_thickness',
  'frame',
  'tag_thickness',
  'slide_tolerance',
  'open_back',
  'hole_size',
  'paper_cutter',
] as const

const scad = scadDefaults()

/** Defaults read from key-label.scad itself (only the settings, not its internals). */
export const DEFAULTS = pickSettings<Params>(scad, SETTINGS)

// fixed sizes of the model, for the size of the whole label
const PLAY = scad.play as number
const BACK_MIN = scad.back_min as number
const LIP_MAX = scad.lip_max as number
const LIP_ANGLE = scad.lip_angle as number
const CUTTER_RIM = scad.cutter_rim as number
const CUTTER_THICKNESS = (scad.cutter_t as number) + (scad.tooth_h as number)

export const RANGES = {
  paper_width: { min: 20, max: 90, step: 1, unit: 'mm' },
  paper_height: { min: 10, max: 50, step: 1, unit: 'mm' },
  // whole layers of 0.2 mm
  slot_thickness: { min: 0.2, max: 2, step: 0.2, unit: 'mm' },
  frame: { min: 2, max: 8, step: 0.5, unit: 'mm' },
  tag_thickness: { min: 2, max: 8, step: 0.1, unit: 'mm' },
  slide_tolerance: { min: 0, max: 0.6, step: 0.05, unit: 'mm' },
  hole_size: { min: 3, max: 8, step: 0.5, unit: 'mm' },
} satisfies Record<string, Range>

/** Hole sizes that leave enough of the cap on both sides of the hole. */
export function holeRange(paperHeight: number): Range {
  return { ...RANGES.hole_size, max: Math.min(RANGES.hole_size.max, paperHeight - 5) }
}

/** Thicknesses that leave a back of at least 1 mm behind the paper. */
export function thicknessRange(paperHeight: number, slotThickness: number): Range {
  const edges = lipReach(paperHeight) * Math.tan((LIP_ANGLE * Math.PI) / 180)
  return { ...RANGES.tag_thickness, min: Math.ceil((BACK_MIN + slotThickness + edges) * 10) / 10 }
}

/** Keep every setting in a valid range. */
export function clampParams(params: Params): Params {
  const paper_height = clampRange(params.paper_height, RANGES.paper_height)
  const slot_thickness = clampRange(params.slot_thickness, RANGES.slot_thickness)
  return {
    paper_width: clampRange(params.paper_width, RANGES.paper_width),
    paper_height,
    slot_thickness,
    frame: clampRange(params.frame, RANGES.frame),
    tag_thickness: clampRange(params.tag_thickness, thicknessRange(paper_height, slot_thickness)),
    slide_tolerance: clampRange(params.slide_tolerance, RANGES.slide_tolerance),
    open_back: params.open_back === true,
    hole_size: clampRange(params.hole_size, holeRange(paper_height)),
    paper_cutter: params.paper_cutter === true,
  }
}

/** How far the edges reach over the paper in mm, as in the model. */
function lipReach(paperHeight: number): number {
  return Math.min(LIP_MAX, paperHeight / 6)
}

/** The part of the paper that stays visible in mm. */
export function visiblePaper(params: Params): { width: number; height: number } {
  const p = clampParams(params)
  const covered = 2 * lipReach(p.paper_height) - PLAY
  return { width: p.paper_width - covered, height: p.paper_height - covered }
}

/** Outside of the label with its cap in mm. */
export function labelSize(params: Params): { width: number; height: number; thickness: number } {
  const p = clampParams(params)
  return {
    // frame at both ends and between the paper and the key ring hole
    width: p.paper_width + PLAY + p.hole_size + 3 * p.frame,
    height: p.paper_height + PLAY + 2 * p.frame,
    thickness: p.tag_thickness,
  }
}

/** The cap as it lies on the print bed in mm, left to right and front to back. */
export function capSize(params: Params): { width: number; height: number } {
  const p = clampParams(params)
  return { width: 2 * p.frame + p.hole_size + lipReach(p.paper_height), height: labelSize(p).height }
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

/** `-D name=value` overrides for every setting. */
export function toDefines(params: Params): string[] {
  return Object.entries(clampParams(params)).map(([name, value]) => `${name}=${toScad(value)}`)
}
