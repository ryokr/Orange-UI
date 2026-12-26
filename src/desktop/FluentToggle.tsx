import type { JSX } from 'preact'

export interface FluentToggleProps {
   checked: boolean
   ariaLabel?: string
   title?: string
   size?: 'default' | 'compact'
   onToggle?: () => void
}

export function FluentToggle({ checked, ariaLabel, title, size = 'default', onToggle }: FluentToggleProps): JSX.Element {
   const className = ['toggle', checked ? 'toggle--on' : '', size === 'compact' ? 'toggle--compact' : ''].filter(Boolean).join(' ')
   const thumb = <span className="toggle-thumb" />
   if (!onToggle)
      return (
         <span aria-hidden="true" className={className}>
            {thumb}
         </span>
      )
   return (
      <button
         type="button"
         role="switch"
         aria-checked={checked}
         aria-label={ariaLabel}
         title={title}
         className={className}
         onClick={onToggle}
      >
         {thumb}
      </button>
   )
}
