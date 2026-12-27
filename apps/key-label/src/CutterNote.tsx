import '@fontsource/nothing-you-could-do/latin-400.css'
import { useThree } from '@react-three/fiber'
import { useEffect, useMemo } from 'react'
import { CanvasTexture, SRGBColorSpace, type BufferGeometry } from 'three'

const LINES = ['optional', 'paper', 'cutter']
const INK = '#f1ece1'
const FONT = '185px "Nothing You Could Do"'

// the drawing, in pixels, and how big it lies on the mat, in mm: stretched away
// from the viewer, because the camera looks at the mat from a low angle
const PIXELS = { width: 860, height: 850 }
const WIDTH = 40
const HEIGHT = 52
/** The tip of the arrow in the drawing. */
const TIP = { x: 24, y: 130 }
/** From the side of the cutter to the tip of the arrow (mm). */
const GAP = 2

function draw(canvas: HTMLCanvasElement) {
  const pen = canvas.getContext('2d')
  if (!pen) return
  pen.clearRect(0, 0, canvas.width, canvas.height)
  pen.fillStyle = pen.strokeStyle = INK
  pen.lineCap = pen.lineJoin = 'round'
  pen.font = FONT

  pen.save()
  pen.translate(150, 430)
  pen.rotate(-0.03)
  LINES.forEach((line, i) => {
    pen.fillText(line, i * 25, i * 175)
    // the pen of the font is very fine; a thin outline keeps it readable from a distance
    pen.lineWidth = 3
    pen.strokeText(line, i * 25, i * 175)
  })
  pen.restore()

  // a loose, curved arrow from above the text to the side of the cutter
  pen.lineWidth = 8
  pen.beginPath()
  pen.moveTo(400, 270)
  pen.bezierCurveTo(370, 160, 220, 125, TIP.x, TIP.y)
  pen.moveTo(TIP.x + 90, TIP.y - 62)
  pen.lineTo(TIP.x, TIP.y)
  pen.lineTo(TIP.x + 98, TIP.y + 58)
  pen.stroke()
}

interface Props {
  geometry: BufferGeometry
  /** Size of the cutter, front to back (mm). */
  cutterHeight: number
}

/**
 * A note in pen on the cutting mat, with an arrow to the right side of the
 * paper cutter: the widest part, at the back of the model. Only in the 3D view,
 * never in the STL.
 */
export function CutterNote({ geometry, cutterHeight }: Props) {
  const invalidate = useThree((state) => state.invalidate)
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = PIXELS.width
    canvas.height = PIXELS.height
    const drawing = new CanvasTexture(canvas)
    drawing.colorSpace = SRGBColorSpace
    drawing.anisotropy = 8
    return drawing
  }, [])

  useEffect(() => {
    let stale = false
    const show = () => {
      if (stale) return
      draw(texture.image)
      texture.needsUpdate = true
      invalidate()
    }
    // without the font the note still shows, in the browser's own font
    document.fonts.load(FONT, LINES.join('')).then(show, show)
    return () => {
      stale = true
      texture.dispose()
    }
  }, [texture, invalidate])

  const box = geometry.boundingBox
  if (!box) return null
  const x = box.max.x + GAP + (0.5 - TIP.x / PIXELS.width) * WIDTH
  const y = box.max.y - cutterHeight / 2 + (TIP.y / PIXELS.height - 0.5) * HEIGHT
  return (
    <mesh position={[x, y, 0.05]} renderOrder={1}>
      <planeGeometry args={[WIDTH, HEIGHT]} />
      <meshBasicMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  )
}
