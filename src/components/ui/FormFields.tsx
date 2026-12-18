import type { ComponentChildren, JSX, RefObject } from 'preact'
import { useId } from 'preact/hooks'

interface FieldProps {
   label: string
   value: string
   onChange: (value: string) => void
   disabled?: boolean
}

function FieldLabel({ label, children }: { label: string; children: ComponentChildren }): JSX.Element {
   return (
      // biome-ignore lint/a11y/noLabelWithoutControl: Each caller supplies its native input or textarea as the child.
      <label className="ui-field">
         <span className="ui-field-label">{label}</span>
         {children}
      </label>
   )
}

export function TextField({ label, value, onChange, disabled, placeholder }: FieldProps & { placeholder?: string }): JSX.Element {
   return (
      <FieldLabel label={label}>
         <input
            type="text"
            className="ui-field-control"
            value={value}
            disabled={disabled}
            placeholder={placeholder}
            onInput={(e) => onChange(e.currentTarget.value)}
         />
      </FieldLabel>
   )
}

export function TextAreaField({ label, value, onChange, disabled, rows = 3 }: FieldProps & { rows?: number }): JSX.Element {
   return (
      <FieldLabel label={label}>
         <textarea
            className="ui-field-control ui-field-control--multiline"
            value={value}
            disabled={disabled}
            rows={rows}
            onInput={(e) => onChange(e.currentTarget.value)}
         />
      </FieldLabel>
   )
}

export function DateField({ label, value, onChange, disabled, min, max }: FieldProps & { min?: string; max?: string }): JSX.Element {
   return (
      <FieldLabel label={label}>
         <input
            className="ui-field-control"
            type="date"
            value={value}
            min={min}
            max={max}
            disabled={disabled}
            onInput={(e) => onChange(e.currentTarget.value)}
         />
      </FieldLabel>
   )
}

export function NumberField({
   label,
   inputRef,
   min,
   defaultValue,
}: {
   label: string
   inputRef: RefObject<HTMLInputElement | null>
   min: number
   defaultValue: number
}): JSX.Element {
   const id = useId()
   return (
      <div className="ui-field">
         <label className="ui-field-label" for={id}>
            {label}
         </label>
         <div className="ui-number-field">
            <input
               id={id}
               ref={inputRef}
               className="ui-field-control"
               type="number"
               required
               min={min}
               max={4294967295}
               defaultValue={defaultValue}
            />
            <div className="ui-number-steps">
               <button type="button" aria-label={`Increase ${label}`} onClick={() => inputRef.current?.stepUp()} />
               <button type="button" aria-label={`Decrease ${label}`} onClick={() => inputRef.current?.stepDown()} />
            </div>
         </div>
      </div>
   )
}
