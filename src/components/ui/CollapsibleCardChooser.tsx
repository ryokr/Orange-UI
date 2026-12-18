import type { JSX } from 'preact'
import { useCallback, useRef } from 'preact/hooks'
import { useHorizontalIndexSelect } from '../../hooks/useHorizontalIndexSelect.js'
import { IconExpandDown } from './Icons.js'
import { richTooltipAttrs } from './Tooltip.js'

export interface CardChooserItem<TId extends string = string> {
   id: TId
   name: string
   badge?: string
   description?: string
}

export interface CollapsibleCardChooserProps<TId extends string = string> {
   title: string
   items: CardChooserItem<TId>[]
   selectedId: TId
   collapsed: boolean
   onToggleCollapse: () => void
   onSelect: (id: TId) => void
}

export function CollapsibleCardChooser<TId extends string = string>({
   title,
   items,
   selectedId,
   collapsed,
   onToggleCollapse,
   onSelect,
}: CollapsibleCardChooserProps<TId>): JSX.Element {
   const sectionRef = useRef<HTMLDivElement>(null)
   const groupRef = useRef<HTMLDivElement>(null)
   const count = items.length || 1
   const activeIndex = Math.max(
      0,
      items.findIndex((item) => item.id === selectedId),
   )
   const activeItem = items[activeIndex] || items[0]

   const selectByIndex = useCallback(
      (idx: number): void => {
         const target = items[idx]
         if (target && target.id !== selectedId) {
            onSelect(target.id)
         }
      },
      [items, selectedId, onSelect],
   )

   const { isDragging, handlePointerDown, handlePointerMove, finishPointerDrag, handleKeyDown } = useHorizontalIndexSelect({
      count,
      activeIndex,
      onSelectIndex: selectByIndex,
      containerRef: groupRef,
      wheelRef: sectionRef,
   })

   return (
      <div ref={sectionRef} className={`ui-chooser ${collapsed ? 'ui-chooser--collapsed' : ''}`}>
         <button
            type="button"
            className="ui-chooser-header"
            onClick={onToggleCollapse}
            onKeyDown={handleKeyDown}
            aria-expanded={!collapsed}
            title={collapsed ? `Click to expand ${title}` : `Click to collapse ${title}`}
         >
            <span className="ui-chooser-title">{title}</span>
            <span className="ui-chooser-meta">
               {activeItem && <span className="ui-chooser-badge">{activeItem.name}</span>}
               <span className="ui-chooser-chevron">
                  <IconExpandDown width={14} height={14} />
               </span>
            </span>
         </button>

         <div className="ui-chooser-body">
            <div
               ref={groupRef}
               role="radiogroup"
               aria-label={title}
               tabIndex={collapsed ? -1 : 0}
               className={`ui-chooser-grid ${isDragging ? 'ui-chooser-grid--dragging' : ''}`}
               style={{
                  '--active-idx': activeIndex,
                  '--item-count': count,
               }}
               onPointerDown={handlePointerDown}
               onPointerMove={handlePointerMove}
               onPointerUp={finishPointerDrag}
               onPointerCancel={finishPointerDrag}
               onKeyDown={handleKeyDown}
            >
               <div className="ui-chooser-pill" aria-hidden="true" />

               {items.map((item) => {
                  const isSelected = item.id === selectedId
                  const tooltip = richTooltipAttrs({
                     title: item.name,
                     badge: isSelected ? 'ACTIVE' : item.badge,
                     description: item.description || 'Click, drag, or scroll to select.',
                  })

                  return (
                     <button
                        key={item.id}
                        type="button"
                        aria-pressed={isSelected}
                        tabIndex={-1}
                        className={`ui-chooser-card ${isSelected ? 'ui-chooser-card--selected' : ''}`}
                        {...tooltip}
                     >
                        <div className="ui-chooser-preview">{item.badge || item.name.slice(0, 3).toUpperCase()}</div>
                        <div className="ui-chooser-label">{item.name}</div>
                     </button>
                  )
               })}
            </div>
         </div>
      </div>
   )
}
