// the /scad entry, not the main one: this file also runs in the render worker
import { modelFilesFrom, parseScadDefaults } from '@stl-creator/stl-kit/scad'

// The holder includes the wall clip of the honeycomb tray, so both model
// folders go into the render worker, under /models/.
const raw = import.meta.glob(['../../../../models/marker-holder/**/*.scad', '../../../../models/honeycomb-tray/clip.scad'], {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

export const MODEL_ROOT = 'models'

export const modelFiles = modelFilesFrom(raw, MODEL_ROOT)

export const MODEL_FILE = 'marker-holder/marker-holder.scad'

export const scadDefaults = () => parseScadDefaults(modelFiles[MODEL_FILE] ?? '')
