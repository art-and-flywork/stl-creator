import { loadStored, saveStored, toScad, type Range } from '@stl-creator/stl-kit'
import { scadDefaults } from './files'

export interface Params {
  width: number
  height: number
  depth: number
  bottom_hole: number
  front_drop: number
  dividers: number
  label_text: string
}

const SETTINGS = ['width', 'height', 'depth', 'bottom_hole', 'front_drop', 'dividers', 'label_text'] as const

/** Defaults read from honeycomb-tray.scad itself (only the settings, not its internals). */
export const DEFAULTS = Object.fromEntries(
  Object.entries(scadDefaults()).filter(([name]) => (SETTINGS as readonly string[]).includes(name)),
) as unknown as Params

/** Matches `wall` in models/honeycomb-tray: front, sides and back plate. */
export const WALL = 3

/** Holes in the honeycomb wall: side to side and up and down (as in the model). */
export const CLIP_PITCH_X = 41
export const CLIP_PITCH_Z = 47.2

/** The back plate stands this much above the tray (`back_rise`). */
export const BACK_RISE = 30
/** The front never gets lower than this (`min_front`). */
export const MIN_FRONT = 25
/** Round top corners of the back plate (`back_corner_r`). */
export const BACK_CORNER_R = 21
/** Free space around the label (`label_margin`). */
export const LABEL_MARGIN = 4

export const MAX_LABEL_LENGTH = 24
export const MAX_DIVIDERS = 4
export const FONT_KEY = 'honeycomb-tray-stl:font'

// The smallest box that still takes four clips (see min_width / min_height
// in the model), rounded up to whole millimetres.
export const RANGES = {
  width: { min: 72, max: 250, step: 1, unit: 'mm' },
  height: { min: 80, max: 250, step: 1, unit: 'mm' },
  depth: { min: 20, max: 150, step: 1, unit: 'mm' },
  bottom_hole: { min: 0, max: 250 - 2 * WALL, step: 1, unit: 'mm' },
  front_drop: { min: 0, max: 250 - BACK_RISE - MIN_FRONT, step: 1, unit: 'mm' },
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

/** Slider range for the lower front: the front keeps at least MIN_FRONT mm. */
export function frontDropRange(height: number): Range {
  return { ...RANGES.front_drop, max: clampRange(height, RANGES.height) - BACK_RISE - MIN_FRONT }
}

/** Where the label goes: the back plate above the tray, between its round corners (mm). */
export function labelBox(width: number): { width: number; height: number } {
  const w = clampRange(width, RANGES.width)
  const r = Math.min(BACK_CORNER_R, BACK_RISE - 1, w / 2 - 1)
  return { width: w - 2 * r, height: BACK_RISE - 2 * LABEL_MARGIN }
}

/**
 * Width of the label text in mm, so it fits the label box both ways.
 * `aspect` is the text's width / height in its font (measured in the browser).
 */
export function fitLabelWidth(width: number, aspect: number): number {
  const box = labelBox(width)
  return Math.round(Math.min(box.width, box.height * aspect) * 10) / 10
}

/** Keep every setting in a valid range (including the opening vs the width). */
export function clampParams(params: Params): Params {
  const width = clampRange(params.width, RANGES.width)
  const height = clampRange(params.height, RANGES.height)
  return {
    width,
    height,
    depth: clampRange(params.depth, RANGES.depth),
    bottom_hole: clampRange(params.bottom_hole, bottomHoleRange(width)),
    front_drop: clampRange(params.front_drop, frontDropRange(height)),
    dividers: Math.min(MAX_DIVIDERS, Math.max(0, Math.round(params.dividers))),
    label_text: String(params.label_text ?? '').slice(0, MAX_LABEL_LENGTH),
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

/** The label's font and measured width, when there is a label. */
export interface LabelFit {
  /** Font name for OpenSCAD. */
  font: string
  /** Text width in mm (fitLabelWidth). */
  width: number
}

/** `-D name=value` overrides for every setting, plus the label's font and width. */
export function toDefines(params: Params, label?: LabelFit): string[] {
  const p = clampParams(params)
  const defines = Object.entries(p).map(([name, value]) => `${name}=${toScad(value)}`)
  if (label && p.label_text.trim()) defines.push(`font=${toScad(label.font)}`, `label_width=${toScad(label.width)}`)
  return defines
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
