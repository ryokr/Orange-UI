import type { ComponentChildren, JSX } from 'preact'

export function InfoCard({ title, children }: { title: string; children: ComponentChildren }): JSX.Element {
   return (
      <section className="ui-info">
         <h3 className="ui-info-title">{title}</h3>
         {children}
      </section>
   )
}
