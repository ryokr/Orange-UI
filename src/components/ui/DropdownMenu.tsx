import type { JSX } from 'preact'
import { IconExpandDown } from './Icons.js'

export interface DropdownMenuProps<T extends string> {
   label: string
   value: T
   options: readonly { value: T; label: string; disabled?: boolean }[]
   onChange: (value: T) => void
}

export function DropdownMenu<T extends string>({ label, value, options, onChange }: DropdownMenuProps<T>): JSX.Element {
   return (
      <label className="ui-dropdown">
         <span className="ui-dropdown-label">{label}</span>
         <span className="ui-dropdown-control">
            <select
               className="ui-dropdown-select"
               value={value}
               disabled={options.length === 0}
               onChange={(event) => {
                  const option = options.find((item) => item.value === event.currentTarget.value)
                  if (option && !option.disabled) onChange(option.value)
               }}
            >
               {options.map((option) => (
                  <option className="ui-dropdown-option" key={option.value} value={option.value} disabled={option.disabled}>
                     {option.label}
                  </option>
               ))}
            </select>
            <span className="ui-dropdown-arrow" aria-hidden="true">
               <IconExpandDown />
            </span>
         </span>
      </label>
   )
}
