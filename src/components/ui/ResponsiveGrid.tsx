import type { ComponentChildren, JSX } from 'preact'

export interface ResponsiveGridProps {
   children: ComponentChildren
   minColumnWidth?: number
   maxColumns?: number
   gap?: number
}

export function ResponsiveGrid({ children, minColumnWidth = 240, maxColumns, gap = 12 }: ResponsiveGridProps): JSX.Element {
   const spacing = Math.max(0, gap)
   const columnLimit = maxColumns === undefined ? '0px' : `calc((100% + ${spacing}px) / ${Math.max(1, Math.floor(maxColumns))} - ${spacing}px)`
   return (
      <div className="ui-grid" style={{ '--grid-min': `${Math.max(1, minColumnWidth)}px`, '--grid-limit': columnLimit, gap: `${spacing}px` }}>
         {children}
      </div>
   )
}

export function GridRow({ children }: { children: ComponentChildren }): JSX.Element {
   return <div className="ui-grid-row">{children}</div>
}
