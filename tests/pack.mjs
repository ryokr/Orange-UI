import assert from 'node:assert/strict'
import { execSync } from 'node:child_process'

const [archive] = JSON.parse(execSync('npm pack --dry-run --ignore-scripts --json', { encoding: 'utf8' }))
const files = archive.files.map((f) => f.path)
for (const path of [
   'LICENSE',
   'fluent-LICENSE.txt',
   'dist/index.js',
   'dist/index.d.ts',
   'dist/server.js',
   'dist/desktop/index.js',
   'dist/desktop/index.d.ts',
   'dist/styles.css',
])
   assert.ok(files.includes(path), path)
for (const path of files) assert.match(path, /^(dist\/.*\.(js|d\.ts|css)|README\.md|LICENSE|package\.json|fluent-LICENSE\.txt)$/)
assert.ok(archive.size < 150000, 'Review compressed package growth above 150 kB')
console.log(archive.filename, files.length, 'files,', archive.size, 'bytes')
