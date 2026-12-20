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
import { useEffect, useMemo, useRef, useState } from 'react'
import { MODEL_FILE } from './scad/files'
import {
  clampParams,
  DEFAULTS,
  fileName,
  holderSize,
  loadParams,
  PART_OPTIONS,
  RANGES,
  saveParams,
  toDefines,
  type Params,
} from './scad/params'
import { Info } from './Info'
import { clearSharedHolder, readSharedHolder, shareUrl } from './share'
import './App.css'

const spawnWorker = () => new Worker(new URL('./render.worker.ts', import.meta.url), { type: 'module' })

const shared = readSharedHolder()
const stored = loadParams()

const markers = (n: number) => (n === 1 ? '1 marker' : `${n} markers`)

export default function App() {
  const [params, setParams] = useState<Params>(shared ?? stored)
  const [sharedNotice, setSharedNotice] = useState(shared !== null)
  const [infoOpen, setInfoOpen] = useState(false)
  const undoTo = useRef(stored)

  useEffect(() => {
    if (shared) clearSharedHolder()
    const onHash = () => {
      const holder = readSharedHolder()
      if (!holder) return
      undoTo.current = loadParams()
      setParams(holder)
      setSharedNotice(true)
      clearSharedHolder()
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => saveParams(params), [params])

  const defines = useMemo(() => toDefines(params), [params])
  const { stl, status, busy } = useLiveRender({
    spawnWorker,
    file: MODEL_FILE,
    defines,
    label: 'Building the holder',
  })

  const set = <K extends keyof Params>(key: K, value: Params[K]) =>
    setParams((p) => clampParams({ ...p, [key]: value }))
  const size = holderSize(params)
  const frameKey = `${params.part}-${Math.round(size.width / 40)}-${Math.round(size.depth / 40)}-${Math.round(size.height / 40)}`

  return (
    <div className="app">
      <aside className="panel">
        <header className="panel-head">
          <MoreCreators />
          <h1>Angled marker holder</h1>
          <p>
            A block that holds your markers at an angle, on the table or on the honeycomb storage wall. Set how many
            markers and the angle, then download and print.{' '}
            <button type="button" className="link about" onClick={() => setInfoOpen(true)}>
              Print tips, FAQ &amp; license
            </button>
          </p>
        </header>

        <div className="panel-scroll">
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

          <button type="button" className="link reset-all" onClick={() => setParams({ ...DEFAULTS })}>
            Reset all settings
          </button>
        </div>
        <MadeBy creator="marker-holder" />
      </aside>

      <main className="stage">
        <Viewer stl={stl} frameKey={frameKey} />
        <StatusLine status={status} hasModel={stl !== null} />
        {sharedNotice && (
          <SharedNotice
            text="You opened a shared marker holder. It replaced your own settings."
            onUndo={() => {
              setParams(undoTo.current)
              setSharedNotice(false)
            }}
            onDismiss={() => setSharedNotice(false)}
          />
        )}
        <StageActions
          creator="marker-holder"
          shareUrl={() => shareUrl(params)}
          shareTitle="My marker holder"
          shareLabel="Share this holder"
          stl={stl}
          fileName={fileName(params.part)}
          busy={busy}
        />
      </main>
      <Info open={infoOpen} onClose={() => setInfoOpen(false)} />
    </div>
  )
}
