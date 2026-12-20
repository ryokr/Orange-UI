import { defineConfig } from 'vite'

export default defineConfig({
   oxc: { jsx: { runtime: 'automatic', importSource: 'preact' } },
   build: {
      lib: { entry: 'src/index.ts', formats: ['es'], fileName: () => 'server.js' },
      rolldownOptions: { external: [/^preact(\/|$)/] },
   },
})
