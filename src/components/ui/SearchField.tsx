import type { JSX } from 'preact'
import { useRef } from 'preact/hooks'
import { IconClose, IconSearch } from './Icons.js'

export interface SearchFieldProps {
   label: string
   value: string
   onChange: (value: string) => void
   controls?: string
   resultCount?: number
}

export function SearchField({ label, value, onChange, resultCount, controls }: SearchFieldProps): JSX.Element {
   const input = useRef<HTMLInputElement>(null)
   function clear(): void {
      onChange('')
      input.current?.focus()
   }
   return (
      <div className="ui-search">
         <span className="ui-search-icon">
            <IconSearch />
         </span>
         <input
            ref={input}
            type="search"
            className="ui-search-input"
            aria-label={label}
            aria-controls={controls}
            placeholder={label}
            value={value}
            onInput={(e) => onChange(e.currentTarget.value)}
            onKeyDown={(e) => {
               if (e.key === 'Escape' && value && !e.isComposing) {
                  e.preventDefault()
                  e.stopPropagation()
                  clear()
               }
            }}
         />
         {resultCount !== undefined && (
            <output className="ui-search-count" aria-label="Matching results">
               {resultCount}
            </output>
         )}
         {value && (
            <button type="button" className="ui-search-clear" aria-label={`Clear ${label.toLowerCase()}`} onClick={clear}>
               <IconClose width={13} height={13} />
            </button>
         )}
      </div>
   )
}
