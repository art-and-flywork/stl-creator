import { clampRange, pickSettings, toScad, type Range } from '@stl-creator/stl-kit'
import { scadDefaults } from './files'

/** What goes into the download. */
export type Part = 'box' | 'lid' | 'both'

/** What the underside looks like. */
export type Bottom = 'smooth' | 'lines' | 'diamonds'

export interface Params {
  part: Part
  width: number
  length: number
  height: number
  corner_radius: number
  wall: number
  floor_t: number
  bottom: Bottom
  holes: boolean
  hole_size: number
  front_grip: boolean
  label: boolean
  label_width: number
  label_height: number
  stack_play: number
}

const SETTINGS = [
  'part',
  'width',
  'length',
  'height',
  'corner_radius',
  'wall',
  'floor_t',
  'bottom',
  'holes',
  'hole_size',
  'front_grip',
  'label',
  'label_width',
  'label_height',
  'stack_play',
] as const

/** Defaults read from stackable-box.scad itself (only the settings, not its internals). */
export const DEFAULTS = pickSettings<Params>(scadDefaults(), SETTINGS)

export const PART_OPTIONS: { value: Part; label: string }[] = [
  { value: 'box', label: 'Box' },
  { value: 'lid', label: 'Lid' },
  { value: 'both', label: 'Box + lid' },
]

export const BOTTOM_OPTIONS: { value: Bottom; label: string; hint: string }[] = [
  { value: 'smooth', label: 'Smooth', hint: 'Flat all over. Fine for small boxes.' },
  {
    value: 'lines',
    label: 'Lines',
    hint: 'Only lines of 2 mm touch the print bed, with small domes in between. Takes longer to print.',
  },
  { value: 'diamonds', label: 'Diamonds', hint: 'Large diamonds touch the print bed, with shallow grooves in between.' },
]

/** Sizes of the rim and the foot, the same as in models/stackable-box. */
export const FIXED = {
  ledge: 2.4,
  foot_straight: 3.1,
  rim_land: 0.8,
  rim_gap: 0.4,
}

// The largest sizes are those of big home printers.
export const RANGES = {
  width: { min: 50, max: 420, step: 1, unit: 'mm' },
  length: { min: 50, max: 420, step: 1, unit: 'mm' },
  height: { min: 25, max: 400, step: 1, unit: 'mm' },
  corner_radius: { min: 3, max: 20, step: 1, unit: 'mm' },
  wall: { min: 1.2, max: 4, step: 0.4, unit: 'mm' },
  floor_t: { min: 1.2, max: 6, step: 0.2, unit: 'mm' },
  hole_size: { min: 4, max: 16, step: 1, unit: 'mm' },
  label_width: { min: 20, max: 160, step: 1, unit: 'mm' },
  label_height: { min: 8, max: 100, step: 1, unit: 'mm' },
  stack_play: { min: 0.1, max: 0.6, step: 0.05, unit: 'mm' },
} satisfies Record<string, Range>

const round1 = (n: number) => Math.round(n * 10) / 10

/** Settings from version 1.1, which could only turn the grooves on or off. */
export function upgradeParams({ bottom_grooves, ...saved }: Record<string, unknown>): Record<string, unknown> {
  return typeof bottom_grooves === 'boolean' ? { bottom: bottom_grooves ? 'diamonds' : 'smooth', ...saved } : saved
}

/** Keep every setting in a valid range. */
export function clampParams(params: Params): Params {
  return {
    part: PART_OPTIONS.some((o) => o.value === params.part) ? params.part : DEFAULTS.part,
    width: clampRange(params.width, RANGES.width),
    length: clampRange(params.length, RANGES.length),
    height: clampRange(params.height, RANGES.height),
    corner_radius: clampRange(params.corner_radius, RANGES.corner_radius),
    wall: clampRange(params.wall, RANGES.wall),
    floor_t: clampRange(params.floor_t, RANGES.floor_t),
    bottom: BOTTOM_OPTIONS.some((o) => o.value === params.bottom) ? params.bottom : DEFAULTS.bottom,
    holes: Boolean(params.holes),
    hole_size: clampRange(params.hole_size, RANGES.hole_size),
    front_grip: Boolean(params.front_grip),
    label: Boolean(params.label),
    label_width: clampRange(params.label_width, RANGES.label_width),
    label_height: clampRange(params.label_height, RANGES.label_height),
    stack_play: clampRange(params.stack_play, RANGES.stack_play),
  }
}

/** How far a box sinks into the one below (`rim_h` in the model). */
function rimHeight({ wall, stack_play }: Params): number {
  return FIXED.foot_straight + wall + stack_play - FIXED.rim_land - FIXED.rim_gap
}

export interface Size {
  width: number
  length: number
  height: number
}

/**
 * Room inside (mm): what still passes the ledge, and how high things can be
 * with a box or lid on top.
 */
export function insideSize(params: Params): Size {
  const side = 2 * (params.wall + FIXED.ledge)
  return {
    width: round1(params.width - side),
    length: round1(params.length - side),
    height: round1(params.height - rimHeight(params) - params.floor_t),
  }
}

/** Height that each next box adds to a stack (mm). */
export function stackStep(params: Params): number {
  return round1(params.height - rimHeight(params))
}

/** `-D name=value` overrides for every setting. */
export function toDefines(params: Params): string[] {
  return Object.entries(clampParams(params)).map(([name, value]) => `${name}=${toScad(value)}`)
}

/** Two boxes on each other with a lid on top, to look at; not for printing. */
export function toStackDefines(defines: string[]): string[] {
  return defines.map((d) => (d.startsWith('part=') ? 'part="stack"' : d))
}

/** Download name for the chosen parts. */
export function fileName(part: Part): string {
  return part === 'both' ? 'stackable-box-with-lid.stl' : part === 'lid' ? 'stackable-box-lid.stl' : 'stackable-box.stl'
}
