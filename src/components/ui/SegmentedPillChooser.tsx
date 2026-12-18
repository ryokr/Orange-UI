import type { JSX } from 'preact'
import { useCallback, useId, useRef } from 'preact/hooks'
import { useHorizontalIndexSelect } from '../../hooks/useHorizontalIndexSelect.js'

import { PillTrack } from './PillTrack.js'

export interface SegmentedOption<TId extends string = string> {
   id: TId
   name: string
   swatch?: string
}

export interface SegmentedPillChooserProps<TId extends string = string> {
   options: SegmentedOption<TId>[]
   value: TId
   ariaLabel?: string
   title?: string
   className?: string
   onChange: (value: TId, source?: Element) => void
}

export function SegmentedPillChooser<TId extends string = string>({
   options,
   value,
   ariaLabel = 'Choose option',
   title = 'Click, drag, or scroll to select',
   className = '',
   onChange,
}: SegmentedPillChooserProps<TId>): JSX.Element {
   const groupId = useId()
   const rootRef = useRef<HTMLDivElement>(null)
   const trackRef = useRef<HTMLDivElement>(null)
   const count = options.length || 1
   const activeIndex = Math.max(
      0,
      options.findIndex((o) => o.id === value),
   )

   const selectByIndex = useCallback(
      (idx: number): void => {
         const opt = options[idx]
         if (opt && opt.id !== value) {
            onChange(opt.id, rootRef.current?.querySelectorAll('input')[idx]?.parentElement ?? undefined)
         }
      },
      [options, value, onChange],
   )

   const { isDragging, previewIndex, handlePointerDown, handlePointerMove, finishPointerDrag } = useHorizontalIndexSelect({
      count,
      activeIndex,
      onSelectIndex: selectByIndex,
      containerRef: trackRef,
      wheelRef: rootRef,
      commitOnRelease: true,
   })

   const displayedIndex = previewIndex ?? activeIndex

   const renderSegments = (isFillLayer: boolean): JSX.Element[] =>
      options.map((opt) => (
         <div key={opt.id} className="ui-seg-option">
            {!isFillLayer && (
               <input
                  type="radio"
                  className="ui-seg-radio"
                  name={groupId}
                  checked={opt.id === value}
                  aria-label={opt.name}
                  onChange={(event) => onChange(opt.id, event.currentTarget.parentElement ?? undefined)}
               />
            )}
            {opt.swatch && <span className="ui-seg-swatch" style={isFillLayer ? undefined : { background: opt.swatch }} />}
            <span className="ui-seg-label">{opt.name}</span>
         </div>
      ))

   return (
      <div
         ref={rootRef}
         role="radiogroup"
         aria-label={ariaLabel}
         className={`ui-pill ui-seg ${isDragging ? 'ui-pill--dragging' : ''} ${className}`.trim()}
         style={{
            '--seg-idx': displayedIndex,
            '--seg-count': count,
         }}
         title={title}
         data-tooltip={title || undefined}
         onPointerDown={handlePointerDown}
         onPointerMove={handlePointerMove}
         onPointerUp={finishPointerDrag}
         onPointerCancel={finishPointerDrag}
         onLostPointerCapture={finishPointerDrag}
      >
         <PillTrack trackRef={trackRef} contentClass="ui-seg-layer" renderContent={renderSegments} />
      </div>
   )
}
