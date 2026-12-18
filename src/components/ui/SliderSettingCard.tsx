import type { JSX, TargetedEvent, TargetedFocusEvent, TargetedKeyboardEvent, TargetedWheelEvent } from 'preact'
import { useState } from 'preact/hooks'
import { isAdjustmentWheel } from '../../utils/wheel.js'
import { FluentToggle } from './FluentToggle.js'
import { PILL_SLIDER_RESET_HINT, PillSlider } from './PillSlider.js'

export interface SliderSettingCardProps {
   label: string
   min: number
   max: number
   step?: number
   defaultValue?: number
   unit?: string
   value: number
   enabled?: boolean
   onToggle: () => void
   onChange: (value: number) => void
}

export function SliderSettingCard({
   label,
   min,
   max,
   step = 1,
   defaultValue = 0,
   unit = '%',
   value,
   enabled = true,
   onToggle,
   onChange,
}: SliderSettingCardProps): JSX.Element {
   const numericValue = typeof value === 'number' ? value : 0
   const clampedValue = Math.min(max, Math.max(min, numericValue))
   const [previewValue, setPreviewValue] = useState<number | null>(null)
   const [draft, setDraft] = useState<string | null>(null)
   const textValue = draft ?? String(clampedValue)
   const disabled = !enabled

   const commitSlider = (num: number): void => {
      setPreviewValue(null)
      setDraft(null)
      if (num !== clampedValue) onChange(num)
   }

   const handleInputChange = (e: TargetedEvent<HTMLInputElement, Event>): void => {
      setDraft(e.currentTarget.value)
   }

   const handleBlur = (event: TargetedFocusEvent<HTMLInputElement>): void => {
      const parsed = Number.parseInt(event.currentTarget.value, 10)
      const valid = Number.isNaN(parsed) ? defaultValue : Math.min(max, Math.max(min, parsed))
      setDraft(null)
      if (valid !== clampedValue) onChange(valid)
   }

   const handleKeyDown = (e: TargetedKeyboardEvent<HTMLInputElement>): void => {
      const keyStep = step * (e.shiftKey ? 5 : 1)
      if (e.key === 'Enter' || e.key === 'Escape') {
         e.currentTarget.blur()
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
         e.preventDefault()
         const current = Number.parseInt(textValue, 10) || 0
         const next = e.key === 'ArrowUp' ? Math.min(max, current + keyStep) : Math.max(min, current - keyStep)
         setDraft(String(next))
         onChange(next)
      }
   }

   const handleInputWheel = (e: TargetedWheelEvent<HTMLInputElement>): void => {
      if (disabled || !isAdjustmentWheel(e)) return
      const dir = e.deltaY < 0 ? 1 : -1
      const mult = e.shiftKey ? 5 : 1
      const current = Number.parseInt(textValue, 10) || 0
      const next = Math.min(max, Math.max(min, current + dir * step * mult))
      if (next !== current) {
         e.preventDefault()
         if (draft !== null) setDraft(String(next))
         onChange(next)
      }
   }

   return (
      <div className="ui-slider-row">
         <PillSlider
            className="ui-pill--setting"
            min={min}
            max={max}
            step={step}
            defaultValue={defaultValue}
            wheelStep={step}
            disabled={disabled}
            value={previewValue ?? clampedValue}
            ariaLabel={label}
            leftContent={label}
            title={`${PILL_SLIDER_RESET_HINT} (${defaultValue} ${unit})`}
            onInput={setPreviewValue}
            onChange={commitSlider}
         />

         <div className={`ui-slider-input ${disabled ? 'ui-slider-input--disabled' : ''}`}>
            <FluentToggle
               checked={enabled}
               size="compact"
               ariaLabel={`Enable ${label}`}
               title={enabled ? `${label}: ON` : `${label}: OFF`}
               onToggle={onToggle}
            />
            <input
               type="text"
               aria-label={`${label} value in ${unit}`}
               inputMode="numeric"
               className="ui-slider-field"
               disabled={disabled}
               value={previewValue ?? textValue}
               title="Type or scroll to adjust (Shift for 5× step)"
               onFocus={(e: TargetedFocusEvent<HTMLInputElement>) => {
                  setDraft(e.currentTarget.value)
                  e.currentTarget.select()
               }}
               onInput={handleInputChange}
               onBlur={handleBlur}
               onKeyDown={handleKeyDown}
               onWheel={handleInputWheel}
            />
            <span className="ui-slider-unit" aria-hidden="true">
               {unit}
            </span>
         </div>
      </div>
   )
}
