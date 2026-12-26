import type { JSX } from 'preact'
import { useRef } from 'preact/hooks'
import { IconClose, IconSearch } from './Icon.js'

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
      <div className="search">
         <span className="search-icon">
            <IconSearch />
         </span>
         <input
            ref={input}
            type="search"
            className="search-input"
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
            <output className="search-count" aria-label="Matching results">
               {resultCount}
            </output>
         )}
         {value && (
            <button type="button" className="search-clear" aria-label={`Clear ${label.toLowerCase()}`} onClick={clear}>
               <IconClose width={13} height={13} />
            </button>
         )}
      </div>
   )
}
