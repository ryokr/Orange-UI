import type { JSX } from 'preact'
import { Icon, IconNext, IconPause, IconPlay, IconPrevious, PATHS } from './Icon.js'

export interface PlaybackControlsProps {
   label: string
   playing: boolean
   disabled?: boolean
   onToggle: () => void
   onPrevious?: () => void
   onNext?: () => void
   onBackTen?: () => void
   onForwardThirty?: () => void
}

export function PlaybackControls({
   label,
   playing,
   disabled,
   onToggle,
   onPrevious,
   onNext,
   onBackTen,
   onForwardThirty,
}: PlaybackControlsProps): JSX.Element {
   const action = playing ? 'Pause' : 'Play'
   return (
      <fieldset className="playback" aria-label={label}>
         <button type="button" className="playback-btn" aria-label="Previous" title="Previous" disabled={!onPrevious} onClick={onPrevious}>
            <IconPrevious width={18} height={18} />
         </button>
         {onBackTen && (
            <button
               type="button"
               className="playback-btn skip-step"
               aria-label="Back 10 seconds"
               title="Back 10 seconds"
               disabled={disabled}
               onClick={onBackTen}
            >
               <Icon path={PATHS.rewindTen} width={20} height={20} />
            </button>
         )}
         <button
            type="button"
            className="playback-btn playback-btn--primary"
            aria-label={action}
            title={action}
            onClick={onToggle}
            disabled={disabled}
         >
            {playing ? <IconPause width={20} height={20} /> : <IconPlay width={20} height={20} />}
         </button>
         {onForwardThirty && (
            <button
               type="button"
               className="playback-btn skip-step"
               aria-label="Forward 30 seconds"
               title="Forward 30 seconds"
               disabled={disabled}
               onClick={onForwardThirty}
            >
               <Icon path={PATHS.forwardThirty} width={20} height={20} />
            </button>
         )}
         <button type="button" className="playback-btn" aria-label="Next" title="Next" disabled={!onNext} onClick={onNext}>
            <IconNext width={18} height={18} />
         </button>
      </fieldset>
   )
}
