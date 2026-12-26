import type { JSX } from 'preact'
import { useRef } from 'preact/hooks'
import { useDesktop } from './Host.js'
import { IconExpandDown } from './Icon.js'

export interface DropdownMenuProps<T extends string> {
   label: string
   value: T
   options: readonly { value: T; label: string; disabled?: boolean }[]
   onChange: (value: T) => void
}

export function DropdownMenu<T extends string>({ label, value, options, onChange }: DropdownMenuProps<T>): JSX.Element {
   const button = useRef<HTMLButtonElement>(null)
   const { choices } = useDesktop()
   const expanded = choices?.active() === button.current
   return (
      <div className="dropdown">
         <span className="dropdown-label">{label}</span>
         <span className="dropdown-control">
            <button
               type="button"
               ref={button}
               className="dropdown-select"
               aria-haspopup="menu"
               aria-expanded={expanded}
               aria-label={`${label}: ${options.find((option) => option.value === value)?.label ?? value}`}
               disabled={!choices || !options.length}
               onClick={(event) =>
                  choices?.open(
                     label,
                     options.map((option) => ({
                        id: option.value,
                        label: option.label,
                        checked: option.value === value,
                        disabled: option.disabled,
                        onSelect: () => {
                           onChange(option.value)
                           button.current?.focus()
                        },
                     })),
                     event.currentTarget,
                  )
               }
            >
               {options.find((option) => option.value === value)?.label ?? value}
            </button>
            <span className="dropdown-arrow" aria-hidden="true">
               <IconExpandDown />
            </span>
         </span>
      </div>
   )
}
