import type { JSX, TargetedKeyboardEvent, TargetedMouseEvent, TargetedPointerEvent } from 'preact'
import { useCallback, useRef, useState } from 'preact/hooks'
import { IconWindow } from './Icon.js'
import { richTooltipAttrs } from './Tooltip.js'

export type DockPosition = 'top-left' | 'top' | 'top-right' | 'left' | 'center' | 'right' | 'bottom-left' | 'bottom' | 'bottom-right'

interface DockOption {
   id: DockPosition
   label: string
   row: 0 | 1 | 2
   col: 0 | 1 | 2
}

const DOCK_OPTIONS: DockOption[] = [
   { id: 'top-left', label: 'Top Left', row: 0, col: 0 },
   { id: 'top', label: 'Top Center', row: 0, col: 1 },
   { id: 'top-right', label: 'Top Right', row: 0, col: 2 },
   { id: 'left', label: 'Left Edge', row: 1, col: 0 },
   { id: 'center', label: 'Screen Center', row: 1, col: 1 },
   { id: 'right', label: 'Right Edge', row: 1, col: 2 },
   { id: 'bottom-left', label: 'Bottom Left', row: 2, col: 0 },
   { id: 'bottom', label: 'Bottom Center', row: 2, col: 1 },
   { id: 'bottom-right', label: 'Bottom Right', row: 2, col: 2 },
]

const DOCK_GRID: DockOption[][] = [0, 1, 2].map((row) =>
   [0, 1, 2].map((col) => DOCK_OPTIONS.find((d) => d.row === row && d.col === col) || DOCK_OPTIONS[4]),
)

export interface WindowPositionDockProps {
   embedded?: boolean
   value: DockPosition
   onChange: (position: DockPosition) => void
}

export const WindowPositionDock = ({ value, onChange, embedded = false }: WindowPositionDockProps): JSX.Element => {
   const frameRef = useRef<HTMLDivElement>(null)
   const [isDragging, setIsDragging] = useState(false)
   const [previewId, setPreviewId] = useState<DockPosition | null>(null)

   const displayId = previewId ?? value
   const activeOption = DOCK_OPTIONS.find((d) => d.id === displayId) ?? DOCK_OPTIONS[4]

   const pickFromCoords = useCallback((clientX: number, clientY: number): DockOption | null => {
      const rect = frameRef.current?.getBoundingClientRect()
      if (!rect || rect.width <= 0 || rect.height <= 0) return null
      const col = Math.min(2, Math.max(0, Math.floor(((clientX - rect.left) / rect.width) * 3)))
      const row = Math.min(2, Math.max(0, Math.floor(((clientY - rect.top) / rect.height) * 3)))
      return DOCK_GRID[row]?.[col] ?? null
   }, [])

   const handlePointerDown = useCallback(
      (e: TargetedPointerEvent<HTMLDivElement>): void => {
         if (e.button !== 0) return
         try {
            frameRef.current?.setPointerCapture(e.pointerId)
         } catch {
            // Ignore
         }
         setIsDragging(true)
         const target = pickFromCoords(e.clientX, e.clientY)
         if (target) setPreviewId(target.id)
      },
      [pickFromCoords],
   )

   const handlePointerMove = useCallback(
      (e: TargetedPointerEvent<HTMLDivElement>): void => {
         if (!isDragging) return
         const target = pickFromCoords(e.clientX, e.clientY)
         if (target) setPreviewId(target.id)
      },
      [isDragging, pickFromCoords],
   )

   const finishDrag = useCallback(
      (e: TargetedPointerEvent<HTMLDivElement>): void => {
         if (!isDragging) return
         try {
            if (frameRef.current?.hasPointerCapture(e.pointerId)) {
               frameRef.current.releasePointerCapture(e.pointerId)
            }
         } catch {
            // Ignore
         }
         const target = pickFromCoords(e.clientX, e.clientY)
         setIsDragging(false)
         setPreviewId(null)
         if (target && e.type !== 'pointercancel') {
            onChange(target.id)
         }
      },
      [isDragging, pickFromCoords, onChange],
   )

   const handleKeyDown = useCallback(
      (e: TargetedKeyboardEvent<HTMLButtonElement>): void => {
         const { row, col } = activeOption
         let nextRow: 0 | 1 | 2 = row
         let nextCol: 0 | 1 | 2 = col
         if (e.key === 'ArrowRight') nextCol = Math.min(2, col + 1) as 0 | 1 | 2
         else if (e.key === 'ArrowLeft') nextCol = Math.max(0, col - 1) as 0 | 1 | 2
         else if (e.key === 'ArrowDown') nextRow = Math.min(2, row + 1) as 0 | 1 | 2
         else if (e.key === 'ArrowUp') nextRow = Math.max(0, row - 1) as 0 | 1 | 2
         else return

         e.preventDefault()
         const next = DOCK_GRID[nextRow]?.[nextCol]
         if (next) {
            onChange(next.id)
            frameRef.current?.querySelector<HTMLButtonElement>(`[data-dock-id="${next.id}"]`)?.focus()
         }
      },
      [activeOption, onChange],
   )

   const handleSlotClick = (e: TargetedMouseEvent<HTMLButtonElement>, id: DockPosition): void => {
      if (e.detail === 0) {
         onChange(id)
      }
   }

   return (
      <section className={embedded ? 'dock dock--embedded' : 'dock'} aria-label="Window Position">
         <div className="dock-header">
            <span className="dock-title">
               {!embedded && <IconWindow width={16} height={16} />}
               <span>{embedded ? 'Position' : 'Window Dock Position'}</span>
            </span>
            <span className="dock-badge">{activeOption.label}</span>
         </div>

         <div className="dock-stage">
            <div
               ref={frameRef}
               className={`dock-frame ${isDragging ? 'dock-frame--dragging' : ''}`}
               onPointerDown={handlePointerDown}
               onPointerMove={handlePointerMove}
               onPointerUp={finishDrag}
               onPointerCancel={finishDrag}
            >
               <div
                  className="dock-indicator"
                  aria-hidden="true"
                  style={{ '--dock-col': activeOption.col, '--dock-row': activeOption.row }}
               >
                  <div className="dock-thumb" />
               </div>

               <div className="dock-grid">
                  {DOCK_OPTIONS.map((opt) => {
                     const isSelected = opt.id === displayId
                     const tip = richTooltipAttrs({
                        title: opt.label,
                        badge: isSelected ? 'ACTIVE' : undefined,
                        description: `Snap window to ${opt.label.toLowerCase()} of monitor work area.`,
                     })
                     return (
                        <button
                           key={opt.id}
                           type="button"
                           aria-pressed={isSelected}
                           aria-label={`Dock ${opt.label}`}
                           tabIndex={isSelected ? 0 : -1}
                           data-dock-id={opt.id}
                           className={`dock-slot dock-slot--row-${opt.row} dock-slot--col-${opt.col} ${isSelected ? 'dock-slot--selected' : ''}`}
                           onClick={(e) => handleSlotClick(e, opt.id)}
                           onKeyDown={handleKeyDown}
                           {...tip}
                        />
                     )
                  })}
               </div>
            </div>
         </div>
      </section>
   )
}
