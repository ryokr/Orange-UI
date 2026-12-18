import type { JSX } from 'preact'
import { useId } from 'preact/hooks'

export function CheckboxRow({
   label,
   checked,
   onChange,
   disabled,
}: {
   label: string
   checked: boolean
   onChange: (checked: boolean) => void
   disabled?: boolean
}): JSX.Element {
   return (
      <label className="ui-choice">
         <input
            className="ui-choice-input"
            type="checkbox"
            checked={checked}
            disabled={disabled}
            onChange={(e) => onChange(e.currentTarget.checked)}
         />
         {label}
      </label>
   )
}

export function RadioList<T extends string>({
   label,
   value,
   options,
   onChange,
}: {
   label: string
   value: T
   options: readonly { value: T; label: string; disabled?: boolean }[]
   onChange: (value: T) => void
}): JSX.Element {
   const name = useId()
   return (
      <fieldset className="ui-choice-list">
         <legend className="ui-field-label">{label}</legend>
         {options.map((option) => (
            <label key={option.value} className="ui-choice">
               <input
                  className="ui-choice-input"
                  type="radio"
                  name={name}
                  checked={value === option.value}
                  disabled={option.disabled}
                  onChange={() => onChange(option.value)}
               />
               {option.label}
            </label>
         ))}
      </fieldset>
   )
}
