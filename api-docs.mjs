import { readFileSync, writeFileSync } from 'node:fs'
import { resolve, basename } from 'node:path'
const modules = {}
function walk(file) {
   const source = readFileSync(file, 'utf8')
   const entries = [...source.matchAll(/export \* from ['"](.+?)\.js['"]/g)]
   if (entries.length) {
      for (const [, path] of entries) walk(resolve(file, '..', path + '.d.ts'))
      return
   }
   const names = [...source.matchAll(/export (?:declare )?(?:function|const|type|interface) (\w+)/g)].map((m) => m[1])
   if (!names.length) throw Error('No public declarations in ' + file)
   modules[basename(file, '.d.ts')] = { names, source: source.trim() }
}
walk('dist/index.d.ts')
writeFileSync('demo/api.generated.json', JSON.stringify(modules))
