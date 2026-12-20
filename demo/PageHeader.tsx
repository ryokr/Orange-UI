import type { ComponentChildren } from 'preact'

export function PageHeader({
   section,
   title,
   description,
   children,
}: {
   section: string
   title: string
   description: string
   children?: ComponentChildren
}) {
   return (
      <header className="page-heading">
         <div>
            <p className="eyebrow">
               <span />
               {section}
            </p>
            <h1>{title}</h1>
            <p>{description}</p>
         </div>
         {children && <div className="page-actions">{children}</div>}
      </header>
   )
}
