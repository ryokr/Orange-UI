import type { ComponentChildren, JSX } from 'preact'

export function DetailList({ items }: { items: readonly { label: string; value: ComponentChildren }[] }): JSX.Element {
   return (
      <dl className="ui-details">
         {items.map((item) => (
            <div className="ui-details-row" key={item.label}>
               <dt>{item.label}</dt>
               <dd>{item.value}</dd>
            </div>
         ))}
      </dl>
   )
}
