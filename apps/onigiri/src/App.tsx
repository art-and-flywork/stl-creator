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
import { CORNER_OPTIONS, handleLengthRange, RANGES, toDefines } from './scad/params'
import { settingsStore } from './settings'
import './App.css'

const spawnWorker = () => new Worker(new URL('./render.worker.ts', import.meta.url), { type: 'module' })

export default function App() {
  const settings = useSettings(settingsStore)
  const { params, set } = settings

  const defines = useMemo(() => toDefines(params), [params])
  const { stl, status, busy } = useLiveRender({
    spawnWorker,
    file: MODEL_FILE,
    defines,
    label: 'Shaping the mold',
  })

  const frameKey = `${Math.round(params.diameter / 20)}-${Math.round(params.height / 15)}-${params.corners}`
  const lengthRange = handleLengthRange(params.diameter, params.corners)

  return (
    <CreatorPage
      creator="onigiri"
      title="Onigiri rice mold"
      intro="A three-part mold — base, ring and press — in one STL. Set diameter, height and corners, then download and print."
      noun="mold"
      shareTitle="My onigiri mold"
      shareUrl={() => settingsStore.shareUrl(settings.current)}
      settings={settings}
      onReset={settings.reset}
      Info={Info}
      stl={stl}
      fileName="onigiri.stl"
      busy={busy}
      stage={
        <>
          <Viewer stl={stl} frameKey={frameKey} />
          <StatusLine status={status} hasModel={stl !== null} />
        </>
      }
    >
      <Section title="Mold">
        <Slider
          label="Diameter"
          value={params.diameter}
          range={RANGES.diameter}
          hint="rice cavity — how wide the onigiri is"
          onChange={(v) => set('diameter', v)}
        />
        <Slider
          label="Height"
          value={params.height}
          range={RANGES.height}
          hint="thickness of the rice / height of the ring"
          onChange={(v) => set('height', v)}
        />
        <Choice
          label="Corners"
          value={params.corners}
          options={[...CORNER_OPTIONS]}
          onChange={(v) => set('corners', v)}
        />
        <Slider
          label="Corner radius"
          value={params.corner_radius}
          range={RANGES.corner_radius}
          hint="how soft the corners are"
          onChange={(v) => set('corner_radius', v)}
        />
        <Slider
          label="Handle length"
          value={params.handle_length}
          range={lengthRange}
          hint="at least 5 mm shorter than the press"
          onChange={(v) => set('handle_length', v)}
        />
        <Slider
          label="Handle height"
          value={params.handle_height}
          range={RANGES.handle_height}
          hint="how tall the grip is"
          onChange={(v) => set('handle_height', v)}
        />
        <Slider
          label="Handle thickness"
          value={params.handle_width}
          range={RANGES.handle_width}
          hint="how thick the round rim is"
          onChange={(v) => set('handle_width', v)}
        />
      </Section>
    </CreatorPage>
  )
}
