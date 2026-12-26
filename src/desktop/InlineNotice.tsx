import type { ComponentChildren, JSX } from 'preact'

export function InlineNotice({ children }: { children: ComponentChildren }): JSX.Element {
   return (
      <div className="notice" role="status">
         {children}
      </div>
   )
}
