import { CreatorPage, Section, Slider, StatusLine, useLiveRender, useSettings, Viewer } from '@stl-creator/stl-kit'
import { useMemo } from 'react'
import { Info } from './Info'
import { MODEL_FILE } from './scad/files'
import { capSize, cornerRange, RANGES, toDefines } from './scad/params'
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
    label: 'Shaping the cap',
  })

  const size = capSize(params)
  const frameKey = [size.length, size.width, size.height].map((mm) => Math.round(mm / 10)).join('-')

  return (
    <CreatorPage
      creator="chair-leg-cap"
      title="Chair leg cap"
      intro="A soft cap that slides over a chair leg and saves your floor from scratches. For straight and leaning legs. Download the STL and print it in TPU, without supports."
      noun="cap"
      shareTitle="My chair leg cap"
      shareUrl={() => settingsStore.shareUrl(settings.current)}
      settings={settings}
      onReset={settings.reset}
      Info={Info}
      stl={stl}
      fileName="chair-leg-cap.stl"
      busy={busy}
      stage={
        <>
          <Viewer stl={stl} frameKey={frameKey} />
          <StatusLine status={status} hasModel={stl !== null} />
        </>
      }
    >
      <Section title="Chair leg">
        <Slider
          label="Width"
          value={params.leg_width}
          range={RANGES.leg_width}
          hint="straight across the leg, not along the floor"
          onChange={(v) => set('leg_width', v)}
        />
        <Slider
          label="Thickness"
          value={params.leg_thickness}
          range={RANGES.leg_thickness}
          hint="same as the width for a round or square leg"
          onChange={(v) => set('leg_thickness', v)}
        />
        <Slider
          label="Corner rounding"
          value={params.corner_radius}
          range={cornerRange(params.leg_width, params.leg_thickness)}
          hint="highest for a round leg or round sides"
          onChange={(v) => set('corner_radius', v)}
        />
        <Slider
          label="Lean"
          value={params.angle}
          range={RANGES.angle}
          hint="0 is straight up; leans along the width"
          onChange={(v) => set('angle', v)}
        />
      </Section>

      <Section title="Cap">
        <Slider
          label="Height"
          value={params.height}
          range={RANGES.height}
          hint="how far it reaches up the leg"
          onChange={(v) => set('height', v)}
        />
        <Slider
          label="Sole"
          value={params.sole}
          range={RANGES.sole}
          hint="between the leg and the floor"
          onChange={(v) => set('sole', v)}
        />
        <Slider
          label="Ribs"
          value={params.rib_depth}
          range={RANGES.rib_depth}
          hint="grooves under the sole; 0 is smooth"
          onChange={(v) => set('rib_depth', v)}
        />
        <Slider label="Wall" value={params.wall} range={RANGES.wall} onChange={(v) => set('wall', v)} />
        <Slider
          label="Grip"
          value={params.squeeze}
          range={RANGES.squeeze}
          hint="how much smaller than the leg; more is tighter"
          onChange={(v) => set('squeeze', v)}
        />
        <p className="size-note">
          From above the cap is {size.length.toFixed(0)} × {size.width.toFixed(0)} mm. It is {size.height.toFixed(0)} mm
          high.
        </p>
      </Section>
    </CreatorPage>
  )
}
