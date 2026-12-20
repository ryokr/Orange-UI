import { writeFileSync } from 'node:fs'
import { basename, resolve, sep } from 'node:path'
import ts from 'typescript-parser'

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
   return { name, group, kind, props, signature: statement.getText() }
})
writeFileSync('demo/api.generated.json', JSON.stringify({ modules, entries }))
