import { useEffect, useRef, useState } from 'react'
import {
  DEFAULTS,
  KeycapSections,
  keycapUrl,
  modelFile,
  RANGES,
  shareUrl,
  toDefines,
  useKeycapSettings,
  type Half,
} from '@stl-creator/keycap-kit'
import {
  Choice,
  MadeBy,
  MoreCreators,
  Renderer,
  Section,
  SharedNotice,
  SheetDialog,
  Slider,
  StageActions,
  StatusLine,
  Superseded,
  Viewer,
  type RenderStatus,
} from '@stl-creator/stl-kit'
import { KeyPicker } from './components/KeyPicker'
import { LegendGrid } from './components/LegendGrid'
import { Info } from './Info'
import { layoutKeys, setLegend, type LayoutKey } from './scad/sofle'
import './App.css'

const spawnWorker = () => new Worker(new URL('./render.worker.ts', import.meta.url), { type: 'module' })

export default function App() {
  const settings = useKeycapSettings('set')
  const { params, setParams, set, font, fontStatus, legendFont } = settings
  const [profileRow, setProfileRow] = useState(2)
  const [model, setModel] = useState<{
    stl: ArrayBuffer
    view: Half
    /** Layout keys of the rendered set, for click-to-edit. */
    keys: LayoutKey[]
  } | null>(null)
  const [selection, setSelection] = useState<{ id: string; from: 'view' | 'panel' } | null>(null)
  const selectedKey = selection?.id ?? null
  const stl = model?.stl ?? null
  const [status, setStatus] = useState<RenderStatus>({ kind: 'idle' })
  const [infoOpen, setInfoOpen] = useState(false)
  const [legendsOpen, setLegendsOpen] = useState(false)
  const renderer = useRef<Renderer | null>(null)
  // last render time per view, so the loader can estimate how long it takes
  const renderTimes = useRef<Record<Half, number>>({ both: 6000, left: 3500, right: 3500 })
  const renderRun = useRef(0)

  // re-render shortly after the last change
  useEffect(() => {
    if (fontStatus === 'loading') return
    renderer.current ??= new Renderer(spawnWorker)
    const timer = setTimeout(() => {
      const view = params.half
      setStatus({
        kind: 'rendering',
        label: `Rendering ${layoutKeys(params).length} keys`,
        expectedMs: renderTimes.current[view],
        run: ++renderRun.current,
        big: true,
      })
      renderer
        .current!.render({
          file: modelFile('set'),
          defines: toDefines(params, 'set', font?.scadName),
          font: font?.bytes,
        })
        .then(
          (result) => {
            renderTimes.current[view] = result.ms
            setModel({
              stl: result.stl,
              view,
              keys: layoutKeys(params),
            })
            const warnings = result.logs.filter((l) => /^WARNING/.test(l))
            if (!font) warnings.unshift('No legend font loaded, so legends are left out.')
            setStatus({
              kind: 'done',
              ms: result.ms,
              triangles: (result.stl.byteLength - 84) / 50,
              warnings,
            })
          },
          (error: Error & { logs?: string[] }) => {
            if (error instanceof Superseded) return
            setStatus({ kind: 'error', message: error.message, logs: error.logs ?? [] })
          },
        )
    }, 180)
    return () => clearTimeout(timer)
  }, [params, font, fontStatus])

  const busy = status.kind === 'rendering'

  return (
    <div className="app">
      <aside className="panel">
        <header className="panel-head">
          <MoreCreators />
          <h1>Sofle keycap set</h1>
          <p>
            Sculpted keycaps for a whole Sofle keyboard, with your own legends. Download the STL.{' '}
            <button type="button" className="link about" onClick={() => setInfoOpen(true)}>
              Print tips, FAQ &amp; license
            </button>
          </p>
          <p className="other-creator">
            Just one key? <a href={keycapUrl('key')}>Make a single keycap</a>
          </p>
        </header>

        <div className="panel-scroll">
          <Section title="Set">
            <Choice<Half>
              label="Half"
              value={params.half}
              options={[
                { value: 'both', label: 'Both' },
                { value: 'left', label: 'Left' },
                { value: 'right', label: 'Right' },
              ]}
              onChange={(v) => set('half', v)}
            />
            <Slider label="Thumb key length" value={params.thumb_length} range={RANGES.thumb_length} onChange={(v) => set('thumb_length', v)} />
            <Slider label="Thumb key tilt" value={params.thumb_roll} range={RANGES.thumb_roll} hint="outwards" onChange={(v) => set('thumb_roll', v)} />
            <div className="field">
              <span className="label">Legends</span>
              <button type="button" className="legend-preview" onClick={() => setLegendsOpen(true)}>
                <LegendGrid params={params} variant="preview" fontFamily={legendFont} />
              </button>
              <div className="legend-actions">
                <button type="button" className="secondary" onClick={() => setLegendsOpen(true)}>
                  Edit legends
                </button>
                <span className="note">or click a key in the 3D view</span>
              </div>
            </div>
          </Section>

          <KeycapSections settings={settings} row={profileRow} onRow={setProfileRow} pickRow />
        </div>
        <MadeBy creator="keycaps" />
      </aside>

      <main className="stage">
        <Viewer stl={stl} frameKey={model?.view ?? params.half} onPointerMissed={() => setSelection(null)}>
          {model
            ? (shown) => (
                <KeyPicker
                  model={shown}
                  editing={{
                    keys: model.keys,
                    selected: selectedKey,
                    inputOpen: selection?.from === 'view',
                    onSelect: (id) => setSelection(id ? { id, from: 'view' } : null),
                    onLegend: (id, legend) => setParams((p) => setLegend(p, id, legend)),
                    fontFamily: legendFont,
                  }}
                />
              )
            : undefined}
        </Viewer>
        <StatusLine status={status} hasModel={stl !== null} />
        {settings.sharedNotice && (
          <SharedNotice
            text="You opened a shared keycap set. It replaced your own settings."
            onUndo={settings.undoShared}
            onDismiss={settings.dismissShared}
          />
        )}
        <StageActions
          creator="keycaps"
          eventData={{ mode: 'set' }}
          shareUrl={() => shareUrl({ mode: 'set', params, font: settings.fontChoice })}
          shareTitle="Keycap set"
          shareLabel="Share this set"
          stl={stl}
          fileName={`sofle-${model?.view ?? params.half}.stl`}
          busy={busy}
        />
      </main>
      <Info open={infoOpen} onClose={() => setInfoOpen(false)} />
      <SheetDialog open={legendsOpen} onClose={() => setLegendsOpen(false)} title="Legends" size="medium">
        <div className="legend-editor">
          <p className="note">
            Type the legend for each key; leave a box empty for a blank keycap. Homing bumps go on{' '}
            {params.home_keys.join(' and ') || 'no keys'}, set under Homing bumps.
          </p>
          <LegendGrid
            params={params}
            variant="edit"
            selected={selectedKey}
            fontFamily={legendFont}
            onSelect={(id) => setSelection(id ? { id, from: 'panel' } : null)}
            onLegend={(id, legend) => setParams((p) => setLegend(p, id, legend))}
          />
          <button
            type="button"
            className="link"
            onClick={() => setParams((p) => ({ ...p, left: DEFAULTS.left, right: DEFAULTS.right }))}
          >
            Reset to the default legends
          </button>
        </div>
      </SheetDialog>
    </div>
  )
}
