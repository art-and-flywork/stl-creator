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
  CreatorPage,
  Section,
  Slider,
  StatusLine,
  TextField,
  useLiveRender,
  Viewer,
} from '@stl-creator/stl-kit'
import { useMemo } from 'react'
import { fileName } from './fileName'
import { Info } from './Info'
import './App.css'

const spawnWorker = () => new Worker(new URL('./render.worker.ts', import.meta.url), { type: 'module' })

const NO_FONT = 'No legend font loaded, so the legend is left out.'

export default function App() {
  const settings = useKeycapSettings('key')
  const { params, set, font, fontStatus } = settings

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
    <CreatorPage
      creator="single-keycap"
      title="Single keycap"
      intro="One sculpted keycap with your own legend, for MX-style switches. Download the STL."
      related={
        <p className="other-creator">
          Need them all? <a href={keycapUrl('set')}>Make a whole Sofle set</a>
        </p>
      }
      noun="keycap"
      shareTitle="Keycap"
      shareUrl={() => shareUrl({ mode: 'key', ...settings.current })}
      eventData={{ mode: 'key' }}
      settings={settings}
      Info={Info}
      stl={stl}
      fileName={fileName(params)}
      busy={busy}
      stage={
        <>
          <Viewer stl={stl} frameKey="key" />
          <StatusLine status={status} hasModel={stl !== null} />
        </>
      }
    >
      <Section title="Key">
        <TextField
          label="Legend"
          className="legend-input"
          value={params.legend_text}
          placeholder="Blank"
          maxLength={8}
          fontFamily={settings.legendFont}
          onChange={(v) => set('legend_text', v)}
        />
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
    </CreatorPage>
  )
}
