import {
  KeycapSections,
  keycapUrl,
  modelFile,
  RANGES,
  ROWS,
  shareUrl,
  toDefines,
  useKeycapSettings,
  type Bump,
} from '@stl-creator/keycap-kit'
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
import { useMemo, useState } from 'react'
import { fileName } from './fileName'
import { Info } from './Info'
import './App.css'

const spawnWorker = () => new Worker(new URL('./render.worker.ts', import.meta.url), { type: 'module' })

const NO_FONT = 'No legend font loaded, so the legend is left out.'

export default function App() {
  const settings = useKeycapSettings('key')
  const { params, set, font, fontStatus } = settings
  const [infoOpen, setInfoOpen] = useState(false)

  const defines = useMemo(() => toDefines(params, 'key', font?.scadName), [params, font])
  const warnings = useMemo(() => (fontStatus === 'error' ? [NO_FONT] : []), [fontStatus])
  const { stl, status, busy } = useLiveRender({
    spawnWorker,
    file: modelFile('key'),
    defines,
    font: font?.bytes,
    ready: fontStatus !== 'loading',
    label: 'Rendering the key',
    warnings,
  })

  return (
    <div className="app">
      <aside className="panel">
        <header className="panel-head">
          <MoreCreators />
          <h1>Single keycap</h1>
          <p>
            One sculpted keycap with your own legend, for MX-style switches. Download the STL.{' '}
            <button type="button" className="link about" onClick={() => setInfoOpen(true)}>
              Print tips, FAQ &amp; license
            </button>
          </p>
          <p className="other-creator">
            Need them all? <a href={keycapUrl('set')}>Make a whole Sofle set</a>
          </p>
        </header>

        <div className="panel-scroll">
          <Section title="Key">
            <div className="field">
              <label htmlFor="legend">Legend</label>
              <input
                id="legend"
                className="legend-input"
                type="text"
                value={params.legend_text}
                placeholder="Blank"
                maxLength={8}
                autoComplete="off"
                style={{ fontFamily: settings.legendFont }}
                onChange={(e) => set('legend_text', e.target.value)}
              />
            </div>
            <Choice label="Row" value={params.row} options={ROWS} onChange={(v) => set('row', v)} />
            <Slider label="Length" value={params.length} range={RANGES.length} hint="1.5 for the Sofle thumb key" onChange={(v) => set('length', v)} />
            <Slider label="Sideways tilt" value={params.roll} range={RANGES.roll} onChange={(v) => set('roll', v)} />
            <Choice<Bump>
              label="Homing bump"
              value={params.bump}
              options={[
                { value: 'auto', label: 'Auto' },
                { value: 'on', label: 'On' },
                { value: 'off', label: 'Off' },
              ]}
              onChange={(v) => set('bump', v)}
            />
          </Section>

          <KeycapSections settings={settings} row={params.row} onRow={(row) => set('row', row)} />
        </div>
        <MadeBy creator="single-keycap" />
      </aside>

      <main className="stage">
        <Viewer stl={stl} frameKey="key" />
        <StatusLine status={status} hasModel={stl !== null} />
        {settings.sharedNotice && (
          <SharedNotice
            text="You opened a shared keycap. It replaced your own settings."
            onUndo={settings.undoShared}
            onDismiss={settings.dismissShared}
          />
        )}
        <StageActions
          creator="single-keycap"
          eventData={{ mode: 'key' }}
          shareUrl={() => shareUrl({ mode: 'key', params, font: settings.fontChoice })}
          shareTitle="Keycap"
          shareLabel="Share this keycap"
          stl={stl}
          fileName={fileName(params)}
          busy={busy}
        />
      </main>
      <Info open={infoOpen} onClose={() => setInfoOpen(false)} />
    </div>
  )
}
