import type { JSX } from 'preact'
import { useRef, useState } from 'preact/hooks'
import { Button } from './Button.js'
import { IconClose } from './Icons.js'

export function TagEditor({ label, tags, onChange }: { label: string; tags: readonly string[]; onChange: (tags: string[]) => void }): JSX.Element {
   const [draft, setDraft] = useState('')
   const field = useRef<HTMLInputElement>(null)
   const tag = draft.trim()
   const canAdd = tag.length > 0 && !tags.includes(tag)
   function add(): void {
      if (!canAdd) return
      onChange([...tags, tag])
      setDraft('')
      field.current?.focus()
   }
   return (
      <fieldset className="ui-tag-editor">
         <legend className="ui-field-label">{label}</legend>
         <div className="ui-tag-entry">
            <input
               className="ui-field-control"
               ref={field}
               aria-label={`New tag for ${label}`}
               value={draft}
               onInput={(e) => setDraft(e.currentTarget.value)}
               onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.isComposing) {
                     e.preventDefault()
                     add()
                  }
               }}
            />
            <Button disabled={!canAdd} onClick={add}>
               Add
            </Button>
         </div>
         {tags.length > 0 && (
            <ul className="ui-tag-list">
               {tags.map((item) => (
                  <li key={item}>
                     <button
                        type="button"
                        className="ui-tag"
                        aria-label={`Remove ${item}`}
                        onClick={() => {
                           onChange(tags.filter((t) => t !== item))
                           field.current?.focus()
                        }}
                     >
                        <span>{item}</span>
                        <IconClose width={12} height={12} />
                     </button>
                  </li>
               ))}
            </ul>
         )}
      </fieldset>
   )
}
