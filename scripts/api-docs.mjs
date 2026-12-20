import { readFileSync, writeFileSync } from 'node:fs'
import { basename, resolve, sep } from 'node:path'
import ts from 'typescript-parser'

// Extract the exact TSX that runs in the preview with only its own imports.
const path = 'demo/examples.tsx'
const source = ts.createSourceFile(path, readFileSync(path, 'utf8'), ts.ScriptTarget.Latest, true)
const imports = source.statements.filter(ts.isImportDeclaration)
const demos = new Map()
for (const fn of source.statements.filter(ts.isFunctionDeclaration)) {
   const used = new Set()
   function visit(node) {
      if (ts.isIdentifier(node)) used.add(node.text)
      ts.forEachChild(node, visit)
   }
   visit(fn)
   const lines = imports.flatMap((statement) => {
      const names = statement.importClause.namedBindings.elements.filter((e) => used.has(e.name.text)).map((e) => e.getText())
      return names.length ? ['import { ' + names.join(', ') + ' } from ' + statement.moduleSpecifier.getText()] : []
   })
   demos.set(fn.name.text.replace(/Demo$/, ''), {
      description: ts.getJSDocCommentsAndTags(fn)[0]?.comment,
      code: [...lines, '', fn.getText()].join('\n'),
   })
}

// Use the public barrel as the authority, including aliases and re-exports.
const program = ts.createProgram(['dist/index.d.ts'], {
   module: ts.ModuleKind.NodeNext,
   strict: true,
   types: [],
   skipLibCheck: true,
})
const checker = program.getTypeChecker()
const barrel = checker.getSymbolAtLocation(program.getSourceFile('dist/index.d.ts'))
const modules = {}
const entries = checker.getExportsOfModule(barrel).map((entry) => {
   const name = entry.name
   const symbol = entry.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(entry) : entry
   const node = symbol.declarations[0]
   const file = node.getSourceFile()
   const group = basename(file.fileName, '.d.ts')
   modules[group] = file.text.trim()
   const typeOnly = !(symbol.flags & ts.SymbolFlags.Value)
   const fn = checker.getTypeOfSymbolAtLocation(symbol, node).getCallSignatures()[0]
   const kind = typeOnly
      ? 'Types'
      : !fn
        ? 'Constants'
        : name.startsWith('use')
          ? 'Hooks'
          : group === 'Icons'
            ? 'Icons'
            : /^[A-Z]/.test(name)
              ? 'Components'
              : 'Utilities'
   const arg = fn?.getParameters()[0]
   const props =
      arg && ['Components', 'Icons'].includes(kind)
         ? checker
              .getTypeOfSymbolAtLocation(arg, node)
              .getProperties()
              .flatMap((prop) => {
                 const declaration = prop.declarations?.[0]
                 // Document library fields, excluding inherited DOM attributes.
                 if (!declaration?.type || !resolve(declaration.getSourceFile().fileName).startsWith(resolve('dist') + sep)) return []
                 return [
                    {
                       name: prop.name,
                       optional: Boolean(prop.flags & ts.SymbolFlags.Optional),
                       type: declaration.type.getText().replace(/\s+/g, ' '),
                    },
                 ]
              })
         : []
   const statement = ts.isVariableDeclaration(node) ? node.parent.parent : node
   const demo = demos.get(name)
   if (kind === 'Components' && !demo?.description) throw Error('Missing documented preview for ' + name)
   return { name, group, kind, props, signature: statement.getText(), demo }
})
writeFileSync('demo/api.generated.json', JSON.stringify({ modules, entries }))
