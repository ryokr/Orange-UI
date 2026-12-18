import type { JSX } from 'preact'
import { IconNext, IconPause, IconPlay, IconPrevious } from './Icons.js'

export interface PlaybackControlsProps {
   label: string
   playing: boolean
   onToggle: () => void
   onPrevious?: () => void
   onNext?: () => void
}

export function PlaybackControls({ label, playing, onToggle, onPrevious, onNext }: PlaybackControlsProps): JSX.Element {
   const action = playing ? 'Pause' : 'Play'
   return (
      <fieldset className="ui-playback" aria-label={label}>
         <button type="button" className="ui-playback-button" aria-label="Previous" title="Previous" disabled={!onPrevious} onClick={onPrevious}>
            <IconPrevious width={18} height={18} />
         </button>
         <button type="button" className="ui-playback-button ui-playback-button--primary" aria-label={action} title={action} onClick={onToggle}>
            {playing ? <IconPause width={20} height={20} /> : <IconPlay width={20} height={20} />}
         </button>
         <button type="button" className="ui-playback-button" aria-label="Next" title="Next" disabled={!onNext} onClick={onNext}>
            <IconNext width={18} height={18} />
         </button>
      </fieldset>
   )
}
