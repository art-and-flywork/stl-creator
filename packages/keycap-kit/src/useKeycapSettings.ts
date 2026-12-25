import { useSettings, type SettingsStore } from '@stl-creator/stl-kit'
import { DEFAULT_FONT, loadFontChoice, saveFontChoice, useFont } from '@stl-creator/stl-kit/fonts'
import { DEFAULTS, FONT_KEY, loadParams, replaceParams, saveParams, type Mode, type Params, type RowKey } from './params'
import { otherCreatorLink, readSharedSet } from './share'

/** Both keycap creators keep their settings in one place, see replaceParams. */
const storeFor = (mode: Mode): SettingsStore<Params> => ({
  defaults: { params: DEFAULTS, font: DEFAULT_FONT },
  clean: (params) => params,
  load: () => ({ params: loadParams(), font: loadFontChoice(FONT_KEY) }),
  save: ({ params, font }) => {
    saveParams(params)
    saveFontChoice(FONT_KEY, font)
  },
  readShared: (stored) => {
    const shared = readSharedSet()
    return shared && { params: replaceParams(mode, shared.params, stored.params), font: shared.font }
  },
  redirect: () => otherCreatorLink(mode),
})

const STORES: Record<Mode, SettingsStore<Params>> = { key: storeFor('key'), set: storeFor('set') }

/** Settings and legend font of a keycap creator: stored, or from a shared link. */
export function useKeycapSettings(mode: Mode) {
  const settings = useSettings(STORES[mode])
  const { font, fontStatus } = useFont(settings.fontChoice)
  const { setParams } = settings
  return {
    ...settings,
    setRowValue: (key: RowKey, row: number, value: number) =>
      setParams((p) => ({ ...p, [key]: p[key].map((v, i) => (i === row ? value : v)) })),
    /** Back to the defaults, except for the font and what only the other creator uses. */
    reset: () => setParams((p) => replaceParams(mode, DEFAULTS, p)),
    font,
    fontStatus,
    /** CSS font family for legends in the UI. */
    legendFont: font ? `"${font.cssFamily}", monospace` : undefined,
  }
}

export type KeycapSettings = ReturnType<typeof useKeycapSettings>
