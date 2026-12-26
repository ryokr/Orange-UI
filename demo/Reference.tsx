import * as examples from './examples'
import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks'
import { Button, SearchField, Tooltip, richTooltipAttrs } from '@ryokr/orange-ui'
import { version } from '@ryokr/orange-ui/package.json'
import api from './api.generated.json'
import { Copy } from './Copy'
import './reference.css'

const pills = ['PillSlider', 'SegmentedPillChooser', 'SliderSettingCard', 'TimelinePill', 'Progress']
const groups = ['Components', 'Pill variants', 'Hooks', 'Utilities', 'Constants', 'Types', 'Icons']
const entries = api.entries
   .map((entry) => (pills.includes(entry.name) ? { ...entry, kind: 'Pill variants' } : entry))
   .sort((a, b) => groups.indexOf(a.kind) - groups.indexOf(b.kind) || a.name.localeCompare(b.name))
type Entry = (typeof entries)[number]
const types = new Set(entries.filter((e) => e.kind === 'Types').map((e) => e.name))
function Syntax({ text, links }: { text: string; links?: boolean }) {
   return (
      <code>
         {text.split(/('[^'\n]*'|"[^"\n]*"|[a-zA-Z_$][\w$]*|\b\d+\b|=>|[<>?=|:])/g).map((part, i) => {
            if (!part || i % 2 === 0) return part
            if (links && types.has(part))
               return (
                  <a className="typ" key={i} href={'#api/' + part}>
                     {part}
                  </a>
               )
            const token = /^['"]/.test(part)
               ? 'str'
               : /^(import|export|declare|type|const|from|function|interface|extends|readonly|keyof|typeof|in|as)$/.test(part)
                 ? 'kw'
                 : /^[A-Z]|^(string|number|boolean|void|undefined|null|true|false|unknown)$/.test(part)
                   ? 'typ'
                   : /^\w/.test(part)
                     ? 'id'
                     : 'op'
            return (
               <span className={token} key={i}>
                  {part}
               </span>
            )
         })}
      </code>
   )
}
function Code({ label, text }: { label: string; text: string }) {
   return (
      <div className={label.startsWith('Import') ? 'api-code api-import' : 'api-code'}>
         <div>
            <span>{label}</span>
            <Copy text={text} label={'Copy ' + label} />
         </div>
         {/* biome-ignore lint/a11y/noNoninteractiveTabindex: Keyboard access to scrollable code. */}
         <pre tabIndex={0}>
            <Syntax text={text} />
         </pre>
      </div>
   )
}
function Article({ entry }: { entry: Entry }) {
   const { name, kind, group, props, signature } = entry
   const [expanded, expand] = useState(false)
   const [showCode, setCode] = useState(false)
   const Demo = examples[(name + 'Demo') as keyof typeof examples]
   const demo = 'demo' in entry ? entry.demo : undefined
   const related =
      kind === 'Pill variants'
         ? entries.filter((e) => e.kind === kind && e.name !== name)
         : entries.filter((e) => e.name !== name && (e.group === group || e.name === name + 'Props')).slice(0, 4)
   const usage = 'import ' + (kind === 'Types' ? 'type ' : '') + '{ ' + name + " } from '@ryokr/orange-ui'"
   const module = api.modules[group as keyof typeof api.modules]
   return (
      <article className="api-doc">
         <div className="api-path">
            {kind}{' '}
            {group !== name && (
               <>
                  <span>/</span> {group}
               </>
            )}
         </div>
         <div className="api-heading">
            <h2>{name}</h2>
            <Copy label="Copy permalink" text={location.href.split('#')[0] + '#api/' + name} />
         </div>
         {Demo && demo && (
            <>
               <p className="api-summary">{demo.description}</p>
               <fieldset className="api-modes" aria-label="Example view">
                  <Button variant={!showCode ? 'primary' : 'default'} ariaPressed={!showCode} onClick={() => setCode(false)}>
                     Preview
                  </Button>
                  <Button variant={showCode ? 'primary' : 'default'} ariaPressed={showCode} onClick={() => setCode(true)}>
                     Code
                  </Button>
                  {!showCode && <Copy label="Copy example" text={demo.code} />}
               </fieldset>
               {showCode ? (
                  <Code label="Example · TSX" text={demo.code} />
               ) : (
                  <div className="api-preview">
                     <span className="dot-grid" aria-hidden="true" />
                     <div className="api-example">
                        <Demo />
                     </div>
                  </div>
               )}
            </>
         )}
         {!showCode && <Code label="Import · TypeScript" text={usage} />}
         {props.length > 0 && (
            <section className="api-props">
               <h3>
                  Props <small>{props.length}</small>
               </h3>
               <table>
                  <thead>
                     <tr>
                        <th>Property</th>
                        <th>Type</th>
                        <th>Required</th>
                     </tr>
                  </thead>
                  <tbody>
                     {props.map((prop) => (
                        <tr key={prop.name}>
                           <th scope="row">
                              <code>{prop.name}</code>
                           </th>
                           <td>
                              <Syntax links text={prop.type} />
                           </td>
                           <td>{prop.optional ? 'No' : <strong>Yes</strong>}</td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </section>
         )}
         <section>
            <h3>Declaration</h3>
            <Code label={name + ' · TypeScript'} text={signature} />
         </section>
         {signature !== module && (
            <details onToggle={(e) => expand(e.currentTarget.open)}>
               <summary>Full module · {group}.d.ts</summary>
               {expanded && <Code label="declarations" text={module} />}
            </details>
         )}
         {related.length > 0 && (
            <nav className="api-related" aria-label="Related exports">
               <b>Related</b>
               {related.map((e) => (
                  <a key={e.name} href={'#api/' + e.name}>
                     {e.name}
                  </a>
               ))}
            </nav>
         )}
      </article>
   )
}
export function Reference({ selected }: { selected: string }) {
   const [query, search] = useState('')
   const [picked, pick] = useState(selected)
   useLayoutEffect(() => pick(selected), [selected])
   const field = useRef<HTMLDivElement>(null)
   const term = query.trim().toLowerCase()
   const matches = entries.filter((e) =>
      [e.name, e.group, e.kind, 'demo' in e ? (e.demo?.description ?? '') : ''].some((s) => s.toLowerCase().includes(term)),
   )
   const shown =
      entries.find((e) => e.name === picked) ??
      matches.find((e) => e.name.toLowerCase() === term) ??
      matches.find((e) => e.name === selected) ??
      matches[0]
   useEffect(() => {
      const shortcut = (e: KeyboardEvent) => {
         if (
            e.key === '/' &&
            !(e.target instanceof Element && e.target.closest('input,select,textarea,[contenteditable]')) &&
            !e.metaKey &&
            !e.ctrlKey &&
            !e.altKey
         ) {
            e.preventDefault()
            const input = field.current?.querySelector('input')
            input?.focus()
            input?.select()
         }
      }
      window.addEventListener('keydown', shortcut)
      return () => window.removeEventListener('keydown', shortcut)
   }, [])
   useEffect(() => {
      const list = document.querySelector<HTMLElement>('.api-list')
      const active = list?.querySelector<HTMLElement>('[aria-current]')
      if (
         list &&
         active &&
         (active.offsetTop < list.scrollTop || active.offsetTop + active.offsetHeight > list.scrollTop + list.clientHeight)
      )
         list.scrollTop = active.offsetTop - list.clientHeight / 3
   }, [shown?.name, term])
   return (
      <section className="reference">
         {shown?.name !== 'Tooltip' && <Tooltip />}
         <aside>
            <div className="api-heading">
               <h1>API reference</h1>
               <small>v{version}</small>
            </div>
            <div ref={field} className="api-search">
               <SearchField
                  label="Find an export"
                  controls="api-results"
                  value={query}
                  resultCount={term ? matches.length : undefined}
                  onChange={(value) => {
                     search(value)
                     pick(value.trim() ? '' : selected)
                  }}
               />
               {!query && <kbd>/</kbd>}
            </div>
            {shown && (
               <select
                  className="api-picker"
                  aria-label="Browse exports"
                  value={shown.name}
                  onChange={(e) => {
                     location.hash = 'api/' + e.currentTarget.value
                     if (selected === e.currentTarget.value) pick(selected)
                  }}
               >
                  {!matches.includes(shown) && <option value={shown.name}>{shown.name}</option>}
                  {groups.map((kind) => {
                     const items = matches.filter((e) => e.kind === kind)
                     return (
                        items.length > 0 && (
                           <optgroup label={kind} key={kind}>
                              {items.map((e) => (
                                 <option key={e.name} value={e.name}>
                                    {e.name}
                                 </option>
                              ))}
                           </optgroup>
                        )
                     )
                  })}
               </select>
            )}
            <nav id="api-results" className="api-list" aria-label="Public exports">
               {groups.map((kind) => {
                  const items = matches.filter((e) => e.kind === kind)
                  return (
                     items.length > 0 && (
                        <div key={kind}>
                           <h2>
                              {kind} <span>{items.length}</span>
                           </h2>
                           {items.map((e) => (
                              <a
                                 key={e.name}
                                 href={'#api/' + e.name}
                                 aria-current={shown === e ? 'page' : undefined}
                                 {...richTooltipAttrs({
                                    title: e.name,
                                    description: 'demo' in e ? e.demo?.description : e.group,
                                    badge: e.kind,
                                 })}
                                 onClick={() => {
                                    if (selected === e.name) pick(selected)
                                 }}
                              >
                                 {e.name}
                              </a>
                           ))}
                        </div>
                     )
                  )
               })}
            </nav>
         </aside>
         {shown ? (
            <Article key={shown.name} entry={shown} />
         ) : (
            <p role="status">
               No matching exports.{' '}
               <Button
                  onClick={() => {
                     search('')
                     pick('Button')
                     location.hash = 'api'
                  }}
               >
                  Reset reference
               </Button>
            </p>
         )}
      </section>
   )
}
