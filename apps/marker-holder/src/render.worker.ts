/// <reference lib="webworker" />
import { serveRenders } from '@stl-creator/stl-kit/worker'
import { MODEL_ROOT, modelFiles } from './scad/files'

serveRenders(modelFiles, MODEL_ROOT)
