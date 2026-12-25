import {
  Choice,
  CreatorPage,
  Section,
  Slider,
  StatusLine,
  useLiveRender,
  useSettings,
  Viewer,
} from '@stl-creator/stl-kit'
import { useMemo } from 'react'
import { Info } from './Info'
import { MODEL_FILE } from './scad/files'
import { fileName, holderSize, PART_OPTIONS, RANGES, toDefines } from './scad/params'
import { settingsStore } from './settings'
import './App.css'

const spawnWorker = () => new Worker(new URL('./render.worker.ts', import.meta.url), { type: 'module' })

const markers = (n: number) => (n === 1 ? '1 marker' : `${n} markers`)

export default function App() {
  const settings = useSettings(settingsStore)
  const { params, set } = settings

  const defines = useMemo(() => toDefines(params), [params])
  const { stl, status, busy } = useLiveRender({
    spawnWorker,
    file: MODEL_FILE,
    defines,
    label: 'Building the holder',
  })

  const size = holderSize(params)
  const frameKey = `${params.part}-${Math.round(size.width / 40)}-${Math.round(size.depth / 40)}-${Math.round(size.height / 40)}`

  return (
    <CreatorPage
      creator="marker-holder"
      title="Angled marker holder"
      intro="A block that holds your markers at an angle, on the table or on the honeycomb storage wall. Set how many markers and the angle, then download and print."
      noun="marker holder"
      shareNoun="holder"
      shareTitle="My marker holder"
      shareUrl={() => settingsStore.shareUrl(settings.current)}
      settings={settings}
      onReset={settings.reset}
      Info={Info}
      stl={stl}
      fileName={fileName(params.part)}
      busy={busy}
      stage={
        <>
          <Viewer stl={stl} frameKey={frameKey} />
          <StatusLine status={status} hasModel={stl !== null} />
        </>
      }
    >
      <Section title="Markers">
        <Slider
          label="Side by side"
          value={params.columns}
          range={RANGES.columns}
          hint={markers(params.columns)}
          onChange={(v) => set('columns', v)}
        />
        <Slider
          label="Rows"
          value={params.rows}
          range={RANGES.rows}
          hint={`stacked in the front; ${markers(params.columns * params.rows)} in all`}
          onChange={(v) => set('rows', v)}
        />
        <Slider
          label="Angle"
          value={params.angle}
          range={RANGES.angle}
          hint="slope of the markers; higher is steeper"
          onChange={(v) => set('angle', v)}
        />
        <Slider
          label="Marker thickness"
          value={params.marker_size}
          range={RANGES.marker_size}
          hint="round or square; each cell gets 1 mm extra room"
          onChange={(v) => set('marker_size', v)}
        />
        <Slider
          label="Dividers"
          value={params.divider}
          range={RANGES.divider}
          hint="thicker gives more room for wide caps"
          onChange={(v) => set('divider', v)}
        />
        <Slider
          label="Cell depth"
          value={params.cell_depth}
          range={RANGES.cell_depth}
          hint="how far a marker goes in"
          onChange={(v) => set('cell_depth', v)}
        />
      </Section>

      <Section title="Download">
        <Choice label="Parts" value={params.part} options={PART_OPTIONS} onChange={(v) => set('part', v)} />
        <p className="size-note">
          Holder size: {size.width} × {size.depth} × {size.height} mm (width × depth × height)
        </p>
      </Section>
    </CreatorPage>
  )
}
