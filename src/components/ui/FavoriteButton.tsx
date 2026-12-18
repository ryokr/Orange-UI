import type { JSX } from 'preact'
import { IconHeart } from './Icons.js'

export interface FavoriteButtonProps {
   item: string
   selected: boolean
   onChange: (selected: boolean) => void
}

export function FavoriteButton({ item, selected, onChange }: FavoriteButtonProps): JSX.Element {
   return (
      <button
         type="button"
         className="ui-favorite"
         aria-pressed={selected}
         aria-label={`Favorite ${item}`}
         title={selected ? `Remove ${item} from favorites` : `Add ${item} to favorites`}
         onClick={() => onChange(!selected)}
      >
         <IconHeart filled={selected} />
      </button>
   )
}
