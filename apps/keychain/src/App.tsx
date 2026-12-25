import {
  Choice,
  CreatorPage,
  Section,
  Slider,
  StatusLine,
  TextField,
  Toggle,
  useLiveRender,
  useSettings,
  Viewer,
} from '@stl-creator/stl-kit'
import { FontPicker, useFont } from '@stl-creator/stl-kit/fonts'
import { useMemo } from 'react'
import { Info } from './Info'
import { MODEL_FILE } from './scad/files'
import { fileName, MAX_NAME_LENGTH, nothingToMake, RANGES, toDefines, type HoleSide } from './scad/params'
import { settingsStore } from './settings'
import './App.css'

const spawnWorker = () => new Worker(new URL('./render.worker.ts', import.meta.url), { type: 'module' })

const NO_FONT = 'The font could not be loaded, so the name is left out. Check your connection or pick another font.'

export default function App() {
  const settings = useSettings(settingsStore)
  const { params, set, fontChoice, setFontChoice } = settings
  const { font, fontStatus } = useFont(fontChoice)

  const defines = useMemo(() => toDefines(params, font?.scadName), [params, font])
  // OpenSCAD fails on an empty model; say what to do instead of rendering
  const nothing = fontStatus === 'loading' ? null : nothingToMake(params, fontStatus === 'ready')
  const warnings = useMemo(() => (fontStatus === 'error' ? [NO_FONT] : []), [fontStatus])
  const { stl, status, busy } = useLiveRender({
    spawnWorker,
    file: MODEL_FILE,
    defines,
    font: font?.bytes,
    ready: fontStatus !== 'loading' && nothing === null,
    label: 'Making your keychain',
    warnings,
  })

  return (
    <CreatorPage
      creator="keychain"
      title="Name keychain"
      intro="Turn a name into a 3D-printable keychain tag. Pick a Google font, size and hole, then download the STL."
      noun="keychain"
      shareTitle="My keychain"
      shareUrl={() => settingsStore.shareUrl(settings.current)}
      settings={settings}
      onReset={settings.reset}
      Info={Info}
      stl={nothing ? null : stl}
      fileName={fileName(params.name)}
      busy={busy}
      stage={
        <>
          <Viewer stl={nothing ? null : stl} frameKey={`${Math.round(params.text_size / 5)}-${Math.round(params.name.length / 5)}-${params.hole_side}`} />
          {nothing ? (
            <div className="status" role="status">
              {nothing}
            </div>
          ) : (
            <StatusLine status={status} hasModel={stl !== null} />
          )}
        </>
      }
    >
      <Section title="Name">
        <TextField
          label="Name"
          className="name-input"
          value={params.name}
          placeholder="Your name"
          maxLength={MAX_NAME_LENGTH}
          fontFamily={font ? `"${font.cssFamily}", sans-serif` : undefined}
          onChange={(v) => set('name', v)}
        />
        <Slider label="Letter size" value={params.text_size} range={RANGES.text_size} hint="height of a capital" onChange={(v) => set('text_size', v)} />
      </Section>

      <Section title="Font">
        <FontPicker value={fontChoice} status={fontStatus} onChange={setFontChoice} />
      </Section>

      <Section title="Tag">
        <Slider label="Tag thickness" value={params.plate_thickness} range={RANGES.plate_thickness} onChange={(v) => set('plate_thickness', v)} />
        <Slider label="Raised letters" value={params.text_height} range={RANGES.text_height} hint="0 is flat" onChange={(v) => set('text_height', v)} />
        <Slider label="Border" value={params.border} range={RANGES.border} hint="around the letters" onChange={(v) => set('border', v)} />
      </Section>

      <Section title="Key ring">
        <Toggle label="Hole for a key ring" checked={params.hole} onChange={(v) => set('hole', v)} />
        {params.hole && (
          <Choice<HoleSide>
            label="Where"
            value={params.hole_side}
            options={[
              { value: 'left', label: 'Left' },
              { value: 'top', label: 'Top' },
              { value: 'right', label: 'Right' },
            ]}
            onChange={(v) => set('hole_side', v)}
          />
        )}
      </Section>
    </CreatorPage>
  )
}
