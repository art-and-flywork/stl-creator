/** Ink box of a text in a CSS font at 100 px. */
export interface TextInk {
  width: number
  height: number
  /** How far the baseline sits below the top of the ink. */
  ascent: number
  /** How far the middle of the ink sits right of the middle of the text as a font centres it. */
  offset: number
}

/** Font size of the measurements (px). */
export const REFERENCE_PX = 100
let canvas: HTMLCanvasElement | null = null

/** Measure the inked part of `text` in `cssFamily`, or null when there is nothing to draw. */
export function measureInk(text: string, cssFamily: string): TextInk | null {
  if (!text.trim()) return null
  canvas ??= document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) return null
  ctx.font = `${REFERENCE_PX}px "${cssFamily}"`
  const m = ctx.measureText(text)
  const width = m.actualBoundingBoxLeft + m.actualBoundingBoxRight
  const height = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent
  const offset = (m.actualBoundingBoxRight - m.actualBoundingBoxLeft - m.width) / 2
  if (!(width > 0 && height > 0)) return null
  return { width, height, ascent: m.actualBoundingBoxAscent, offset }
}
