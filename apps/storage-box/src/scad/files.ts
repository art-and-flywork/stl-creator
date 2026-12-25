// the /scad entry, not the main one: this file also runs in the render worker
import { modelFilesFrom, parseScadDefaults } from '@stl-creator/stl-kit/scad'

const raw = import.meta.glob('../../../../models/storage-box/**/*.scad', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

export const modelFiles = modelFilesFrom(raw, 'storage-box')

export const MODEL_FILE = 'storage-box.scad'

export const scadDefaults = () => parseScadDefaults(modelFiles[MODEL_FILE] ?? '')
