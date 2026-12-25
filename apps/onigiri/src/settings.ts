import { createSettings } from '@stl-creator/stl-kit'
import { clampParams, DEFAULTS } from './scad/params'

/** Kept in the browser and in share links. */
export const settingsStore = createSettings({
  storageKey: 'onigiri-stl',
  hash: 'onigiri',
  defaults: DEFAULTS,
  clean: clampParams,
})
