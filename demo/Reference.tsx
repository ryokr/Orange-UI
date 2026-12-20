import { PageHeader } from './PageHeader'
import { useState } from 'preact/hooks'
import { Input } from '@ryokr/ui'
import api from './api.generated.json'
import { Copy } from './Landing'

export function Reference() {
   const [query, search] = useState('')
   const [selected, pick] = useState('Button')
   const all = Object.entries(api)
   const matches = all.filter(([key, m]) => [key, ...m.names].some((n) => n.toLowerCase().includes(query.trim().toLowerCase())))
   const shown = matches.find(([key]) => key === selected) ?? matches[0]
   return (
      <section className="reference">
         <PageHeader
            section="API"
            title="API reference"
            description="Find a component, hook or type. Optional props are marked with a question mark."
         />
         <Input label="Find an export" type="search" value={query} onInput={(e) => search(e.currentTarget.value)} />
         <div className="api-layout">
            <nav aria-label="Modules" className="api-list">
               {matches.map(([key]) => (
                  <button type="button" key={key} aria-pressed={key === shown?.[0]} onClick={() => pick(key)}>
                     {key}
                  </button>
               ))}
            </nav>
            {shown ? (
               <article>
                  <div className="row">
                     <h2>{shown[0]}</h2>
                     <Copy label="Copy declarations" text={shown[1].source} />
                  </div>
                  {/* biome-ignore lint/a11y/noNoninteractiveTabindex: Keyboard users scroll long lines here. */}
                  <pre key={shown[0]} tabIndex={0}>
                     <code>{shown[1].source}</code>
                  </pre>
               </article>
            ) : (
               <p role="status">No matching exports.</p>
            )}
         </div>
      </section>
   )
}
