import type { ComponentChildren, JSX } from 'preact'
import { IconSearch } from './Icon.js'

export interface EmptyStateProps {
   title: string
   description?: string
   icon?: ComponentChildren
   children?: ComponentChildren
}

export function EmptyState({ title, description, icon, children }: EmptyStateProps): JSX.Element {
   return (
      <div className="empty">
         <span className="empty-icon" aria-hidden="true">
            {icon ?? <IconSearch width={20} height={20} />}
         </span>
         <p className="empty-title">{title}</p>
         {description && <p className="empty-description">{description}</p>}
         {children && <div className="empty-actions">{children}</div>}
      </div>
   )
}
