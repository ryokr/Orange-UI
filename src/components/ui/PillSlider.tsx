import type {
   ComponentChildren,
   JSX,
   RefObject,
   TargetedKeyboardEvent,
   TargetedMouseEvent,
   TargetedPointerEvent,
   TargetedWheelEvent,
} from 'preact'
import { useCallback, useEffect, useRef, useState } from 'preact/hooks'
import { isAdjustmentWheel } from '../../utils/wheel.js'

import { PillTrack } from './PillTrack.js'

export const PILL_SLIDER_RESET_HINT = 'Drag or scroll to adjust · Double-click to reset'

export interface PillSliderProps {
   className?: string
   orientation?: 'horizontal' | 'vertical'
   ariaValueText?: string
   keyboardStep?: number
   wheelRef?: RefObject<HTMLElement | null>
   ariaLabel?: string
   value?: number
   min?: number
   max?: number
   step?: number
   defaultValue?: number | null
   snapToDefault?: boolean
   wheelStep?: number
   disabled?: boolean
   leftContent?: ComponentChildren
   rightContent?: ComponentChildren
   centerContent?: ComponentChildren
   title?: string
   onInput?: (value: number) => void
   onChange?: (value: number) => void | Promise<void>
   onWheel?: (e: TargetedWheelEvent<HTMLDivElement>) => void
   sliderRef?: RefObject<HTMLDivElement | null>
}

interface ComputedSliderPosition {
   snappedValue: number
   fraction: number
}

export const PillSlider = ({
   className = '',
   orientation = 'horizontal',
   ariaLabel,
   ariaValueText,
   keyboardStep,
   wheelRef,
   value = 0,
   min = 0,
   max = 100,
   step = 1,
   defaultValue = null,
   snapToDefault = false,
   wheelStep = 0,
   disabled = false,
   leftContent = null,
   rightContent = null,
   centerContent = null,
   title = '',
   onInput,
   onChange,
   onWheel,
   sliderRef,
}: PillSliderProps): JSX.Element => {
   const internalRef = useRef<HTMLDivElement>(null)
   const trackRef = useRef<HTMLDivElement>(null)
   const rootRef = sliderRef || internalRef
   const dragRectRef = useRef<DOMRect | null>(null)
   const [isDragging, setIsDragging] = useState<boolean>(false)
   const [dragFraction, setDragFraction] = useState<number | null>(null)
   const lastEmittedRef = useRef<number>(value)
   const isVertical = orientation === 'vertical'

   const range = max - min
   const clampedValue = Math.min(max, Math.max(min, Number(value) || 0))
   const valueFraction = range > 0 ? (clampedValue - min) / range : 0
   const activeFraction = dragFraction !== null ? dragFraction : valueFraction
   const fillPercent = Math.min(100, Math.max(0, activeFraction * 100)).toFixed(2)

   const latest = {
      clampedValue,
      min,
      max,
      range,
      step,
      defaultValue,
      snapToDefault,
      wheelStep,
      isVertical,
      valueFraction,
      onInput,
      onChange,
   }
   const latestRef = useRef(latest)
   latestRef.current = latest

   useEffect(() => {
      if (!isDragging) {
         lastEmittedRef.current = clampedValue
      }
   }, [clampedValue, isDragging])

   const hasWheelStep = wheelStep > 0

   useEffect(() => {
      const el = (wheelRef ?? rootRef).current
      if (!el || disabled || !hasWheelStep) return

      const onWheel = (e: WheelEvent): void => {
         const cur = latestRef.current
         if (!cur.wheelStep || !isAdjustmentWheel(e)) return
         const dir = e.deltaY < 0 ? 1 : -1
         const mult = e.shiftKey ? 5 : 1
         const current = lastEmittedRef.current
         let next = Math.min(cur.max, Math.max(cur.min, current + dir * cur.wheelStep * mult))
         if (cur.step > 0) next = Math.round((next - cur.min) / cur.step) * cur.step + cur.min
         next = Number(next.toFixed(6))
         if (next !== current) {
            e.preventDefault()
            e.stopPropagation()
            lastEmittedRef.current = next
            cur.onInput?.(next)
            if (cur.onChange) void cur.onChange(next)
         }
      }

      el.addEventListener('wheel', onWheel, { passive: false })
      return () => el.removeEventListener('wheel', onWheel)
   }, [disabled, hasWheelStep, rootRef, wheelRef])

   const computeFromPointer = useCallback((clientX: number, clientY: number): ComputedSliderPosition => {
      const cur = latestRef.current
      const rect = dragRectRef.current ?? trackRef.current?.getBoundingClientRect()
      if (!rect) return { snappedValue: cur.clampedValue, fraction: cur.valueFraction }
      const offset = cur.isVertical ? clientY - rect.top : clientX - rect.left
      const length = cur.isVertical ? rect.height : rect.width
      const rawFrac = length > 0 ? Math.min(1, Math.max(0, offset / length)) : 0
      const rawVal = cur.min + rawFrac * cur.range
      if (cur.snapToDefault && cur.defaultValue !== null && cur.defaultValue !== undefined && cur.range > 0) {
         const snapWindow = Math.max(cur.step * 1.1, cur.range * 0.03)
         if (Math.abs(rawVal - cur.defaultValue) <= snapWindow) {
            const defClamped = Math.min(cur.max, Math.max(cur.min, cur.defaultValue))
            return { snappedValue: defClamped, fraction: (defClamped - cur.min) / cur.range }
         }
      }
      const snappedValue =
         cur.step > 0
            ? Number(Math.min(cur.max, Math.max(cur.min, Math.round((rawVal - cur.min) / cur.step) * cur.step + cur.min)).toFixed(6))
            : rawVal
      return { snappedValue, fraction: rawFrac }
   }, [])

   const emitInputIfChanged = useCallback((snappedValue: number): void => {
      const { step: curStep, onInput: curOnInput } = latestRef.current
      if (!curOnInput) return
      if (curStep > 0 && snappedValue === lastEmittedRef.current) return
      lastEmittedRef.current = snappedValue
      curOnInput(snappedValue)
   }, [])

   const handlePointerDown = useCallback(
      (e: TargetedPointerEvent<HTMLDivElement>): void => {
         if (disabled || e.button !== 0) return
         e.preventDefault()
         dragRectRef.current = trackRef.current?.getBoundingClientRect() ?? null
         try {
            e.currentTarget.setPointerCapture(e.pointerId)
         } catch {
            // Ignore
         }
         setIsDragging(true)
         const { snappedValue, fraction } = computeFromPointer(e.clientX, e.clientY)
         setDragFraction(fraction)
         emitInputIfChanged(snappedValue)
      },
      [disabled, computeFromPointer, emitInputIfChanged],
   )

   const handlePointerMove = useCallback(
      (e: TargetedPointerEvent<HTMLDivElement>): void => {
         if (!isDragging || disabled) return
         const { snappedValue, fraction } = computeFromPointer(e.clientX, e.clientY)
         setDragFraction(fraction)
         emitInputIfChanged(snappedValue)
      },
      [isDragging, disabled, computeFromPointer, emitInputIfChanged],
   )

   const finishPointerDrag = useCallback(
      (e: TargetedPointerEvent<HTMLDivElement>): void => {
         if (!isDragging) return
         try {
            if (e.currentTarget.hasPointerCapture(e.pointerId)) {
               e.currentTarget.releasePointerCapture(e.pointerId)
            }
         } catch {
            // Ignore
         }
         const { snappedValue } = computeFromPointer(e.clientX, e.clientY)
         dragRectRef.current = null
         setIsDragging(false)
         setDragFraction(null)
         lastEmittedRef.current = snappedValue
         const { onChange: curOnChange, onInput: curOnInput } = latestRef.current
         if (curOnChange) {
            void curOnChange(snappedValue)
         } else if (curOnInput) {
            curOnInput(snappedValue)
         }
      },
      [isDragging, computeFromPointer],
   )

   const handleDoubleClick = useCallback(
      (e: TargetedMouseEvent<HTMLDivElement>): void => {
         if (disabled || defaultValue === null || defaultValue === undefined) return
         e.preventDefault()
         const { min: curMin, max: curMax, onInput: curOnInput, onChange: curOnChange } = latestRef.current
         const target = Math.min(curMax, Math.max(curMin, Number(defaultValue)))
         lastEmittedRef.current = target
         setDragFraction(null)
         curOnInput?.(target)
         if (curOnChange) void curOnChange(target)
      },
      [disabled, defaultValue],
   )

   const handleKeyDown = useCallback(
      (e: TargetedKeyboardEvent<HTMLDivElement>): void => {
         if (disabled) return
         const cur = latestRef.current
         const keyStep =
            (keyboardStep && keyboardStep > 0 && Number.isFinite(keyboardStep) ? keyboardStep : cur.step > 0 ? cur.step : cur.range / 100) *
            (e.shiftKey ? 5 : 1)
         let target: number
         if (e.key === 'ArrowRight' || e.key === 'ArrowUp') target = cur.clampedValue + keyStep
         else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') target = cur.clampedValue - keyStep
         else if (e.key === 'Home' && defaultValue !== null) target = defaultValue
         else return

         e.preventDefault()
         const next = Math.min(cur.max, Math.max(cur.min, target))
         lastEmittedRef.current = next
         cur.onInput?.(next)
         void cur.onChange?.(next)
      },
      [disabled, defaultValue, keyboardStep],
   )

   const renderInnerContent = (): ComponentChildren => {
      if (centerContent !== null) return centerContent
      return (
         <>
            {leftContent !== null && <span className="ui-pill-left">{leftContent}</span>}
            {rightContent !== null && <span className="ui-pill-right">{rightContent}</span>}
         </>
      )
   }

   const rootClasses = [
      'ui-pill',
      isVertical ? 'ui-pill--vertical' : '',
      isDragging ? 'ui-pill--dragging' : '',
      disabled ? 'ui-pill--disabled' : '',
      activeFraction <= 0 ? 'ui-pill--empty' : '',
      className,
   ]
      .filter(Boolean)
      .join(' ')

   const defaultFraction =
      snapToDefault && defaultValue !== null && defaultValue !== undefined && range > 0 && defaultValue > min && defaultValue < max
         ? (defaultValue - min) / range
         : null

   return (
      <div
         ref={rootRef}
         role="slider"
         tabIndex={disabled ? -1 : 0}
         aria-label={ariaLabel}
         aria-orientation={orientation}
         aria-valuemin={min}
         aria-valuemax={max}
         aria-valuenow={clampedValue}
         aria-valuetext={ariaValueText}
         aria-disabled={disabled}
         className={`${rootClasses} ${defaultFraction !== null ? 'ui-pill--has-default' : ''}`.trim()}
         style={{
            '--fill-pct': `${fillPercent}%`,
            ...(defaultFraction !== null ? { '--default-pct': `${(defaultFraction * 100).toFixed(2)}%` } : {}),
         }}
         title={title}
         data-tooltip={title || undefined}
         onPointerDown={handlePointerDown}
         onPointerMove={handlePointerMove}
         onPointerUp={finishPointerDrag}
         onPointerCancel={finishPointerDrag}
         onDblClick={handleDoubleClick}
         onKeyDown={handleKeyDown}
         onWheel={onWheel}
      >
         <PillTrack
            trackRef={trackRef}
            contentClass={centerContent !== null ? 'ui-pill-content--centered' : ''}
            renderContent={renderInnerContent}
            handle
         />
      </div>
   )
}
