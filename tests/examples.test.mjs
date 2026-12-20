import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import ts from 'typescript-parser'

test('each copyable preview compiles as a standalone TSX module', () => {
   const { entries } = JSON.parse(readFileSync('demo/api.generated.json', 'utf8'))
   const files = new Map(entries.filter((e) => e.demo).map((e) => [resolve('demo', e.name + 'Demo.tsx'), e.demo.code]))
   assert.ok(files.size)
   const options = {
      strict: true,
      skipLibCheck: true,
      noEmit: true,
      types: [],
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      jsx: ts.JsxEmit.ReactJSX,
      jsxImportSource: 'preact',
      target: ts.ScriptTarget.ES2022,
   }
   const host = ts.createCompilerHost(options)
   const read = host.readFile
   host.readFile = (file) => files.get(resolve(file)) ?? read(file)
   const program = ts.createProgram([...files.keys()], options, host)
   for (const [file, code] of files) assert.equal(program.getSourceFile(file)?.text, code)
   const errors = ts.getPreEmitDiagnostics(program)
   assert.equal(errors.length, 0, ts.formatDiagnostics(errors, host))
})
