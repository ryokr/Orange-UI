import { build } from 'vite'
import assert from 'node:assert/strict'

const { output } = await build({
   configFile: false,
   logLevel: 'error',
   plugins: [
      {
         name: 'consumer',
         resolveId(id) {
            if (id === 'orange-probe') return process.cwd() + '/orange-probe.js'
         },
         load(id) {
            if (id.endsWith('/orange-probe.js')) return "import { Button } from '@ryokr/orange-ui'; console.log(Button)"
         },
      },
   ],
   build: { write: false, rolldownOptions: { input: 'orange-probe' } },
})
const css = output
   .filter((x) => x.fileName.endsWith('.css'))
   .map((x) => x.source)
   .join('')
console.log('Button CSS', css.length, 'JS', output[0].code.length)
assert.ok(css.includes('.ui-btn'))
assert.ok(!css.includes('.ui-dialog'))
assert.ok(!css.includes('.ui-pill'))
assert.ok(!output[0].code.includes('sparkle-20'))
