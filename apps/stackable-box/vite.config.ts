import { creatorConfig } from '@stl-creator/stl-kit/vite'
import { defineConfig } from 'vite'

export default defineConfig(creatorConfig({ base: '/stackable-box/', port: 5184 }))
