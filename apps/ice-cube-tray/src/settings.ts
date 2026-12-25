import { createSettings } from '@stl-creator/stl-kit'
import { clampParams, DEFAULTS } from './scad/params'

/** Kept in the browser and in share links. */
export const settingsStore = createSettings({
  storageKey: 'ice-cube-tray-stl',
  hash: 'tray',
  defaults: DEFAULTS,
  clean: clampParams,
})
