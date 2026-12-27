import '@fontsource/permanent-marker/latin-400.css'
import { useThree } from '@react-three/fiber'
import { useEffect, useMemo } from 'react'
import { CanvasTexture, SRGBColorSpace, type BufferGeometry } from 'three'

const LINES = ['optional', 'paper cutter']
const INK = '#f1ece1'
const FONT = '150px "Permanent Marker"'

// the drawing, in pixels, and how big it lies on the mat, in mm: stretched away
// from the viewer, because the camera looks at the mat from a low angle
const PIXELS = { width: 1024, height: 600 }
const WIDTH = 56
const HEIGHT = 44
/** From the cutter to the tip of the arrow (mm), so the cutter does not hide it. */
const GAP = 5

function draw(canvas: HTMLCanvasElement) {
  const pen = canvas.getContext('2d')
  if (!pen) return
  pen.clearRect(0, 0, canvas.width, canvas.height)
  pen.fillStyle = pen.strokeStyle = INK
  pen.lineWidth = 16
  pen.lineCap = pen.lineJoin = 'round'
  pen.font = FONT

  pen.save()
  pen.translate(0, 150)
  pen.rotate(-0.03)
  LINES.forEach((line, i) => pen.fillText(line, 20 + i * 70, i * 165, PIXELS.width - 110))
  pen.restore()

  // a loose arrow with a curl, from under the text down to the cutter
  pen.beginPath()
  pen.moveTo(800, 365)
  pen.bezierCurveTo(790, 480, 620, 510, 605, 430)
  pen.bezierCurveTo(595, 365, 690, 375, 660, 450)
  pen.bezierCurveTo(630, 520, 500, 480, 400, 582)
  pen.moveTo(412, 478)
  pen.lineTo(398, 584)
  pen.lineTo(505, 572)
  pen.stroke()
}

/**
 * A note in marker pen on the cutting mat, behind the paper cutter: the part at
 * the back of the model. Only in the 3D view, never in the STL.
 */
export function CutterNote({ geometry }: { geometry: BufferGeometry }) {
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

  const back = geometry.boundingBox?.max.y ?? 0
  return (
    <mesh position={[0, back + GAP + HEIGHT / 2, 0.05]}>
      <planeGeometry args={[WIDTH, HEIGHT]} />
      <meshBasicMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  )
}
