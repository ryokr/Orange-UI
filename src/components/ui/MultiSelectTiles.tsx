import type { JSX } from 'preact'

export interface MultiSelectTilesProps<T extends string> {
   label: string
   options: readonly { id: T; name: string }[]
   /** An empty selection represents All. */
   selected: readonly T[]
   onChange: (selected: T[]) => void
}

export function MultiSelectTiles<T extends string>({ label, options, selected, onChange }: MultiSelectTilesProps<T>): JSX.Element {
   const active = options.filter((option) => selected.includes(option.id)).map((option) => option.id)
   function toggle(id: T): void {
      onChange(active.includes(id) ? active.filter((value) => value !== id) : [...active, id])
   }
   return (
      <fieldset className="ui-tiles">
         <legend className="ui-tiles-label">{label}</legend>
         <div className="ui-tiles-grid">
            <button type="button" className="ui-tiles-item" aria-pressed={active.length === 0} onClick={() => onChange([])}>
               All
            </button>
            {options.map((option) => (
               <button
                  type="button"
                  key={option.id}
                  className="ui-tiles-item"
                  aria-pressed={active.includes(option.id)}
                  onClick={() => toggle(option.id)}
               >
                  {option.name}
               </button>
            ))}
         </div>
      </fieldset>
   )
}
