import { createSettings } from '@stl-creator/stl-kit'
import { clampParams, DEFAULTS } from './scad/params'

/** Kept in the browser and in share links. */
export const settingsStore = createSettings({
  storageKey: 'key-tag-stl',
  hash: 'tag',
  defaults: DEFAULTS,
  clean: clampParams,
})
