import {
  CreatorPage,
  PlasticMesh,
  Section,
  Slider,
  StatusLine,
  Toggle,
  useLiveRender,
  useSettings,
  Viewer,
} from '@stl-creator/stl-kit'
import { useMemo } from 'react'
import { CutterNote } from './CutterNote'
import { Info } from './Info'
import { MODEL_FILE } from './scad/files'
import { cutterSize, holeRange, labelSize, RANGES, toDefines, visiblePaper } from './scad/params'
import { settingsStore } from './settings'
import './App.css'

const spawnWorker = () => new Worker(new URL('./render.worker.ts', import.meta.url), { type: 'module' })

/** Starts the frame key of models with the paper cutter, which get a note in the 3D view. */
const WITH_CUTTER = 'cutter'

/** Nearly from the front, so the cap on the left and the note on the right both fit. */
const CAMERA: [number, number, number] = [14, -72, 66]

export default function App() {
  const settings = useSettings(settingsStore)
  const { params, set } = settings

  const size = labelSize(params)
  const cutter = cutterSize(params)
  const visible = visiblePaper(params)
  const frameKey = [params.paper_cutter ? WITH_CUTTER : 'label', ...[size.width, size.height].map((mm) => Math.round(mm / 10))].join('-')

  const defines = useMemo(() => toDefines(params), [params])
  const { stl, shownFrameKey, status, busy } = useLiveRender({
    spawnWorker,
    file: MODEL_FILE,
    defines,
    label: 'Shaping the label',
    frameKey,
  })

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
          <Viewer stl={stl} frameKey={shownFrameKey} cameraPosition={CAMERA}>
            {({ geometry }) => (
              <>
                <PlasticMesh geometry={geometry} />
                {shownFrameKey.startsWith(WITH_CUTTER) && <CutterNote geometry={geometry} cutterHeight={cutter.height} />}
              </>
            )}
          </Viewer>
          <StatusLine status={status} hasModel={stl !== null} />
        </>
      }
    >
      <Section title="Paper">
        <Slider
          label="Width"
          value={params.paper_width}
          range={RANGES.paper_width}
          hint="the paper card itself"
          onChange={(v) => set('paper_width', v)}
        />
        <Slider
          label="Height"
          value={params.paper_height}
          range={RANGES.paper_height}
          hint="the paper card itself"
          onChange={(v) => set('paper_height', v)}
        />
        <Slider
          label="Slot thickness"
          value={params.slot_thickness}
          range={RANGES.slot_thickness}
          hint="room to slide the paper in"
          onChange={(v) => set('slot_thickness', v)}
        />
        <p className="size-note">
          The edges hold the paper on all sides. {visible.width.toFixed(1)} × {visible.height.toFixed(1)} mm stays visible, so keep your text within that.
        </p>
      </Section>

      <Section title="Paper cutter">
        <Toggle label="Add a paper cutter" checked={params.paper_cutter} onChange={(v) => set('paper_cutter', v)} />
        <p className="size-note">
          Optional: a frame with small teeth that gets your paper to exactly the right size. Lay the paper on corrugated
          cardboard, press the frame on it with the teeth down and your text in the window, and tear the paper out along
          the holes. You need only one for each paper size.
        </p>
        {params.paper_cutter && (
          <p className="size-note">
            It prints next to the label, {cutter.width.toFixed(0)} × {cutter.height.toFixed(0)} × {cutter.thickness.toFixed(1)} mm.
          </p>
        )}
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
