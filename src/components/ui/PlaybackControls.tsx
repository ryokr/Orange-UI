import type { JSX } from 'preact'
import { FluentIcon } from './FluentIcon.js'
import { IconNext, IconPause, IconPlay, IconPrevious, PATHS } from './Icons.js'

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
      <fieldset className="ui-playback" aria-label={label}>
         <button
            type="button"
            className="ui-playback-button"
            aria-label="Previous"
            title="Previous"
            disabled={disabled || !onPrevious}
            onClick={onPrevious}
         >
            <IconPrevious width={18} height={18} />
         </button>
         {onBackTen && (
            <button
               type="button"
               className="ui-playback-button"
               aria-label="Back 10 seconds"
               title="Back 10 seconds"
               disabled={disabled}
               onClick={onBackTen}
            >
               <FluentIcon path={PATHS.rewindTen} width={20} height={20} />
            </button>
         )}
         <button
            type="button"
            className="ui-playback-button ui-playback-button--primary"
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
               className="ui-playback-button"
               aria-label="Forward 30 seconds"
               title="Forward 30 seconds"
               disabled={disabled}
               onClick={onForwardThirty}
            >
               <FluentIcon path={PATHS.forwardThirty} width={20} height={20} />
            </button>
         )}
         <button
            type="button"
            className="ui-playback-button"
            aria-label="Next"
            title="Next"
            disabled={disabled || !onNext}
            onClick={onNext}
         >
            <IconNext width={18} height={18} />
         </button>
      </fieldset>
   )
}
