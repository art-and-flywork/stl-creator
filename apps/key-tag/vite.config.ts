import { creatorConfig } from '@stl-creator/stl-kit/vite'
import { defineConfig } from 'vite'

export default defineConfig(creatorConfig({ base: '/key-tag/', port: 5181 }))
