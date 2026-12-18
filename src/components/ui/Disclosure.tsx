import type { ComponentChildren, JSX } from 'preact'
import { IconExpandDown } from './Icons.js'

export interface DisclosureProps {
   label: string
   initiallyOpen?: boolean
   children: ComponentChildren
}

export function Disclosure({ label, initiallyOpen = false, children }: DisclosureProps): JSX.Element {
   return (
      <details className="ui-disclosure" open={initiallyOpen}>
         <summary className="ui-disclosure-summary">
            <span className="ui-disclosure-label">{label}</span>
            <span className="ui-disclosure-chevron">
               <IconExpandDown width={14} height={14} />
            </span>
         </summary>
         <div className="ui-disclosure-content">{children}</div>
      </details>
   )
}
