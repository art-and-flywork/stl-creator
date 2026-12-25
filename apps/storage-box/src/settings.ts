import { createSettings } from '@stl-creator/stl-kit'
import type { FontChoice } from '@stl-creator/stl-kit/fonts'
import { clampParams, DEFAULTS } from './scad/params'

/** Joined-up handwriting with one even stroke, so it stays readable when cut into the lid. */
const DEFAULT_FONT: FontChoice = { id: 'playwrite-nl', family: 'Playwrite NL', weight: 400, italic: false }

/** Kept in the browser and in share links. */
export const settingsStore = createSettings({
  storageKey: 'storage-box-stl',
  hash: 'storage-box',
  defaults: DEFAULTS,
  clean: clampParams,
  font: { fallback: DEFAULT_FONT, used: (params) => params.label_text.trim() !== '' },
})
