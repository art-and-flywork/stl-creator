import { creatorConfig } from '@stl-creator/stl-kit/vite'
import { defineConfig } from 'vite'

export default defineConfig(creatorConfig({ base: '/keycaps/', port: 5171 }))
