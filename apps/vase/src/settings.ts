import { createSettings } from '@stl-creator/stl-kit'
import { cleanParams, DEFAULTS } from './scad/params'

/** Kept in the browser and in share links. */
export const settingsStore = createSettings({
  storageKey: 'vase-stl',
  hash: 'vase',
  defaults: DEFAULTS,
  clean: cleanParams,
})
