import { clampRange, pickSettings, toScad, type Range } from '@stl-creator/stl-kit'
import { scadDefaults } from './files'

export interface Params {
  leg_width: number
  leg_thickness: number
  corner_radius: number
  angle: number
  height: number
  sole: number
  rib_depth: number
  wall: number
  squeeze: number
}

const SETTINGS = [
  'leg_width',
  'leg_thickness',
  'corner_radius',
  'angle',
  'height',
  'sole',
  'rib_depth',
  'wall',
  'squeeze',
] as const

/** Defaults read from chair-leg-cap.scad itself (only the settings, not its internals). */
export const DEFAULTS = pickSettings<Params>(scadDefaults(), SETTINGS)

export const RANGES = {
  leg_width: { min: 10, max: 80, step: 0.5, unit: 'mm' },
  leg_thickness: { min: 10, max: 80, step: 0.5, unit: 'mm' },
  corner_radius: { min: 0, max: 40, step: 0.5, unit: 'mm' },
  angle: { min: 0, max: 40, step: 1, unit: '°' },
  height: { min: 10, max: 60, step: 1, unit: 'mm' },
  sole: { min: 2, max: 10, step: 0.5, unit: 'mm' },
  // whole layers of 0.2 mm
  rib_depth: { min: 0, max: 0.8, step: 0.2, unit: 'mm' },
  wall: { min: 1.2, max: 5, step: 0.2, unit: 'mm' },
  squeeze: { min: 0, max: 1.5, step: 0.1, unit: 'mm' },
} satisfies Record<string, Range>

/** Corners up to a fully round narrow side. */
export function cornerRange(legWidth: number, legThickness: number): Range {
  return { ...RANGES.corner_radius, max: Math.min(legWidth, legThickness) / 2 }
}

/** Keep every setting in a valid range. */
export function clampParams(params: Params): Params {
  const leg_width = clampRange(params.leg_width, RANGES.leg_width)
  const leg_thickness = clampRange(params.leg_thickness, RANGES.leg_thickness)
  return {
    leg_width,
    leg_thickness,
    corner_radius: clampRange(params.corner_radius, cornerRange(leg_width, leg_thickness)),
    angle: clampRange(params.angle, RANGES.angle),
    height: clampRange(params.height, RANGES.height),
    sole: clampRange(params.sole, RANGES.sole),
    rib_depth: clampRange(params.rib_depth, RANGES.rib_depth),
    wall: clampRange(params.wall, RANGES.wall),
    squeeze: clampRange(params.squeeze, RANGES.squeeze),
  }
}

/** Outside of the cap, measured level with the floor, and its height, in mm. */
export function capSize(params: Params): { length: number; width: number; height: number } {
  const p = clampParams(params)
  const around = 2 * p.wall - p.squeeze
  return {
    // a leaning leg is longer on the floor than it is wide
    length: (p.leg_width + around) / Math.cos((p.angle * Math.PI) / 180),
    width: p.leg_thickness + around,
    height: p.sole + p.height,
  }
}

/** `-D name=value` overrides for every setting. */
export function toDefines(params: Params): string[] {
  return Object.entries(clampParams(params)).map(([name, value]) => `${name}=${toScad(value)}`)
}
