import { CreatorPage, Section, Slider, StatusLine, useLiveRender, useSettings, Viewer } from '@stl-creator/stl-kit'
import { useMemo } from 'react'
import { Info } from './Info'
import { MODEL_FILE } from './scad/files'
import { MAX_BULGES, nextBulge, RANGES, toDefines, type Bulge } from './scad/params'
import { settingsStore } from './settings'
import './App.css'

const spawnWorker = () => new Worker(new URL('./render.worker.ts', import.meta.url), { type: 'module' })

export default function App() {
  const settings = useSettings(settingsStore)
  const { params, set, setParams } = settings

  const defines = useMemo(() => toDefines(params), [params])
  const { stl, status, busy } = useLiveRender({ spawnWorker, file: MODEL_FILE, defines, label: 'Shaping the vase' })

  const setBulge = (index: number, bulge: Bulge) =>
    setParams((p) => ({ ...p, bulges: p.bulges.map((b, i) => (i === index ? bulge : b)) }))
  // re-frame the camera when the vase grows or shrinks a step, not on every tweak
  const widest = Math.max(params.bottom_radius, params.top_radius, ...params.bulges.map((b) => b[1] + params.top_radius))
  const frameKey = `${Math.round(params.height / 30)}-${Math.round(widest / 20)}`
  const heightRange = { min: 0, max: params.height, step: 1, unit: 'mm' }

  return (
    <CreatorPage
      creator="vase"
      title="Custom vase"
      intro="Shape a 3D-printable vase with height, width, sides and bulges. Check it in 3D, download the STL."
      noun="vase"
      shareTitle="My vase"
      shareUrl={() => settingsStore.shareUrl(settings.current)}
      settings={settings}
      onReset={settings.reset}
      Info={Info}
      stl={stl}
      fileName="vase.stl"
      busy={busy}
      stage={
        <>
          <Viewer stl={stl} frameKey={frameKey} />
          <StatusLine status={status} hasModel={stl !== null} />
        </>
      }
    >
      <Section title="Shape">
        <Slider label="Height" value={params.height} range={RANGES.height} onChange={(v) => set('height', v)} />
        <Slider label="Bottom radius" value={params.bottom_radius} range={RANGES.radius} onChange={(v) => set('bottom_radius', v)} />
        <Slider label="Upper radius" value={params.top_radius} range={RANGES.radius} hint="at the rim" onChange={(v) => set('top_radius', v)} />
        <Slider label="Wall thickness" value={params.wall} range={RANGES.wall} hint="the bottom is just as thick" onChange={(v) => set('wall', v)} />
        <Slider
          label="Sides"
          value={params.sides}
          range={RANGES.sides}
          hint="how round the vase is — more sides for a smoother print, larger file"
          onChange={(v) => set('sides', v)}
        />
      </Section>

      <Section title="Shell curve">
        <p className="note">
          Make the wall bulge out or pinch in. Each bulge sits at a height; a positive amount pushes the wall out,
          a negative one pulls it in. Add a few for a wavy vase.
        </p>
        {params.bulges.length === 0 && <p className="note">No bulges: the wall runs straight from bottom to rim.</p>}
        <ol className="bulges">
          {params.bulges.map((bulge, i) => (
            <li key={i} className="bulge">
              <div className="bulge-head">
                <span>Bulge {i + 1}</span>
                <button
                  type="button"
                  className="link"
                  onClick={() => setParams((p) => ({ ...p, bulges: p.bulges.filter((_, j) => j !== i) }))}
                >
                  Remove
                </button>
              </div>
              <Slider label="Height" value={bulge[0]} range={heightRange} hint="from the bottom" onChange={(v) => setBulge(i, [v, bulge[1]])} />
              <Slider label="Amount" value={bulge[1]} range={RANGES.amount} hint="out +, in −" onChange={(v) => setBulge(i, [bulge[0], v])} />
            </li>
          ))}
        </ol>
        <button
          type="button"
          className="secondary"
          disabled={params.bulges.length >= MAX_BULGES}
          onClick={() =>
            setParams((p) =>
              p.bulges.length >= MAX_BULGES ? p : { ...p, bulges: [...p.bulges, nextBulge(p.bulges, p.height)] },
            )
          }
        >
          Add bulge
        </button>
      </Section>
    </CreatorPage>
  )
}
