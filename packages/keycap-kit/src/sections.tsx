import { Choice, Section, Slider, Toggle } from '@stl-creator/stl-kit'
import { FontPicker } from '@stl-creator/stl-kit/fonts'
import { DEFAULTS, RANGES, ROW_KEYS } from './params'
import { ProfileStrip } from './ProfileStrip'
import type { KeycapSettings } from './useKeycapSettings'

export const ROWS = [0, 1, 2, 3, 4].map((r) => ({ value: r, label: r === 4 ? 'Thumb' : `Row ${r}` }))

interface Props {
  settings: KeycapSettings
  /** The row that the profile sliders change. */
  row: number
  onRow: (row: number) => void
  /** Show buttons to pick that row (off when the creator has its own row choice). */
  pickRow?: boolean
}

/** The panel sections both keycap creators have: font, profile, edge, bumps and printing. */
export function KeycapSections({ settings, row, onRow, pickRow = false }: Props) {
  const { params, setParams, set, setRowValue } = settings
  const homeKeys = params.home_keys.join(', ')
  return (
    <>
      <Section title="Legend font">
        <FontPicker value={settings.fontChoice} status={settings.fontStatus} onChange={settings.setFontChoice} />
      </Section>

      <Section title="Row profile">
        {pickRow && <Choice label="Edit row" value={row} options={ROWS} onChange={onRow} />}
        <ProfileStrip profile={params} active={row} onPick={onRow} />
        <Slider label="Height" value={params.heights[row]} range={RANGES.heights} onChange={(v) => setRowValue('heights', row, v)} />
        <Slider label="Top tilt" value={params.tilts[row]} range={RANGES.tilts} onChange={(v) => setRowValue('tilts', row, v)} />
        <Slider label="Top skew" value={params.skews[row]} range={RANGES.skews} onChange={(v) => setRowValue('skews', row, v)} />
        <Slider label="Legend size" value={params.fontSizes[row]} range={RANGES.fontSizes} onChange={(v) => setRowValue('fontSizes', row, v)} />
        <button
          type="button"
          className="link"
          onClick={() =>
            setParams((p) => ({
              ...p,
              ...Object.fromEntries(ROW_KEYS.map((key) => [key, p[key].map((v, i) => (i === row ? DEFAULTS[key][i] : v))])),
            }))
          }
        >
          Reset {row === 4 ? 'thumb row' : `row ${row}`}
        </button>
      </Section>

      <Section title="Top edge" open={false}>
        <Slider label="Bevel width" value={params.top_bevel} range={RANGES.top_bevel} hint="0 is a sharp edge" onChange={(v) => set('top_bevel', v)} />
        <Slider label="Bevel steps" value={params.top_bevel_steps} range={RANGES.top_bevel_steps} hint="1 is a chamfer, 4+ is round" onChange={(v) => set('top_bevel_steps', v)} />
      </Section>

      <Section title="Homing bumps" open={false}>
        <div className="field">
          <label htmlFor="home-keys">Keys with a bump</label>
          <input
            id="home-keys"
            type="text"
            defaultValue={homeKeys}
            key={homeKeys}
            onBlur={(e) =>
              set(
                'home_keys',
                e.target.value.split(',').map((k) => k.trim()).filter(Boolean),
              )
            }
          />
        </div>
        <Slider label="Bump height" value={params.bump_depth} range={RANGES.bump_depth} onChange={(v) => set('bump_depth', v)} />
        <Slider label="Distance from front edge" value={params.bump_edge} range={RANGES.bump_edge} onChange={(v) => set('bump_edge', v)} />
      </Section>

      <Section title="Printing" open={false}>
        <Slider label="Stem slop" value={params.stem_slop} range={RANGES.stem_slop} hint="extra room in the stem hole" onChange={(v) => set('stem_slop', v)} />
        <Toggle label="Stem tines (snip off after printing)" checked={params.stem_tines} onChange={(v) => set('stem_tines', v)} />
        {params.stem_tines && (
          <>
            <Slider label="Tine width" value={params.stem_tine_width} range={RANGES.stem_tine_width} onChange={(v) => set('stem_tine_width', v)} />
            <Slider label="Tine height" value={params.stem_tine_height} range={RANGES.stem_tine_height} hint="your first layer height" onChange={(v) => set('stem_tine_height', v)} />
          </>
        )}
      </Section>

      <button type="button" className="link reset-all" onClick={settings.resetAll}>
        Reset all settings
      </button>
    </>
  )
}
