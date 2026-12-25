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
  CreatorPage,
  Section,
  SheetDialog,
  Slider,
  StatusLine,
  useLiveRender,
  Viewer,
} from '@stl-creator/stl-kit'
import { useMemo, useState } from 'react'
import { KeyPicker } from './components/KeyPicker'
import { LegendGrid } from './components/LegendGrid'
import { Info } from './Info'
import { layoutKeys, setLegend } from './scad/sofle'
import './App.css'

const spawnWorker = () => new Worker(new URL('./render.worker.ts', import.meta.url), { type: 'module' })

const NO_FONT = 'No legend font loaded, so legends are left out.'

export default function App() {
  const settings = useKeycapSettings('set')
  const { params, setParams, set, font, fontStatus, legendFont } = settings
  const [profileRow, setProfileRow] = useState(2)
  const [selection, setSelection] = useState<{ id: string; from: 'view' | 'panel' } | null>(null)
  const selectedKey = selection?.id ?? null
  const [legendsOpen, setLegendsOpen] = useState(false)

  const defines = useMemo(() => toDefines(params, 'set', font?.scadName), [params, font])
  const warnings = useMemo(() => (fontStatus === 'error' ? [NO_FONT] : []), [fontStatus])
  const { stl, shownFrameKey, status, busy } = useLiveRender({
    spawnWorker,
    file: modelFile('set'),
    defines,
    font: font?.bytes,
    ready: fontStatus !== 'loading',
    label: `Rendering ${layoutKeys(params).length} keys`,
    warnings,
    frameKey: params.half,
    expectedMs: params.half === 'both' ? 6000 : 3500,
    big: true,
  })
  // the keys on screen, for click-to-edit
  const keys = useMemo(() => layoutKeys(params, shownFrameKey as Half), [params, shownFrameKey])

  return (
    <>
      <CreatorPage
        creator="keycaps"
        title="Sofle keycap set"
        intro="Sculpted keycaps for a whole Sofle keyboard, with your own legends. Download the STL."
        related={
          <p className="other-creator">
            Just one key? <a href={keycapUrl('key')}>Make a single keycap</a>
          </p>
        }
        noun="keycap set"
        shareNoun="set"
        shareTitle="Keycap set"
        shareUrl={() => shareUrl({ mode: 'set', ...settings.current })}
        eventData={{ mode: 'set' }}
        settings={settings}
        Info={Info}
        stl={stl}
        fileName={`sofle-${params.half}.stl`}
        busy={busy}
        stage={
          <>
            <Viewer stl={stl} frameKey={shownFrameKey} onPointerMissed={() => setSelection(null)}>
              {stl
                ? (shown) => (
                    <KeyPicker
                      model={shown}
                      editing={{
                        keys,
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
          </>
        }
      >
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
      </CreatorPage>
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
    </>
  )
}
