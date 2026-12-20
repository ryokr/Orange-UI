import type { JSX } from 'preact'
import { useId, useState } from 'preact/hooks'
type Field = { label: string; error?: string; hint?: string }
export type InputProps = Field & Omit<JSX.IntrinsicElements['input'], 'class' | 'className' | 'children' | 'role'> & { list?: string }
export function Input({ label, error, hint, ...props }: InputProps) {
   const id = useId()
   return (
      <label className="ui-control">
         {label}
         <input
            {...(props as JSX.IntrinsicElements['input'])}
            aria-invalid={error ? true : undefined}
            aria-describedby={error || hint ? id : props['aria-describedby']}
         />
         {(error || hint) && (
            <small id={id} role={error ? 'alert' : undefined}>
               {error || hint}
            </small>
         )}
      </label>
   )
}
export function PasswordInput(props: Omit<InputProps, 'type'>) {
   const [visible, set] = useState(false)
   return (
      <div className="ui-password">
         <Input autoComplete="current-password" {...props} type={visible ? 'text' : 'password'} />
         <button type="button" aria-pressed={visible} onClick={() => set(!visible)}>
            {visible ? 'Hide' : 'Show'}
         </button>
      </div>
   )
}
export function Autocomplete({ suggestions, ...props }: Omit<InputProps, 'list' | 'type'> & { suggestions: readonly string[] }) {
   const id = useId()
   return (
      <>
         <Input {...props} list={id} />
         <datalist id={id}>
            {suggestions.map((value) => (
               <option key={value} value={value} />
            ))}
         </datalist>
      </>
   )
}
export type SelectOption = { value: string; label: string; disabled?: boolean }
export function Select({
   label,
   error,
   hint,
   options,
   ...props
}: Field & Omit<JSX.IntrinsicElements['select'], 'children' | 'role'> & { options: readonly SelectOption[] }) {
   const id = useId()
   return (
      <label className="ui-control">
         {label}
         <select {...props} aria-invalid={error ? true : undefined} aria-describedby={error || hint ? id : props['aria-describedby']}>
            {options.map((o) => (
               <option key={o.value} disabled={o.disabled} value={o.value}>
                  {o.label}
               </option>
            ))}
         </select>
         {(error || hint) && (
            <small id={id} role={error ? 'alert' : undefined}>
               {error || hint}
            </small>
         )}
      </label>
   )
}
export function Checkbox({ label, ...props }: Omit<InputProps, 'type' | 'hint' | 'error'>) {
   return (
      <label className="ui-check">
         <input {...props} type="checkbox" />
         {label}
      </label>
   )
}
export function MultiSelect({
   label,
   options,
   value,
   onChange,
   name,
}: {
   label: string
   options: readonly SelectOption[]
   value: readonly string[]
   onChange: (next: string[]) => void
   name?: string
}) {
   return (
      <fieldset className="ui-multi">
         <legend>{label}</legend>
         {options.map((o) => (
            <Checkbox
               key={o.value}
               label={o.label}
               name={name}
               disabled={o.disabled}
               value={o.value}
               checked={value.includes(o.value)}
               onChange={(e) => onChange(e.currentTarget.checked ? [...value, o.value] : value.filter((v) => v !== o.value))}
            />
         ))}
      </fieldset>
   )
}
export function Rating({
   label,
   value,
   onChange,
   max = 5,
}: {
   label: string
   value: number
   onChange: (rating: number) => void
   max?: number
}) {
   const name = useId()
   return (
      <fieldset className="ui-rating">
         <legend>{label}</legend>
         {Array.from({ length: Number.isFinite(max) ? Math.min(100, Math.max(0, Math.floor(max))) : 5 }, (_, i) => (
            <label key={i} data-on={i < value}>
               <input
                  type="radio"
                  name={name}
                  aria-label={String(i + 1) + ' of ' + max}
                  checked={value === i + 1}
                  onChange={() => onChange(i + 1)}
               />
               ★
            </label>
         ))}
      </fieldset>
   )
}
