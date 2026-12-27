import '@fontsource/nothing-you-could-do/latin-400.css'
import { useThree } from '@react-three/fiber'
import { useEffect, useMemo } from 'react'
import { CanvasTexture, SRGBColorSpace } from 'three'

const INK = '#f1ece1'
const FONT = '185px "Nothing You Could Do"'
const LINE_HEIGHT = 175
const TEXT_STROKE = 3
const ARROW_STROKE = 8

// how big a pixel of the drawing lies on the mat, in mm: stretched away from the
// viewer, because the camera looks at the mat from a low angle
const SCALE = { x: 0.0465, y: 0.061 }
/** From the part to the tip of the arrow (mm). */
const GAP = 2

type Point = [x: number, y: number]

interface Note {
  lines: string[]
  /** Size of the drawing; this and the points below are in pixels. */
  width: number
  height: number
  /** Start of the first line of text. */
  text: Point
  /** From the text to the tip, as a Bézier curve. The tip points left, at the part. */
  arrow: [start: Point, control1: Point, control2: Point, tip: Point]
}

export const CUTTER_NOTE: Note = {
  lines: ['optional', 'paper', 'cutter'],
  width: 860,
  height: 850,
  text: [150, 430],
  arrow: [[400, 270], [370, 160], [220, 125], [24, 130]],
}

export const CAP_NOTE: Note = {
  lines: ['slides in', 'last'],
  width: 1000,
  height: 470,
  text: [250, 230],
  arrow: [[230, 235], [190, 290], [110, 270], [24, 220]],
}

function draw(canvas: HTMLCanvasElement, { lines, text, arrow }: Note) {
  const pen = canvas.getContext('2d')
  if (!pen) return
  pen.clearRect(0, 0, canvas.width, canvas.height)
  pen.fillStyle = pen.strokeStyle = INK
  pen.lineCap = pen.lineJoin = 'round'
  pen.font = FONT

  pen.save()
  pen.translate(...text)
  pen.rotate(-0.03)
  // the pen of the font is very fine; a thin outline keeps it readable from a distance
  pen.lineWidth = TEXT_STROKE
  lines.forEach((line, i) => {
    pen.fillText(line, i * 25, i * LINE_HEIGHT)
    pen.strokeText(line, i * 25, i * LINE_HEIGHT)
  })
  pen.restore()

  const [start, control1, control2, tip] = arrow
  pen.lineWidth = ARROW_STROKE
  pen.beginPath()
  pen.moveTo(...start)
  pen.bezierCurveTo(...control1, ...control2, ...tip)
  pen.moveTo(tip[0] + 90, tip[1] - 62)
  pen.lineTo(...tip)
  pen.lineTo(tip[0] + 98, tip[1] + 58)
  pen.stroke()
}

interface Props {
  note: Note
  /** Right side of the part that the arrow points at, on the mat (mm). */
  x: number
  y: number
}

/** A handwritten note on the cutting mat, with an arrow. Only in the 3D view, never in the STL. */
export function MatNote({ note, x, y }: Props) {
  const invalidate = useThree((state) => state.invalidate)
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = note.width
    canvas.height = note.height
    const drawing = new CanvasTexture(canvas)
    drawing.colorSpace = SRGBColorSpace
    drawing.anisotropy = 8
    return drawing
  }, [note])

  useEffect(() => {
    let stale = false
    const show = () => {
      if (stale) return
      draw(texture.image, note)
      texture.needsUpdate = true
      invalidate()
    }
    // without the font the note still shows, in the browser's own font
    document.fonts.load(FONT, note.lines.join('')).then(show, show)
    return () => {
      stale = true
      texture.dispose()
    }
  }, [note, texture, invalidate])

  const tip = note.arrow[3]
  const width = note.width * SCALE.x
  const height = note.height * SCALE.y
  return (
    // drawn after the grid of the mat, which is transparent too
    <mesh position={[x + GAP + width / 2 - tip[0] * SCALE.x, y - height / 2 + tip[1] * SCALE.y, 0.05]} renderOrder={1}>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  )
}
