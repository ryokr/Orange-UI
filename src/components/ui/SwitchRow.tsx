import type { ComponentChildren, JSX } from 'preact'
import { useId } from 'preact/hooks'
import { FluentToggle } from './FluentToggle.js'

interface SwitchRowProps {
   label: string
   description: string
   checked: boolean
   icon?: ComponentChildren
   onChange: (checked: boolean) => void
}

export function SwitchRow({ label, description, checked, icon, onChange }: SwitchRowProps): JSX.Element {
   const id = useId()
   return (
      <button
         type="button"
         className="settings-card"
         role="switch"
         aria-checked={checked}
         aria-label={label}
         aria-describedby={id}
         onClick={() => onChange(!checked)}
      >
         <span className="settings-card-main">
            {icon && (
               <span className="settings-card-icon" aria-hidden="true">
                  {icon}
               </span>
            )}
            <span className="settings-card-info">
               <span className="settings-card-label">{label}</span>
               <span id={id} className="settings-card-sub">
                  {description}
               </span>
            </span>
         </span>
         <FluentToggle checked={checked} />
      </button>
   )
}
