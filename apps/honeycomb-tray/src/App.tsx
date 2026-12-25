import {
  Choice,
  MadeBy,
  MoreCreators,
  Section,
  SharedNotice,
  Slider,
  StageActions,
  StatusLine,
  useLiveRender,
  Viewer,
} from '@stl-creator/stl-kit'
import {
  FontPicker,
  loadFont,
  loadFontChoice,
  measureInk,
  saveFontChoice,
  type FontChoice,
  type LoadedFont,
} from '@stl-creator/stl-kit/fonts'
import { useEffect, useMemo, useRef, useState } from 'react'
import { MODEL_FILE } from './scad/files'
import {
  bottomHoleRange,
  clampParams,
  clipSpan,
  DEFAULTS,
  fitLabelWidth,
  FONT_KEY,
  frontDropRange,
  labelBox,
  loadParams,
  MAX_DIVIDERS,
  MAX_LABEL_LENGTH,
  RANGES,
  saveParams,
  toDefines,
  type Params,
} from './scad/params'
import { DEFAULT_FONT } from './font'
import { Info } from './Info'
import { LabelPreview } from './LabelPreview'
import { clearSharedTray, readSharedTray, shareUrl } from './share'
import './App.css'

const spawnWorker = () => new Worker(new URL('./render.worker.ts', import.meta.url), { type: 'module' })

// A shared link replaces the stored settings; keep those for the undo button.
const storedSettings = () => ({ params: loadParams(), font: loadFontChoice(FONT_KEY, DEFAULT_FONT) })
const shared = readSharedTray()
const stored = storedSettings()

const NO_FONT = 'The font could not be loaded, so the label is left out. Check your connection or pick another font.'
const DIVIDER_OPTIONS = Array.from({ length: MAX_DIVIDERS + 1 }, (_, n) => ({ value: n, label: String(n) }))

const holes = (n: number) => (n === 1 ? '1 hole' : `${n} holes`)

export default function App() {
  const [params, setParams] = useState<Params>(shared?.params ?? stored.params)
  const [fontChoice, setFontChoice] = useState<FontChoice>(shared?.font ?? stored.font)
  const [fontResult, setFontResult] = useState<{ key: string; font: LoadedFont | null } | null>(null)
  const [sharedNotice, setSharedNotice] = useState(shared !== null)
  const [infoOpen, setInfoOpen] = useState(false)
  const undoTo = useRef(stored)

  useEffect(() => {
    if (shared) clearSharedTray()
    const onHash = () => {
      const tray = readSharedTray()
      if (!tray) return
      undoTo.current = storedSettings()
      setParams(tray.params)
      setFontChoice(tray.font)
      setSharedNotice(true)
      clearSharedTray()
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => saveParams(params), [params])
  useEffect(() => saveFontChoice(FONT_KEY, fontChoice), [fontChoice])

  const hasLabel = params.label_text.trim() !== ''
  const fontKey = `${fontChoice.id}-${fontChoice.weight}-${fontChoice.italic}`
  const fontStatus = fontResult?.key !== fontKey ? 'loading' : fontResult.font ? 'ready' : 'error'
  const font = fontStatus === 'ready' ? fontResult!.font : null

  useEffect(() => {
    if (!hasLabel) return
    let current = true
    loadFont(fontChoice).then(
      (loaded) => current && setFontResult({ key: fontKey, font: loaded }),
      () => current && setFontResult({ key: fontKey, font: null }),
    )
    return () => {
      current = false
    }
  }, [fontChoice, fontKey, hasLabel])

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

  const set = <K extends keyof Params>(key: K, value: Params[K]) =>
    setParams((p) => clampParams({ ...p, [key]: value }))
  const frameKey = `${Math.round(params.width / 40)}-${Math.round(params.height / 40)}-${Math.round(params.depth / 40)}`
  const span = clipSpan(params)

  return (
    <div className="app">
      <aside className="panel">
        <header className="panel-head">
          <MoreCreators />
          <h1>Honeycomb wall tray</h1>
          <p>
            A tray with a honeycomb front that clips onto the honeycomb storage wall. Set its size, add dividers or a
            label, then download and print.{' '}
            <button type="button" className="link about" onClick={() => setInfoOpen(true)}>
              Print tips, FAQ &amp; license
            </button>
          </p>
        </header>

        <div className="panel-scroll">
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
            <div className="field">
              <label htmlFor="label-text">Text on the back plate</label>
              <input
                id="label-text"
                className="label-input"
                type="text"
                value={params.label_text}
                placeholder="No label"
                maxLength={MAX_LABEL_LENGTH}
                autoComplete="off"
                style={font ? { fontFamily: `"${font.cssFamily}", sans-serif` } : undefined}
                onChange={(e) => set('label_text', e.target.value)}
              />
            </div>
            <LabelPreview
              width={params.width}
              text={params.label_text}
              cssFamily={font?.cssFamily}
              ink={ink}
              labelWidth={labelWidth}
            />
            {hasLabel && <FontPicker value={fontChoice} status={fontStatus} onChange={setFontChoice} />}
          </Section>

          <button
            type="button"
            className="link reset-all"
            onClick={() => {
              setParams({ ...DEFAULTS })
              setFontChoice(DEFAULT_FONT)
            }}
          >
            Reset all settings
          </button>
        </div>
        <MadeBy creator="honeycomb-tray" />
      </aside>

      <main className="stage">
        <Viewer stl={stl} frameKey={frameKey} />
        <StatusLine status={status} hasModel={stl !== null} />
        {sharedNotice && (
          <SharedNotice
            text="You opened a shared tray. It replaced your own settings."
            onUndo={() => {
              setParams(undoTo.current.params)
              setFontChoice(undoTo.current.font)
              setSharedNotice(false)
            }}
            onDismiss={() => setSharedNotice(false)}
          />
        )}
        <StageActions
          creator="honeycomb-tray"
          shareUrl={() => shareUrl({ params, font: fontChoice })}
          shareTitle="My honeycomb wall tray"
          shareLabel="Share this tray"
          stl={stl}
          fileName="honeycomb-tray.stl"
          busy={busy}
        />
      </main>
      <Info open={infoOpen} onClose={() => setInfoOpen(false)} />
    </div>
  )
}
