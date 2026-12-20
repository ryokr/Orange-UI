import { defineConfig } from 'vite'
import preact from '@preact/preset-vite'
export default defineConfig({ base: './', build: { assetsInlineLimit: 50000 }, plugins: [preact()] })
