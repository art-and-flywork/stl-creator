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
  clampParams,
  countRange,
  DEFAULTS,
  loadParams,
  RANGES,
  saveParams,
  toDefines,
  traySize,
  type Params,
} from './scad/params'
import { Info } from './Info'
import { clearSharedTray, readSharedTray, shareUrl } from './share'
import './App.css'

const spawnWorker = () => new Worker(new URL('./render.worker.ts', import.meta.url), { type: 'module' })

const shared = readSharedTray()
const stored = loadParams()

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
    label: 'Shaping the tray',
  })

  const set = <K extends keyof Params>(key: K, value: Params[K]) =>
    setParams((p) => clampParams({ ...p, [key]: value }))
  const size = traySize(params)
  const frameKey = [size.width, size.length, size.height].map((mm) => Math.round(mm / 20)).join('-')

  return (
    <div className="app">
      <aside className="panel">
        <header className="panel-head">
          <MoreCreators />
          <h1>Ice cube tray</h1>
          <p>
            An ice cube tray with your own ice cube size and number of cubes. Prints without supports, in PETG or
            flexible TPU.{' '}
            <button type="button" className="link about" onClick={() => setInfoOpen(true)}>
              Print tips, FAQ &amp; license
            </button>
          </p>
        </header>

        <div className="panel-scroll">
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

          <button type="button" className="link reset-all" onClick={() => setParams({ ...DEFAULTS })}>
            Reset all settings
          </button>
        </div>
        <MadeBy creator="ice-cube-tray" />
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
          creator="ice-cube-tray"
          shareUrl={() => shareUrl(params)}
          shareTitle="My ice cube tray"
          shareLabel="Share this tray"
          stl={stl}
          fileName="ice-cube-tray.stl"
          busy={busy}
        />
      </main>
      <Info open={infoOpen} onClose={() => setInfoOpen(false)} />
    </div>
  )
}
