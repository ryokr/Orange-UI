import type { JSX } from 'preact'
import { useCallback, useId, useLayoutEffect, useRef } from 'preact/hooks'
import { useHorizontalIndexSelect } from '../hooks/useHorizontalIndexSelect.js'
import { useDesktop } from './Host.js'

import { PillTrack } from './PillTrack.js'

export interface SegmentedOption<TId extends string = string> {
   id: TId
   name: string
   swatch?: string
   icon?: () => JSX.Element
}

export interface SegmentedPillChooserProps<TId extends string = string> {
   options: readonly SegmentedOption<TId>[]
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
         <div key={opt.id} className="seg-option" title={opt.icon ? opt.name : undefined}>
            {!isFillLayer && (
               <input
                  type="radio"
                  className="seg-radio"
                  name={groupId}
                  checked={opt.id === value}
                  aria-label={opt.name}
                  onChange={(event) => onChange(opt.id, event.currentTarget.parentElement ?? undefined)}
               />
            )}
            {opt.swatch && <span className="seg-swatch" style={isFillLayer ? undefined : { background: opt.swatch }} />}
            <span className="seg-label">{opt.icon ? opt.icon() : opt.name}</span>
         </div>
      ))

   return (
      <div
         ref={rootRef}
         role="radiogroup"
         aria-label={ariaLabel}
         className={`pill seg ${isDragging ? 'pill--dragging' : ''} ${className}`.trim()}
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
         <PillTrack trackRef={trackRef} contentClass="seg-layer" renderContent={renderSegments} />
      </div>
   )
}

export function CategoryPill<T extends string>(props: SegmentedPillChooserProps<T>) {
   const { horizontalScrollbar } = useDesktop()
   const host = useRef<HTMLDivElement>(null)
   useLayoutEffect(() => horizontalScrollbar?.(host.current), [horizontalScrollbar])
   useLayoutEffect(() => {
      const element = host.current
      if (!element) return
      const reveal = () => {
         const selected = element.querySelector('input:checked')?.parentElement
         if (!selected) return
         const start = selected.offsetLeft
         if (start < element.scrollLeft || start + selected.offsetWidth > element.scrollLeft + element.clientWidth)
            element.scrollLeft = start - (element.clientWidth - selected.offsetWidth) / 2
      }
      reveal()
      const observer = new ResizeObserver(reveal)
      observer.observe(element)
      return () => observer.disconnect()
   }, [props.value, props.options.length])
   return (
      <div ref={host} className="categories" style={{ '--categories': props.options.length }}>
         <SegmentedPillChooser {...props} />
      </div>
   )
}
