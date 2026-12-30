import {
  Choice,
  CreatorPage,
  Section,
  Slider,
  StatusLine,
  TextField,
  useLiveRender,
  useSettings,
  Viewer,
} from '@stl-creator/stl-kit'
import { FontPicker, measureInk, useFont } from '@stl-creator/stl-kit/fonts'
import { useMemo } from 'react'
import { Info } from './Info'
import { MODEL_FILE } from './scad/files'
import {
  cornerRange,
  fileName,
  fitLines,
  holeRange,
  MAX_TEXT_LENGTH,
  pointRange,
  RANGES,
  rimRange,
  swapLayer,
  textLines,
  toDefines,
  type LineCount,
} from './scad/params'
import { settingsStore } from './settings'
import { TwoColourMesh } from './TwoColourMesh'
import './App.css'

const spawnWorker = () => new Worker(new URL('./render.worker.ts', import.meta.url), { type: 'module' })

const LINE_OPTIONS: { value: LineCount; label: string }[] = [
  { value: 1, label: '1 line' },
  { value: 2, label: '2 lines' },
]

const NO_FONT = 'The font could not be loaded, so the text is left out. Check your connection or pick another font.'
/** From the front and high up, so the text is easy to read. */
const CAMERA: [number, number, number] = [12, -62, 78]

export default function App() {
  const settings = useSettings(settingsStore)
  const { params, set, fontChoice, setFontChoice } = settings

  const hasText = textLines(params).length > 0
  const { font, fontStatus } = useFont(fontChoice, hasText)

  // measure the lines in their font, so they fit the tag both ways
  const sizes = useMemo(() => {
    const inks = font ? textLines(params).map((line) => measureInk(line, font.cssFamily)) : []
    return fitLines(params, inks.filter((ink) => ink !== null))
  }, [font, params])

  const defines = useMemo(
    () => toDefines(params, font && sizes.length === textLines(params).length ? { font: font.scadName, sizes } : undefined),
    [params, font, sizes],
  )
  const warnings = useMemo(() => (hasText && fontStatus === 'error' ? [NO_FONT] : []), [hasText, fontStatus])
  const { stl, shownFrameKey, status, busy } = useLiveRender({
    spawnWorker,
    file: MODEL_FILE,
    defines,
    font: hasText ? font?.bytes : undefined,
    // without text the tag needs no font, so don't wait for it
    ready: !hasText || fontStatus !== 'loading',
    label: 'Making your key tag',
    warnings,
    frameKey: `${Math.round(params.length / 15)}-${Math.round(params.width / 15)}`,
  })

  const fontFamily = font ? `"${font.cssFamily}", sans-serif` : undefined

  return (
    <CreatorPage
      creator="key-tag"
      title="Key tag with text"
      intro="A printed key tag with your own text and a raised edge. Change the filament once and the text and edge get a second colour, on any printer. Download the STL and print it without supports."
      noun="tag"
      shareTitle="My key tag"
      shareUrl={() => settingsStore.shareUrl(settings.current)}
      settings={settings}
      onReset={settings.reset}
      Info={Info}
      stl={stl}
      fileName={fileName(params)}
      busy={busy}
      stage={
        <>
          <Viewer stl={stl} frameKey={shownFrameKey} cameraPosition={CAMERA}>
            {({ geometry }) => <TwoColourMesh geometry={geometry} />}
          </Viewer>
          <StatusLine status={status} hasModel={stl !== null} />
        </>
      }
    >
      <Section title="Text">
        <Choice label="Lines of text" value={params.line_count} options={LINE_OPTIONS} onChange={(v) => set('line_count', v)} />
        <TextField
          label={params.line_count === 1 ? 'Text' : 'First line'}
          className="tag-input"
          value={params.text_1}
          placeholder="No text"
          maxLength={MAX_TEXT_LENGTH}
          fontFamily={fontFamily}
          onChange={(v) => set('text_1', v)}
        />
        {params.line_count === 2 && (
          <TextField
            label="Second line"
            className="tag-input"
            value={params.text_2}
            placeholder="No second line"
            maxLength={MAX_TEXT_LENGTH}
            fontFamily={fontFamily}
            onChange={(v) => set('text_2', v)}
          />
        )}
        <p className="size-note">The letters get as big as fits on the tag. For bigger letters, make the tag longer or wider.</p>
        {hasText && <FontPicker value={fontChoice} status={fontStatus} onChange={setFontChoice} />}
      </Section>

      <Section title="Two colours">
        <Slider
          label="Tag thickness"
          value={params.thickness}
          range={RANGES.thickness}
          hint="without the raised parts"
          onChange={(v) => set('thickness', v)}
        />
        <Slider
          label="Raised text and edge"
          value={params.raised}
          range={RANGES.raised}
          hint="how far they stand out"
          onChange={(v) => set('raised', v)}
        />
        <p className="size-note">
          Change the filament at <strong>{params.thickness} mm</strong>. With layers of 0.2 mm, layer {swapLayer(params.thickness)} is
          the first in the second colour.
        </p>
      </Section>

      <Section title="Tag">
        <Slider
          label="Length"
          value={params.length}
          range={RANGES.length}
          hint="the whole tag, with the triangle"
          onChange={(v) => set('length', v)}
        />
        <Slider label="Width" value={params.width} range={RANGES.width} onChange={(v) => set('width', v)} />
        <Slider
          label="Triangle"
          value={params.point_length}
          range={pointRange(params)}
          hint="length of the pointed end"
          onChange={(v) => set('point_length', v)}
        />
        <Slider
          label="Round corners"
          value={params.corner_radius}
          range={cornerRange(params)}
          onChange={(v) => set('corner_radius', v)}
        />
        <Slider
          label="Edge width"
          value={params.rim_width}
          range={rimRange(params.width)}
          hint="the raised edge"
          onChange={(v) => set('rim_width', v)}
        />
        <Slider
          label="Key ring hole"
          value={params.hole_size}
          range={holeRange(params)}
          hint="across"
          onChange={(v) => set('hole_size', v)}
        />
      </Section>
    </CreatorPage>
  )
}
