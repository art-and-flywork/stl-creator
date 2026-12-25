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
import { LabelPreview } from './LabelPreview'
import { MODEL_FILE } from './scad/files'
import {
  bottomHoleRange,
  clipSpan,
  fitLabelWidth,
  frontDropRange,
  labelBox,
  MAX_DIVIDERS,
  MAX_LABEL_LENGTH,
  RANGES,
  toDefines,
} from './scad/params'
import { settingsStore } from './settings'
import './App.css'

const spawnWorker = () => new Worker(new URL('./render.worker.ts', import.meta.url), { type: 'module' })

const NO_FONT = 'The font could not be loaded, so the label is left out. Check your connection or pick another font.'
const DIVIDER_OPTIONS = Array.from({ length: MAX_DIVIDERS + 1 }, (_, n) => ({ value: n, label: String(n) }))

const holes = (n: number) => (n === 1 ? '1 hole' : `${n} holes`)

export default function App() {
  const settings = useSettings(settingsStore)
  const { params, set, fontChoice, setFontChoice } = settings

  const hasLabel = params.label_text.trim() !== ''
  const { font, fontStatus } = useFont(fontChoice, hasLabel)

  // measure the text in its font, so the label fits the back plate both ways
  const ink = useMemo(
    () => (font ? measureInk(params.label_text, font.cssFamily) : null),
    [font, params.label_text],
  )
  const labelWidth = ink ? fitLabelWidth(params.width, ink.width / ink.height) : labelBox(params.width).width

  const defines = useMemo(
    () => toDefines(params, font && ink ? { font: font.scadName, width: labelWidth } : undefined),
    [params, font, ink, labelWidth],
  )
  const warnings = useMemo(() => (hasLabel && fontStatus === 'error' ? [NO_FONT] : []), [hasLabel, fontStatus])
  const { stl, status, busy } = useLiveRender({
    spawnWorker,
    file: MODEL_FILE,
    defines,
    font: hasLabel ? font?.bytes : undefined,
    // without text the tray needs no font, so don't wait for it
    ready: !hasLabel || fontStatus !== 'loading',
    label: 'Building the tray',
    warnings,
  })

  const frameKey = `${Math.round(params.width / 40)}-${Math.round(params.height / 40)}-${Math.round(params.depth / 40)}`
  const span = clipSpan(params)

  return (
    <CreatorPage
      creator="honeycomb-tray"
      title="Honeycomb wall tray"
      intro="A tray with a honeycomb front that clips onto the honeycomb storage wall. Set its size, add dividers or a label, then download and print."
      noun="tray"
      shareTitle="My honeycomb wall tray"
      shareUrl={() => settingsStore.shareUrl(settings.current)}
      settings={settings}
      onReset={settings.reset}
      Info={Info}
      stl={stl}
      fileName="honeycomb-tray.stl"
      busy={busy}
      stage={
        <>
          <Viewer stl={stl} frameKey={frameKey} />
          <StatusLine status={status} hasModel={stl !== null} />
        </>
      }
    >
      <Section title="Tray">
        <Slider
          label="Width"
          value={params.width}
          range={RANGES.width}
          hint={`outside; clips ${holes(span.across)} apart`}
          onChange={(v) => set('width', v)}
        />
        <Slider
          label="Height"
          value={params.height}
          range={RANGES.height}
          hint={`back plate included; clips ${holes(span.up)} apart`}
          onChange={(v) => set('height', v)}
        />
        <Slider
          label="Depth"
          value={params.depth}
          range={RANGES.depth}
          hint="front to wall, back plate included"
          onChange={(v) => set('depth', v)}
        />
        <Slider
          label="Lower front"
          value={params.front_drop}
          range={frontDropRange(params.height)}
          hint="0 is as high as the sides; lower makes it easier to reach in"
          onChange={(v) => set('front_drop', v)}
        />
        <Slider
          label="Opening in the bottom"
          value={params.bottom_hole}
          range={bottomHoleRange(params.width)}
          hint="0 for a solid bottom; lets dust and small bits fall through"
          onChange={(v) => set('bottom_hole', v)}
        />
        <Choice
          label="Dividers"
          value={params.dividers}
          options={DIVIDER_OPTIONS}
          onChange={(v) => set('dividers', v)}
        />
      </Section>

      <Section title="Label">
        <TextField
          label="Text on the back plate"
          className="label-input"
          value={params.label_text}
          placeholder="No label"
          maxLength={MAX_LABEL_LENGTH}
          fontFamily={font ? `"${font.cssFamily}", sans-serif` : undefined}
          onChange={(v) => set('label_text', v)}
        />
        <LabelPreview
          width={params.width}
          text={params.label_text}
          cssFamily={font?.cssFamily}
          ink={ink}
          labelWidth={labelWidth}
        />
        {hasLabel && <FontPicker value={fontChoice} status={fontStatus} onChange={setFontChoice} />}
      </Section>
    </CreatorPage>
  )
}
