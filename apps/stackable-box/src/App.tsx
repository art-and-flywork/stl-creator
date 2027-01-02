import {
  Choice,
  CreatorPage,
  Section,
  Slider,
  StatusLine,
  Toggle,
  useLiveRender,
  useSettings,
  Viewer,
} from '@stl-creator/stl-kit'
import { useMemo, useState } from 'react'
import { Info } from './Info'
import { MODEL_FILE } from './scad/files'
import {
  BOTTOM_OPTIONS,
  fileName,
  insideSize,
  PART_OPTIONS,
  RANGES,
  stackStep,
  toDefines,
  toStackDefines,
  type Bottom,
} from './scad/params'
import { settingsStore } from './settings'
import './App.css'

const spawnWorker = () => new Worker(new URL('./render.worker.ts', import.meta.url), { type: 'module' })

// the front of the box, with the label, is on the right
const CAMERA: [number, number, number] = [380, -260, 380]

type View = 'stack' | 'parts'
const VIEW_OPTIONS: { value: View; label: string }[] = [
  { value: 'parts', label: 'As it prints' },
  { value: 'stack', label: 'Stacked' },
]

export default function App() {
  const settings = useSettings(settingsStore)
  const { params, set } = settings
  const [view, setView] = useState<View>('parts')

  const defines = useMemo(() => toDefines(params), [params])
  const stackDefines = useMemo(() => toStackDefines(defines), [defines])
  // Only the view on screen renders live. The stack is just to look at, so
  // from there the parts are made when you download them.
  const stacked = view === 'stack'
  const frameKey = `${stacked ? 'stack' : params.part}-${Math.round(params.width / 40)}-${Math.round(params.length / 40)}-${Math.round(params.height / 40)}`
  const { stl, shownFrameKey, status, busy, renderOnce } = useLiveRender({
    spawnWorker,
    file: MODEL_FILE,
    label: 'Building the box',
    defines: stacked ? stackDefines : defines,
    frameKey,
  })

  const inside = insideSize(params)

  return (
    <CreatorPage
      creator="stackable-box"
      title="Stackable box"
      intro="A strong, light box that stacks, in your own size, with an optional lid. Set it up, then download the STL."
      noun="box"
      shareTitle="My stackable box"
      shareUrl={() => settingsStore.shareUrl(settings.current)}
      settings={settings}
      onReset={settings.reset}
      Info={Info}
      stl={stl}
      makeStl={stacked ? () => renderOnce(defines) : undefined}
      fileName={fileName(params.part)}
      busy={busy}
      stage={
        <>
          <Viewer stl={stl} frameKey={shownFrameKey} cameraPosition={CAMERA} />
          <StatusLine status={status} hasModel={stl !== null} />
        </>
      }
    >
      <Section title="View and download">
        <Choice label="View" value={view} options={VIEW_OPTIONS} onChange={setView} />
        <Choice label="Download" value={params.part} options={PART_OPTIONS} onChange={(v) => set('part', v)} />
      </Section>

      <Section title="Size">
        <Slider
          label="Width"
          value={params.width}
          range={RANGES.width}
          hint="outside, along the front"
          onChange={(v) => set('width', v)}
        />
        <Slider
          label="Length"
          value={params.length}
          range={RANGES.length}
          hint="outside, front to back"
          onChange={(v) => set('length', v)}
        />
        <Slider
          label="Height"
          value={params.height}
          range={RANGES.height}
          hint="outside, one box"
          onChange={(v) => set('height', v)}
        />
        <p className="size-note">
          Room inside: {inside.width} × {inside.length} × {inside.height} mm (width × length × height), with a box or lid
          on top. Each next box adds {stackStep(params)} mm to the stack.
        </p>
        <Slider
          label="Round corners"
          value={params.corner_radius}
          range={RANGES.corner_radius}
          hint="how round the corners are, seen from above"
          onChange={(v) => set('corner_radius', v)}
        />
      </Section>

      <Section title="Walls">
        <Toggle label="Holes in the walls" checked={params.holes} onChange={(v) => set('holes', v)} />
        {params.holes && (
          <Slider
            label="Hole size"
            value={params.hole_size}
            range={RANGES.hole_size}
            hint="small holes keep small things in, big ones print faster"
            onChange={(v) => set('hole_size', v)}
          />
        )}
        <Slider
          label="Wall thickness"
          value={params.wall}
          range={RANGES.wall}
          hint="1.6 mm is strong enough for food cans"
          onChange={(v) => set('wall', v)}
        />
        <Slider
          label="Bottom thickness"
          value={params.floor_t}
          range={RANGES.floor_t}
          hint="thicker sags less"
          onChange={(v) => set('floor_t', v)}
        />
        <div className="field">
          <label htmlFor="bottom">Bottom</label>
          <select
            id="bottom"
            aria-describedby="bottom-note"
            value={params.bottom}
            onChange={(e) => set('bottom', e.target.value as Bottom)}
          >
            {BOTTOM_OPTIONS.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <p id="bottom-note" className="size-note">
          {BOTTOM_OPTIONS.find(({ value }) => value === params.bottom)?.hint} The lid gets the same bottom.
        </p>
        <Slider
          label="Room between stacked boxes"
          value={params.stack_play}
          range={RANGES.stack_play}
          hint="on every side; less is tighter"
          onChange={(v) => set('stack_play', v)}
        />
      </Section>

      <Section title="Front">
        <Toggle label="Grip for your hand" checked={params.front_grip} onChange={(v) => set('front_grip', v)} />
        {params.front_grip && (
          <p className="size-note">
            A wide notch in the top and a recess in the bottom edge, to lift a box when others stand close beside it.
            The recess takes up to 14 mm of the floor at the front. Needs a box at least 40 mm high and 68 mm wide, or
            wider with very round corners.
          </p>
        )}
        <Toggle label="Field for a label" checked={params.label} onChange={(v) => set('label', v)} />
        {params.label && (
          <>
            <Slider
              label="Label width"
              value={params.label_width}
              range={RANGES.label_width}
              hint="less on a narrow box"
              onChange={(v) => set('label_width', v)}
            />
            <Slider
              label="Label height"
              value={params.label_height}
              range={RANGES.label_height}
              hint="less on a low box"
              onChange={(v) => set('label_height', v)}
            />
          </>
        )}
      </Section>
    </CreatorPage>
  )
}
