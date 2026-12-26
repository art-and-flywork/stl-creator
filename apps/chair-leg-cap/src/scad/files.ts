// the /scad entry, not the main one: this file also runs in the render worker
import { modelFilesFrom, parseScadDefaults } from '@stl-creator/stl-kit/scad'

const raw = import.meta.glob('../../../../models/chair-leg-cap/**/*.scad', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

export const modelFiles = modelFilesFrom(raw, 'chair-leg-cap')

export const MODEL_FILE = 'chair-leg-cap.scad'

export const scadDefaults = () => parseScadDefaults(modelFiles[MODEL_FILE] ?? '')
