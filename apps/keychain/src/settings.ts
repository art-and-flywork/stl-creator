import { createSettings } from '@stl-creator/stl-kit'
import type { FontChoice } from '@stl-creator/stl-kit/fonts'
import { cleanParams, DEFAULTS } from './scad/params'

/** A round, friendly default that prints well at small sizes. */
const DEFAULT_FONT: FontChoice = { id: 'fredoka', family: 'Fredoka', weight: 600, italic: false }

/** Kept in the browser and in share links. */
export const settingsStore = createSettings({
  storageKey: 'keychain-stl',
  hash: 'tag',
  defaults: DEFAULTS,
  clean: cleanParams,
  font: { fallback: DEFAULT_FONT },
})
