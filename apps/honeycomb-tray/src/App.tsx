import {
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
  bottomHoleRange,
  clampParams,
  clipSpan,
  DEFAULTS,
  loadParams,
  RANGES,
  saveParams,
  toDefines,
  type Params,
} from './scad/params'
import { Info } from './Info'
import { clearSharedTray, readSharedTray, shareUrl } from './share'
import './App.css'

const spawnWorker = () => new Worker(new URL('./render.worker.ts', import.meta.url), { type: 'module' })

const shared = readSharedTray()
const stored = loadParams()

const holes = (n: number) => (n === 1 ? '1 hole' : `${n} holes`)

export default function App() {
  const [params, setParams] = useState<Params>(shared ?? stored)
  const [sharedNotice, setSharedNotice] = useState(shared !== null)
  const [infoOpen, setInfoOpen] = useState(false)
  const undoTo = useRef(stored)

  useEffect(() => {
    if (shared) clearSharedTray()
    const onHash = () => {
      const tray = readSharedTray()
      if (!tray) return
      undoTo.current = loadParams()
      setParams(tray)
      setSharedNotice(true)
      clearSharedTray()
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
    label: 'Building the tray',
  })

  const set = <K extends keyof Params>(key: K, value: Params[K]) =>
    setParams((p) => clampParams({ ...p, [key]: value }))
  const frameKey = `${Math.round(params.width / 40)}-${Math.round(params.height / 40)}-${Math.round(params.depth / 40)}`
  const span = clipSpan(params)

  return (
    <div className="app">
      <aside className="panel">
        <header className="panel-head">
          <MoreCreators />
          <h1>Honeycomb wall tray</h1>
          <p>
            A tray with a honeycomb front that clips onto the honeycomb storage wall. Set width, height and depth,
            then download and print.{' '}
            <button type="button" className="link about" onClick={() => setInfoOpen(true)}>
              Print tips, FAQ &amp; license
            </button>
          </p>
        </header>

        <div className="panel-scroll">
          <Section title="Tray">
            <Slider
              label="Width"
              value={params.width}
              range={RANGES.width}
              hint={`outside; clips ${holes(span.across)} apart`}
              onChange={(v) => set('width', v)}
            />
            <Slider
              label="Height"
              value={params.height}
              range={RANGES.height}
              hint={`back plate included; clips ${holes(span.up)} apart`}
              onChange={(v) => set('height', v)}
            />
            <Slider
              label="Depth"
              value={params.depth}
              range={RANGES.depth}
              hint="front to wall, back plate included"
              onChange={(v) => set('depth', v)}
            />
            <Slider
              label="Opening in the bottom"
              value={params.bottom_hole}
              range={bottomHoleRange(params.width)}
              hint="0 for a solid bottom; lets dust and small bits fall through"
              onChange={(v) => set('bottom_hole', v)}
            />
          </Section>

          <button type="button" className="link reset-all" onClick={() => setParams({ ...DEFAULTS })}>
            Reset all settings
          </button>
        </div>
        <MadeBy creator="honeycomb-tray" />
      </aside>

      <main className="stage">
        <Viewer stl={stl} frameKey={frameKey} />
        <StatusLine status={status} hasModel={stl !== null} />
        {sharedNotice && (
          <SharedNotice
            text="You opened a shared tray. It replaced your own settings."
            onUndo={() => {
              setParams(undoTo.current)
              setSharedNotice(false)
            }}
            onDismiss={() => setSharedNotice(false)}
          />
        )}
        <StageActions
          creator="honeycomb-tray"
          shareUrl={() => shareUrl(params)}
          shareTitle="My honeycomb wall tray"
          shareLabel="Share this tray"
          stl={stl}
          fileName="honeycomb-tray.stl"
          busy={busy}
        />
      </main>
      <Info open={infoOpen} onClose={() => setInfoOpen(false)} />
    </div>
  )
}
