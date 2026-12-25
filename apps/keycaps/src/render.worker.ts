/// <reference lib="webworker" />
import { modelFiles } from '@stl-creator/keycap-kit/files'
import { serveRenders } from '@stl-creator/stl-kit/worker'

serveRenders(modelFiles, 'keycaps')
