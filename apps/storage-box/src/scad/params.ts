import { loadStored, saveStored, toScad, type Range } from '@stl-creator/stl-kit'
import { scadDefaults } from './files'

/** What goes into the download. */
export type Part = 'both' | 'box' | 'lid'

export interface Params {
  part: Part
  length: number
  width: number
  height: number
  corner_radius: number
  wall: number
  lid_play: number
  label_text: string
  label_depth: number
}

const SETTINGS = [
  'part',
  'length',
  'width',
  'height',
  'corner_radius',
  'wall',
  'lid_play',
  'label_text',
  'label_depth',
] as const

/** Defaults read from storage-box.scad itself (only the settings, not its internals). */
export const DEFAULTS = Object.fromEntries(
  Object.entries(scadDefaults()).filter(([name]) => (SETTINGS as readonly string[]).includes(name)),
) as unknown as Params

export const PART_OPTIONS: { value: Part; label: string }[] = [
  { value: 'both', label: 'Box + lid' },
  { value: 'box', label: 'Box' },
  { value: 'lid', label: 'Lid' },
]

// These match the fixed sizes in models/storage-box.
export const FLOOR = 1.6
export const LID_TOP = 2
export const LID_WALL = 1.2
/** Free space left and right of the text (`label_margin`). */
export const LABEL_MARGIN = 6
/** The text takes at most this share of the width of the lid (`label_share`). */
export const LABEL_SHARE = 0.6

export const MAX_LABEL_LENGTH = 24
export const FONT_KEY = 'storage-box-stl:font'

// The largest sizes are those of big home printers.
export const RANGES = {
  length: { min: 20, max: 420, step: 1, unit: 'mm' },
  width: { min: 20, max: 420, step: 1, unit: 'mm' },
  height: { min: 10, max: 500, step: 1, unit: 'mm' },
  corner_radius: { min: 1, max: 30, step: 1, unit: 'mm' },
  wall: { min: 0.8, max: 4, step: 0.4, unit: 'mm' },
  lid_play: { min: 0.1, max: 0.6, step: 0.05, unit: 'mm' },
  label_depth: { min: 0.2, max: 1.2, step: 0.2, unit: 'mm' },
} satisfies Record<string, Range>

function clampRange(n: number, range: Range): number {
  return Math.min(range.max, Math.max(range.min, n))
}

const round1 = (n: number) => Math.round(n * 10) / 10

/** Slider range for the round corners: they stop 1 mm before the short sides turn into half circles. */
export function cornerRange(length: number, width: number): Range {
  return { ...RANGES.corner_radius, max: Math.min(RANGES.corner_radius.max, Math.floor(Math.min(length, width) / 2 - 1)) }
}

/** Keep every setting in a valid range. */
export function clampParams(params: Params): Params {
  const length = clampRange(params.length, RANGES.length)
  const width = clampRange(params.width, RANGES.width)
  return {
    part: PART_OPTIONS.some((o) => o.value === params.part) ? params.part : DEFAULTS.part,
    length,
    width,
    height: clampRange(params.height, RANGES.height),
    corner_radius: clampRange(params.corner_radius, cornerRange(length, width)),
    wall: clampRange(params.wall, RANGES.wall),
    lid_play: clampRange(params.lid_play, RANGES.lid_play),
    label_text: String(params.label_text ?? '').slice(0, MAX_LABEL_LENGTH),
    label_depth: clampRange(params.label_depth, RANGES.label_depth),
  }
}

export interface Size {
  length: number
  width: number
  height: number
}

/** Room inside the closed box (mm). */
export function insideSize(params: Params): Size {
  const side = 2 * (LID_WALL + params.lid_play + params.wall)
  return {
    length: round1(params.length - side),
    width: round1(params.width - side),
    height: round1(params.height - LID_TOP - FLOOR),
  }
}

/** Where the text goes on the lid (mm). */
export function labelBox({ length, width, corner_radius }: Params): { width: number; height: number } {
  return { width: length - 2 * Math.max(LABEL_MARGIN, corner_radius), height: width * LABEL_SHARE }
}

/**
 * Width of the text in mm, so it fits the lid both ways. `aspect` is the
 * text's width / height in its font (measured in the browser).
 */
export function fitLabelWidth(params: Params, aspect: number): number {
  const box = labelBox(params)
  // round down, so the text never grows past its box
  return Math.max(Math.floor(Math.min(box.width, box.height * aspect) * 10) / 10, 0.1)
}

/** The label's font and measured width, when there is a label. */
export interface LabelFit {
  /** Font name for OpenSCAD. */
  font: string
  /** Text width in mm (fitLabelWidth). */
  width: number
  /** How far the letters sit right of the middle, in mm. */
  shift: number
}

/**
 * `-D name=value` overrides for every setting. Without a loaded font there
 * is no `label` and the text is left out.
 */
export function toDefines(params: Params, label?: LabelFit): string[] {
  const p = clampParams(params)
  const hasLabel = label !== undefined && p.label_text.trim() !== ''
  const defines = Object.entries({ ...p, label_text: hasLabel ? p.label_text : '' }).map(
    ([name, value]) => `${name}=${toScad(value)}`,
  )
  if (hasLabel) defines.push(`font=${toScad(label.font)}`, `label_width=${toScad(label.width)}`, `label_shift=${toScad(label.shift)}`)
  return defines
}

/** The same box with the lid on it, to look at; not for printing. */
export function toClosedDefines(defines: string[]): string[] {
  return defines.map((d) => (d.startsWith('part=') ? 'part="closed"' : d))
}

/** Download name for the chosen parts. */
export function fileName(part: Part): string {
  return part === 'both' ? 'storage-box.stl' : part === 'box' ? 'storage-box-box.stl' : 'storage-box-lid.stl'
}

const STORAGE_KEY = 'storage-box-stl:params'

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
