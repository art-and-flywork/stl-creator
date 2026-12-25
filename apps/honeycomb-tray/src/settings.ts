import { createSettings } from '@stl-creator/stl-kit'
import type { FontChoice } from '@stl-creator/stl-kit/fonts'
import { clampParams, DEFAULTS } from './scad/params'

/** A bold, round default that reads well when cut into the back plate. */
const DEFAULT_FONT: FontChoice = { id: 'fredoka', family: 'Fredoka', weight: 600, italic: false }

/** Kept in the browser and in share links. */
export const settingsStore = createSettings({
  storageKey: 'honeycomb-tray-stl',
  hash: 'tray',
  defaults: DEFAULTS,
  clean: clampParams,
  font: { fallback: DEFAULT_FONT, used: (params) => params.label_text.trim() !== '' },
})
