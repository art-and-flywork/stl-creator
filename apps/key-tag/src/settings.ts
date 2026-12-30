import { createSettings } from '@stl-creator/stl-kit'
import type { FontChoice } from '@stl-creator/stl-kit/fonts'
import { clampParams, DEFAULTS, textLines } from './scad/params'

/** Round and thick, so it prints well at small sizes. */
const DEFAULT_FONT: FontChoice = { id: 'fredoka', family: 'Fredoka', weight: 600, italic: false }

/** Kept in the browser and in share links. */
export const settingsStore = createSettings({
  storageKey: 'key-tag-stl',
  hash: 'key-tag',
  defaults: DEFAULTS,
  clean: clampParams,
  font: { fallback: DEFAULT_FONT, used: (params) => textLines(params).length > 0 },
})
