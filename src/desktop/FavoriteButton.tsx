import type { JSX } from 'preact'
import { IconHeart } from './Icon.js'

export interface FavoriteButtonProps {
   item: string
   selected: boolean
   onChange: (selected: boolean) => void
}

export function FavoriteButton({ item, selected, onChange }: FavoriteButtonProps): JSX.Element {
   return (
      <button
         type="button"
         className="favorite"
         aria-pressed={selected}
         aria-label={selected ? `Remove ${item} from Liked Songs` : `Like ${item}`}
         title={selected ? `Remove ${item} from Liked Songs` : `Add ${item} to Liked Songs`}
         onClick={() => onChange(!selected)}
      >
         <IconHeart filled={selected} />
      </button>
   )
}
