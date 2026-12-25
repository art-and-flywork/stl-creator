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
  clampParams,
  cornerRange,
  DEFAULTS,
  fileName,
  fitLabelWidth,
  FONT_KEY,
  insideSize,
  loadParams,
  MAX_LABEL_LENGTH,
  PART_OPTIONS,
  RANGES,
  saveParams,
  toClosedDefines,
  toDefines,
  type Params,
} from './scad/params'
import { DEFAULT_FONT } from './font'
import { Info } from './Info'
import { clearSharedBox, readSharedBox, shareUrl } from './share'
import './App.css'

const spawnWorker = () => new Worker(new URL('./render.worker.ts', import.meta.url), { type: 'module' })

// A shared link replaces the stored settings; keep those for the undo button.
const storedSettings = () => ({ params: loadParams(), font: loadFontChoice(FONT_KEY, DEFAULT_FONT) })
const shared = readSharedBox()
const stored = storedSettings()

const NO_FONT = 'The font could not be loaded, so the text is left out. Check your connection or pick another font.'
// from high up, so the text on the lid shows on tall boxes too
const CAMERA: [number, number, number] = [200, -300, 500]

type View = 'closed' | 'parts'
const VIEW_OPTIONS: { value: View; label: string }[] = [
  { value: 'closed', label: 'Closed box' },
  { value: 'parts', label: 'As it prints' },
]

export default function App() {
  const [params, setParams] = useState<Params>(shared?.params ?? stored.params)
  const [fontChoice, setFontChoice] = useState<FontChoice>(shared?.font ?? stored.font)
  const [fontResult, setFontResult] = useState<{ key: string; font: LoadedFont | null } | null>(null)
  const [sharedNotice, setSharedNotice] = useState(shared !== null)
  const [view, setView] = useState<View>('closed')
  const [infoOpen, setInfoOpen] = useState(false)
  const undoTo = useRef(stored)

  useEffect(() => {
    if (shared) clearSharedBox()
    const onHash = () => {
      const box = readSharedBox()
      if (!box) return
      undoTo.current = storedSettings()
      setParams(box.params)
      setFontChoice(box.font)
      setSharedNotice(true)
      clearSharedBox()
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

  // measure the text in its font, so it fits the lid both ways
  const ink = useMemo(
    () => (font ? measureInk(params.label_text, font.cssFamily) : null),
    [font, params.label_text],
  )
  const labelWidth = ink ? fitLabelWidth(params, ink.width / ink.height) : 0

  const defines = useMemo(
    () =>
      toDefines(
        params,
        font && ink
          ? { font: font.scadName, width: labelWidth, shift: Math.round((ink.offset / ink.width) * labelWidth * 100) / 100 }
          : undefined,
      ),
    [params, font, ink, labelWidth],
  )
  const closedDefines = useMemo(() => toClosedDefines(defines), [defines])
  const warnings = useMemo(() => (hasLabel && fontStatus === 'error' ? [NO_FONT] : []), [hasLabel, fontStatus])
  // Only the view on screen renders live. The closed box is just to look at, so
  // from there the parts are made when you download them.
  const closed = view === 'closed'
  const frameKey = `${closed ? 'closed' : params.part}-${Math.round(params.length / 40)}-${Math.round(params.width / 40)}-${Math.round(params.height / 40)}`
  const { stl, shownFrameKey, status, busy, renderOnce } = useLiveRender({
    spawnWorker,
    file: MODEL_FILE,
    font: hasLabel ? font?.bytes : undefined,
    // without text the box needs no font, so don't wait for it
    ready: !hasLabel || fontStatus !== 'loading',
    label: 'Building the box',
    warnings,
    defines: closed ? closedDefines : defines,
    frameKey,
  })

  const set = <K extends keyof Params>(key: K, value: Params[K]) =>
    setParams((p) => clampParams({ ...p, [key]: value }))
  const inside = insideSize(params)

  return (
    <div className="app">
      <aside className="panel">
        <header className="panel-head">
          <MoreCreators />
          <h1>Storage box with lid</h1>
          <p>
            A box for your drawer in your own size, with its contents written on the lid. Set it up, then download and
            print.{' '}
            <button type="button" className="link about" onClick={() => setInfoOpen(true)}>
              Print tips, FAQ &amp; license
            </button>
          </p>
        </header>

        <div className="panel-scroll">
          <Section title="Box">
            <Slider
              label="Length"
              value={params.length}
              range={RANGES.length}
              hint="outside, lid included; the text runs along it"
              onChange={(v) => set('length', v)}
            />
            <Slider
              label="Width"
              value={params.width}
              range={RANGES.width}
              hint="outside, lid included"
              onChange={(v) => set('width', v)}
            />
            <Slider
              label="Height"
              value={params.height}
              range={RANGES.height}
              hint="closed, lid included"
              onChange={(v) => set('height', v)}
            />
            <p className="size-note">
              Room inside: {inside.length} × {inside.width} × {inside.height} mm (length × width × height)
            </p>
            <Slider
              label="Round corners"
              value={params.corner_radius}
              range={cornerRange(params.length, params.width)}
              hint="how round the corners are, seen from above"
              onChange={(v) => set('corner_radius', v)}
            />
            <Slider
              label="Wall thickness"
              value={params.wall}
              range={RANGES.wall}
              hint="side walls of the box"
              onChange={(v) => set('wall', v)}
            />
            <Slider
              label="Room around the lid"
              value={params.lid_play}
              range={RANGES.lid_play}
              hint="on every side; less is tighter"
              onChange={(v) => set('lid_play', v)}
            />
          </Section>

          <Section title="Text on the lid">
            <div className="field">
              <label htmlFor="label-text">Text</label>
              <input
                id="label-text"
                className="label-input"
                type="text"
                value={params.label_text}
                placeholder="No text"
                maxLength={MAX_LABEL_LENGTH}
                autoComplete="off"
                style={font ? { fontFamily: `"${font.cssFamily}", sans-serif` } : undefined}
                onChange={(e) => set('label_text', e.target.value)}
              />
            </div>
            {ink && (
              <p className="size-note">
                Size on the lid: {labelWidth} × {Math.round((labelWidth * ink.height * 10) / ink.width) / 10} mm
              </p>
            )}
            {hasLabel && (
              <>
                <Slider
                  label="Text depth"
                  value={params.label_depth}
                  range={RANGES.label_depth}
                  hint="0.6 mm is easy to read; 0.2 mm is only one layer"
                  onChange={(v) => set('label_depth', v)}
                />
                <FontPicker value={fontChoice} status={fontStatus} onChange={setFontChoice} />
              </>
            )}
          </Section>

          <Section title="View and download">
            <Choice label="View" value={view} options={VIEW_OPTIONS} onChange={setView} />
            <Choice label="Download" value={params.part} options={PART_OPTIONS} onChange={(v) => set('part', v)} />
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
        <MadeBy creator="storage-box" />
      </aside>

      <main className="stage">
        <Viewer stl={stl} frameKey={shownFrameKey} cameraPosition={CAMERA} />
        <StatusLine status={status} hasModel={stl !== null} />
        {sharedNotice && (
          <SharedNotice
            text="You opened a shared box. It replaced your own settings."
            onUndo={() => {
              setParams(undoTo.current.params)
              setFontChoice(undoTo.current.font)
              setSharedNotice(false)
            }}
            onDismiss={() => setSharedNotice(false)}
          />
        )}
        <StageActions
          creator="storage-box"
          shareUrl={() => shareUrl({ params, font: fontChoice })}
          shareTitle="My storage box"
          shareLabel="Share this box"
          stl={stl}
          makeStl={closed ? () => renderOnce(defines) : undefined}
          fileName={fileName(params.part)}
          busy={busy}
        />
      </main>
      <Info open={infoOpen} onClose={() => setInfoOpen(false)} />
    </div>
  )
}
