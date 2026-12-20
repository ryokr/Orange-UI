import { defineConfig } from 'vite'

export default defineConfig({
   oxc: { jsx: { runtime: 'automatic', importSource: 'preact' } },
   base: './',
   build: { assetsInlineLimit: 50000 },
})
