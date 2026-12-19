import { BACK_CORNER_R, BACK_RISE, labelBox } from './scad/params'

/** Ink box of a text in a CSS font at 100 px: width, height and how far the baseline sits below its top. */
export interface TextInk {
  width: number
  height: number
  ascent: number
}

const REFERENCE_PX = 100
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
  if (!(width > 0 && height > 0)) return null
  return { width, height, ascent: m.actualBoundingBoxAscent }
}

/**
 * The top of the back plate, drawn to scale, with the label as it will be
 * cut: so you see right away whether it fits and how big the letters get.
 */
export function LabelPreview({
  width,
  text,
  cssFamily,
  ink,
  labelWidth,
}: {
  width: number
  text: string
  cssFamily?: string
  ink: TextInk | null
  labelWidth: number
}) {
  const box = labelBox(width)
  const r = Math.min(BACK_CORNER_R, BACK_RISE - 1, width / 2 - 1)
  const plate = `M0 ${BACK_RISE} V${r} A${r} ${r} 0 0 1 ${r} 0 H${width - r} A${r} ${r} 0 0 1 ${width} ${r} V${BACK_RISE} Z`
  // scale the 100 px measurement so the ink is labelWidth mm wide, centred
  const scale = ink ? labelWidth / ink.width : 0
  const inkHeight = ink ? ink.height * scale : 0
  const letters = ink ? Math.round(inkHeight * 10) / 10 : 0

  return (
    <figure className="label-preview">
      <svg viewBox={`-2 -2 ${width + 4} ${BACK_RISE + 4}`} role="img" aria-label={`Label preview: ${text || 'no label'}`}>
        <path d={plate} className="plate" />
        <rect
          x={(width - box.width) / 2}
          y={(BACK_RISE - box.height) / 2}
          width={box.width}
          height={box.height}
          className="area"
        />
        {ink && cssFamily && (
          <text
            x={width / 2}
            y={BACK_RISE / 2 - inkHeight / 2 + ink.ascent * scale}
            textAnchor="middle"
            fontSize={REFERENCE_PX * scale}
            style={{ fontFamily: `"${cssFamily}"` }}
          >
            {text}
          </text>
        )}
      </svg>
      <figcaption>
        {ink
          ? `${labelWidth} × ${letters} mm, cut 1 mm deep`
          : `Room for a label of up to ${box.width} × ${box.height} mm`}
      </figcaption>
    </figure>
  )
}
