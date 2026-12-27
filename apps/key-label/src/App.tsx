import {
  CREATORS,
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
import { Info } from './Info'
import { CAP_NOTE, CUTTER_NOTE, MatNote } from './MatNote'
import { MODEL_FILE } from './scad/files'
import { capSize, cutterSize, holeRange, labelSize, RANGES, thicknessRange, toDefines, visiblePaper } from './scad/params'
import { settingsStore } from './settings'
import './App.css'

const spawnWorker = () => new Worker(new URL('./render.worker.ts', import.meta.url), { type: 'module' })

/** Starts the frame key of models with the paper cutter, which get an extra note in the 3D view. */
const WITH_CUTTER = 'cutter'

/** Nearly from the front, so the cap on the left and the note on the right both fit. */
const CAMERA: [number, number, number] = [14, -72, 66]

/** The tag put together, with a paper card in it: the same picture as in the overview. */
const PICTURE = CREATORS.find((c) => c.id === 'key-label')?.image

export default function App() {
  const settings = useSettings(settingsStore)
  const { params, set } = settings

  const size = labelSize(params)
  const cutter = cutterSize(params)
  const cap = capSize(params)
  const visible = visiblePaper(params)
  const frameKey = [params.paper_cutter ? WITH_CUTTER : 'tag', ...[size.width, size.height].map((mm) => Math.round(mm / 10))].join('-')

  const defines = useMemo(() => toDefines(params), [params])
  const { stl, shownFrameKey, status, busy } = useLiveRender({
    spawnWorker,
    file: MODEL_FILE,
    defines,
    label: 'Shaping the tag',
    frameKey,
  })

  return (
    <CreatorPage
      creator="key-label"
      title="Key tag for paper"
      intro="A key tag with a paper name card that slides in, and a small cap that closes it. Change the text whenever you like. Download the STL and print it without supports."
      noun="tag"
      shareTitle="My key tag"
      shareUrl={() => settingsStore.shareUrl(settings.current)}
      settings={settings}
      onReset={settings.reset}
      Info={Info}
      stl={stl}
      fileName="key-tag.stl"
      busy={busy}
      stage={
        <>
          <Viewer stl={stl} frameKey={shownFrameKey} cameraPosition={CAMERA}>
            {({ geometry }) => {
              // seen from above, everything is centred; the cutter lies at the back, the cap front left
              const box = geometry.boundingBox
              return (
                <>
                  <PlasticMesh geometry={geometry} />
                  {/* everything is one colour: outlines show where the edges lie over the paper */}
                  <lineSegments>
                    <edgesGeometry args={[geometry, 20]} />
                    <lineBasicMaterial color="#8d8778" />
                  </lineSegments>
                  {box && (
                    <MatNote note={CAP_NOTE} x={cap.width - size.width / 2} y={box.min.y + cap.height / 2} />
                  )}
                  {box && shownFrameKey.startsWith(WITH_CUTTER) && (
                    <MatNote note={CUTTER_NOTE} x={box.max.x} y={box.max.y - cutter.height / 2} />
                  )}
                </>
              )
            }}
          </Viewer>
          <StatusLine status={status} hasModel={stl !== null} />
        </>
      }
    >
      {PICTURE && (
        <figure className="example">
          <img
            src={PICTURE}
            width={800}
            height={600}
            alt="A key tag on a key ring. The paper card in it says Bike shed in handwriting."
          />
          <figcaption>Put together: the paper slides in, the cap closes it.</figcaption>
        </figure>
      )}

      <Section title="Paper">
        <Slider
          label="Length"
          value={params.paper_width}
          range={RANGES.paper_width}
          hint="the paper card itself"
          onChange={(v) => set('paper_width', v)}
        />
        <Slider
          label="Width"
          value={params.paper_height}
          range={RANGES.paper_height}
          hint="the paper card itself"
          onChange={(v) => set('paper_height', v)}
        />
        <Slider
          label="Paper thickness"
          value={params.slot_thickness}
          range={RANGES.slot_thickness}
          hint="with a bit of room"
          onChange={(v) => set('slot_thickness', v)}
        />
        <p className="size-note">
          The edges hold the paper on all sides. {visible.width.toFixed(1)} × {visible.height.toFixed(1)} mm stays visible, so keep your text within that.
        </p>
      </Section>

      <Section title="Tag">
        <Slider
          label="Border width"
          value={params.frame}
          range={RANGES.frame}
          hint="around the paper and the hole"
          onChange={(v) => set('frame', v)}
        />
        <Slider
          label="Tag thickness"
          value={params.tag_thickness}
          range={thicknessRange(params.paper_height, params.slot_thickness)}
          hint="the whole tag"
          onChange={(v) => set('tag_thickness', v)}
        />
        <Slider
          label="Slide tolerance"
          value={params.slide_tolerance}
          range={RANGES.slide_tolerance}
          hint="0 is tightest, higher is looser"
          onChange={(v) => set('slide_tolerance', v)}
        />
        <Toggle label="Open back" checked={params.open_back} onChange={(v) => set('open_back', v)} />
        <Slider
          label="Key ring hole"
          value={params.hole_size}
          range={holeRange(params.paper_height)}
          hint="across"
          onChange={(v) => set('hole_size', v)}
        />
        <p className="size-note">
          Two parts: the tag and a small cap that slides in. Together they are {size.width.toFixed(0)} × {size.height.toFixed(0)} × {size.thickness.toFixed(1)} mm.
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
            It prints next to the tag, {cutter.width.toFixed(0)} × {cutter.height.toFixed(0)} × {cutter.thickness.toFixed(1)} mm.
          </p>
        )}
      </Section>
    </CreatorPage>
  )
}
