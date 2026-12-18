import type { JSX } from 'preact'
import { IconUsers } from './Icons.js'
export function Avatar({ name }: { name: string }): JSX.Element {
   const words = name.trim().split(/\s+/u)
   const initials = [words[0], ...(words.length > 1 ? [words[words.length - 1]] : [])]
      .map((word) => Array.from(word)[0])
      .join('')
      .toLocaleUpperCase()
   return (
      <span className="ui-avatar" role="img" aria-label={name.trim() || 'Unnamed profile'}>
         {initials || <IconUsers />}
      </span>
   )
}
