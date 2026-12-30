import { clampRange, pickSettings, toScad, type Range } from '@stl-creator/stl-kit'
import { scadDefaults } from './files'

/** Lines of text on the tag. */
export type LineCount = 1 | 2

export interface Params {
  text_1: string
  text_2: string
  line_count: LineCount
  length: number
  width: number
  point_length: number
  corner_radius: number
  hole_size: number
  thickness: number
  raised: number
  rim_width: number
}

const SETTINGS = [
  'text_1',
  'text_2',
  'line_count',
  'length',
  'width',
  'point_length',
  'corner_radius',
  'hole_size',
  'thickness',
  'raised',
  'rim_width',
] as const

const scad = scadDefaults()

/** Defaults read from key-tag.scad itself (only the settings, not its internals). */
export const DEFAULTS = pickSettings<Params>(scad, SETTINGS)

// fixed sizes of the model
/** Around the hole up to the raised edge: the ring and the gap. */
const HOLE_BORDER = (scad.ring_width as number) + (scad.ring_gap as number)
const TEXT_MARGIN = scad.text_margin as number
/** Free space behind the last letter (mm). */
const END_MARGIN = scad.end_margin as number
const LINE_GAP = scad.line_gap as number

/** The rectangle next to the triangle never gets shorter than this (mm). */
const MIN_BODY = 20
/** Height that always stays free for the text and its margins (mm). */
const MIN_FACE = 10

export const MAX_TEXT_LENGTH = 20

export const RANGES = {
  length: { min: 35, max: 120, step: 1, unit: 'mm' },
  width: { min: 14, max: 50, step: 1, unit: 'mm' },
  point_length: { min: 9, max: 40, step: 1, unit: 'mm' },
  corner_radius: { min: 1, max: 20, step: 0.5, unit: 'mm' },
  hole_size: { min: 3, max: 8, step: 0.5, unit: 'mm' },
  // whole layers of 0.2 mm
  thickness: { min: 1, max: 5, step: 0.2, unit: 'mm' },
  raised: { min: 0.4, max: 2, step: 0.2, unit: 'mm' },
  rim_width: { min: 1, max: 3, step: 0.5, unit: 'mm' },
} satisfies Record<string, Range>

/** The hole with its ring and the edge fits the width, and a triangle that leaves room for the text. */
export function holeRange({ length, width, rim_width }: Pick<Params, 'length' | 'width' | 'rim_width'>): Range {
  const room = Math.min(width, length - MIN_BODY) - 2 * (HOLE_BORDER + rim_width)
  return { ...RANGES.hole_size, max: Math.min(RANGES.hole_size.max, room) }
}

/** The triangle holds the hole with its ring and the edge, and leaves room for the text. */
export function pointRange({ length, hole_size, rim_width }: Pick<Params, 'length' | 'hole_size' | 'rim_width'>): Range {
  return {
    ...RANGES.point_length,
    min: Math.ceil(hole_size + 2 * (HOLE_BORDER + rim_width)),
    max: Math.min(RANGES.point_length.max, length - MIN_BODY),
  }
}

/** The corners stop just before the short sides turn into half circles. */
export function cornerRange({ length, width, point_length }: Pick<Params, 'length' | 'width' | 'point_length'>): Range {
  return { ...RANGES.corner_radius, max: Math.min(RANGES.corner_radius.max, Math.min(width, length - point_length) / 2 - 1) }
}

/** A narrow tag gets a thinner edge, so there is room for the text. */
export function rimRange(width: number): Range {
  return { ...RANGES.rim_width, max: Math.min(RANGES.rim_width.max, (width - MIN_FACE) / 2) }
}

const cleanText = (text: unknown) => String(text ?? '').slice(0, MAX_TEXT_LENGTH)

/** Keep every setting in a valid range. */
export function clampParams(params: Params): Params {
  const length = clampRange(params.length, RANGES.length)
  const width = clampRange(params.width, RANGES.width)
  const rim_width = clampRange(params.rim_width, rimRange(width))
  const hole_size = clampRange(params.hole_size, holeRange({ length, width, rim_width }))
  const point_length = clampRange(params.point_length, pointRange({ length, hole_size, rim_width }))
  return {
    text_1: cleanText(params.text_1),
    text_2: cleanText(params.text_2),
    line_count: params.line_count === 1 ? 1 : 2,
    length,
    width,
    point_length,
    corner_radius: clampRange(params.corner_radius, cornerRange({ length, width, point_length })),
    hole_size,
    thickness: clampRange(params.thickness, RANGES.thickness),
    raised: clampRange(params.raised, RANGES.raised),
    rim_width,
  }
}

type Text = Pick<Params, 'text_1' | 'text_2' | 'line_count'>

/** The lines on the tag that have something in them. */
export function textLines({ text_1, text_2, line_count }: Text): string[] {
  return [text_1, text_2].slice(0, line_count).filter((line) => line.trim() !== '')
}

/** Where the text goes on the rectangle (mm). */
export function textBox({ length, width, point_length, corner_radius, rim_width }: Params): { width: number; height: number } {
  const free = (space: number) => rim_width + Math.max(space, 0.3 * corner_radius)
  const margin = free(TEXT_MARGIN)
  return { width: length - point_length - margin - free(END_MARGIN), height: width - 2 * margin }
}

/** A line of text as measured in its font, in any unit. */
interface Ink {
  width: number
  height: number
  /** How far the letters sit right of the middle. */
  offset: number
}

/** Width, height and shift of a line on the tag, in mm. */
export type LineSize = [width: number, height: number, shift: number]

const round2 = (n: number) => Math.round(n * 100) / 100

/** Sizes of the lines, all at the same letter size, as big as fits on the tag. */
export function fitLines(params: Params, inks: Ink[]): LineSize[] {
  if (inks.length === 0) return []
  const box = textBox(params)
  const heights = inks.map((ink) => ink.height)
  const total = heights.reduce((sum, h) => sum + h, 0) + LINE_GAP * Math.max(...heights) * (inks.length - 1)
  const scale = Math.min(box.width / Math.max(...inks.map((ink) => ink.width)), box.height / total)
  return inks.map((ink) => [
    Math.max(round2(ink.width * scale), 0.1),
    Math.max(round2(ink.height * scale), 0.1),
    round2(ink.offset * scale),
  ])
}

/** The font and the measured sizes of the lines, when there is text. */
export interface TextFit {
  /** Font name for OpenSCAD. */
  font: string
  sizes: LineSize[]
}

/** `-D name=value` overrides for every setting. Without a loaded font the text is left out. */
export function toDefines(params: Params, fit?: TextFit): string[] {
  const p = clampParams(params)
  const shown = (text: string) => (fit && text.trim() !== '' ? text : '')
  const defines = Object.entries({ ...p, text_1: shown(p.text_1), text_2: shown(p.text_2) }).map(
    ([name, value]) => `${name}=${toScad(value)}`,
  )
  if (fit) defines.push(`font=${toScad(fit.font)}`, `line_sizes=${toScad(fit.sizes)}`)
  return defines
}

/** The first layer in the second colour, counted from 1, for layers of `layer` mm. */
export function swapLayer(thickness: number, layer = 0.2): number {
  return Math.floor(thickness / layer + 0.001) + 1
}

/** Download name: the text in plain letters, e.g. "Bike-shed-key-tag.stl". */
export function fileName(params: Text): string {
  const safe = textLines(params)
    .join(' ')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[^\w-]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return safe ? `${safe}-key-tag.stl` : 'text-key-tag.stl'
}
