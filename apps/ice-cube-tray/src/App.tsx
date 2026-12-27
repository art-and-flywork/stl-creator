import { CreatorPage, Section, Slider, StatusLine, useLiveRender, useSettings, Viewer } from '@stl-creator/stl-kit'
import { useMemo } from 'react'
import { Info } from './Info'
import { MODEL_FILE } from './scad/files'
import { countRange, RANGES, toDefines, traySize } from './scad/params'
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
    label: 'Shaping the tray',
  })

  const size = traySize(params)
  const frameKey = [size.width, size.length, size.height].map((mm) => Math.round(mm / 20)).join('-')

  return (
    <CreatorPage
      creator="ice-cube-tray"
      title="Ice cube tray"
      intro="An ice cube tray with your own ice cube size and number of cubes. Download the STL and print it without supports, in PETG or flexible TPU."
      noun="tray"
      shareTitle="My ice cube tray"
      shareUrl={() => settingsStore.shareUrl(settings.current)}
      settings={settings}
      onReset={settings.reset}
      Info={Info}
      stl={stl}
      fileName="ice-cube-tray.stl"
      busy={busy}
      stage={
        <>
          <Viewer stl={stl} frameKey={frameKey} />
          <StatusLine status={status} hasModel={stl !== null} />
        </>
      }
    >
      <Section title="Ice cube">
        <Slider
          label="Width"
          value={params.cube_width}
          range={RANGES.cube_width}
          hint="left to right"
          onChange={(v) => set('cube_width', v)}
        />
        <Slider
          label="Length"
          value={params.cube_length}
          range={RANGES.cube_length}
          hint="front to back"
          onChange={(v) => set('cube_length', v)}
        />
        <Slider
          label="Height"
          value={params.cube_height}
          range={RANGES.cube_height}
          hint="how deep the ice is"
          onChange={(v) => set('cube_height', v)}
        />
      </Section>

      <Section title="Tray">
        <Slider
          label="Columns"
          value={params.columns}
          range={countRange(params.cube_width)}
          hint="ice cubes from left to right"
          onChange={(v) => set('columns', v)}
        />
        <Slider
          label="Rows"
          value={params.rows}
          range={countRange(params.cube_length)}
          hint="ice cubes from front to back"
          onChange={(v) => set('rows', v)}
        />
        <p className="size-note">
          {params.columns * params.rows} ice cubes. The whole tray is {size.width.toFixed(0)} ×{' '}
          {size.length.toFixed(0)} × {size.height.toFixed(0)} mm.
        </p>
      </Section>
    </CreatorPage>
  )
}
