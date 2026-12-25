import {
  CreatorPage,
  Section,
  Slider,
  StatusLine,
  Toggle,
  useLiveRender,
  useSettings,
  Viewer,
} from '@stl-creator/stl-kit'
import { useMemo } from 'react'
import { Info } from './Info'
import { MODEL_FILE } from './scad/files'
import { holeRange, labelSize, RANGES, toDefines } from './scad/params'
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
    label: 'Shaping the label',
  })

  const size = labelSize(params)
  const frameKey = [size.width, size.height].map((mm) => Math.round(mm / 10)).join('-')

  return (
    <CreatorPage
      creator="key-label"
      title="Key label for paper"
      intro="A key tag with a paper name card that slides in, and a small cap that closes it. Change the text whenever you like. Prints without supports."
      noun="label"
      shareTitle="My key label"
      shareUrl={() => settingsStore.shareUrl(settings.current)}
      settings={settings}
      onReset={settings.reset}
      Info={Info}
      stl={stl}
      fileName="key-label.stl"
      busy={busy}
      stage={
        <>
          <Viewer stl={stl} frameKey={frameKey} />
          <StatusLine status={status} hasModel={stl !== null} />
        </>
      }
    >
      <Section title="Paper">
        <Slider
          label="Width"
          value={params.paper_width}
          range={RANGES.paper_width}
          hint="cut the paper to this size"
          onChange={(v) => set('paper_width', v)}
        />
        <Slider
          label="Height"
          value={params.paper_height}
          range={RANGES.paper_height}
          hint="cut the paper to this size"
          onChange={(v) => set('paper_height', v)}
        />
        <Slider
          label="Slot thickness"
          value={params.slot_thickness}
          range={RANGES.slot_thickness}
          hint="a bit more than the paper"
          onChange={(v) => set('slot_thickness', v)}
        />
      </Section>

      <Section title="Label">
        <Toggle label="Open back" checked={params.open_back} onChange={(v) => set('open_back', v)} />
        <Slider
          label="Key ring hole"
          value={params.hole_size}
          range={holeRange(params.paper_height)}
          hint="across"
          onChange={(v) => set('hole_size', v)}
        />
        <p className="size-note">
          Two parts: the label and a small cap. Together they are {size.width.toFixed(0)} × {size.height.toFixed(0)} × {size.thickness.toFixed(1)} mm.
        </p>
      </Section>
    </CreatorPage>
  )
}
