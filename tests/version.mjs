import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const pkg = JSON.parse(readFileSync('package.json'))
const pattern = /^4\.0\.(0|[1-9]\d*)$/
assert.match(pkg.version, pattern)
if (process.argv[2] === 'bump') {
   const next = Number(pkg.version.split('.')[2]) + 1
   assert.ok(Number.isSafeInteger(next))
   pkg.version = '4.0.' + next
   writeFileSync('package.json', JSON.stringify(pkg, null, 2) + '\n')
   console.log('v' + pkg.version)
} else if (process.argv[2] === 'release') {
   const versions = JSON.parse(readFileSync(0, 'utf8'))
   assert.ok(Array.isArray(versions))
   const patches = versions.filter((v) => pattern.test(v)).map((v) => Number(v.split('.')[2]))
   assert.equal(pkg.version, '4.0.' + (Math.max(-1, ...patches) + 1), 'Publish exactly the next 4.0.x version')
}
