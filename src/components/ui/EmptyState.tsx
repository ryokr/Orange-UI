import type { ComponentChildren, JSX } from 'preact'
import { IconSearch } from './Icons.js'

export interface EmptyStateProps {
   title: string
   description?: string
   icon?: ComponentChildren
   children?: ComponentChildren
}

export function EmptyState({ title, description, icon, children }: EmptyStateProps): JSX.Element {
   return (
      <div className="ui-empty">
         <span className="ui-empty-icon" aria-hidden="true">
            {icon ?? <IconSearch width={20} height={20} />}
         </span>
         <p className="ui-empty-title">{title}</p>
         {description && <p className="ui-empty-description">{description}</p>}
         {children && <div className="ui-empty-actions">{children}</div>}
      </div>
   )
}
