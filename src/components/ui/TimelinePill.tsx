import type { JSX, TargetedWheelEvent } from 'preact'
import { formatDuration } from '../../utils/formatDuration.js'
import { isAdjustmentWheel } from '../../utils/wheel.js'
import { PillSlider } from './PillSlider.js'

export interface TimelinePillProps {
   label: string
   positionSeconds: number
   durationSeconds: number
   onSeek: (seconds: number) => void
   onPrevious?: () => void
   onNext?: () => void
   orientation?: 'horizontal' | 'vertical'
}

export function TimelinePill({
   label,
   positionSeconds,
   durationSeconds,
   onSeek,
   onPrevious,
   onNext,
   orientation,
}: TimelinePillProps): JSX.Element {
   const duration = Number.isFinite(durationSeconds) ? Math.max(0, durationSeconds) : 0
   const position = Number.isFinite(positionSeconds) ? Math.max(0, Math.min(positionSeconds, duration)) : 0
   const hasTrackScroll = Boolean(onPrevious || onNext)

   const handleWheel = (e: TargetedWheelEvent<HTMLDivElement>): void => {
      if (!hasTrackScroll || !isAdjustmentWheel(e)) return
      if (e.deltaY < 0 && onPrevious) {
         e.preventDefault()
         e.stopPropagation()
         onPrevious()
      } else if (e.deltaY > 0 && onNext) {
         e.preventDefault()
         e.stopPropagation()
         onNext()
      }
   }

   return (
      <PillSlider
         className="ui-pill--progress"
         ariaLabel={label}
         ariaValueText={formatDuration(position) + ' of ' + formatDuration(duration)}
         orientation={orientation}
         value={position}
         min={0}
         max={duration}
         wheelStep={hasTrackScroll ? 0 : 1}
         defaultValue={0}
         disabled={duration === 0}
         leftContent={label}
         rightContent={`${formatDuration(position)} / ${formatDuration(duration)}`}
         onInput={onSeek}
         onWheel={hasTrackScroll ? handleWheel : undefined}
      />
   )
}
