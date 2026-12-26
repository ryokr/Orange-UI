import type { JSX, RefObject } from 'preact'
import { useId } from 'preact/hooks'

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
      <div className="field">
         <label className="field-label" for={id}>
            {label}
         </label>
         <div className="number-field">
            <input
               id={id}
               ref={inputRef}
               className="field-control"
               type="number"
               required
               min={min}
               max={4294967295}
               defaultValue={defaultValue}
            />
            <div className="number-steps">
               <button type="button" aria-label={`Increase ${label}`} onClick={() => inputRef.current?.stepUp()} />
               <button type="button" aria-label={`Decrease ${label}`} onClick={() => inputRef.current?.stepDown()} />
            </div>
         </div>
      </div>
   )
}
