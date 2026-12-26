import type { ComponentChildren, JSX, TargetedMouseEvent } from 'preact'

export type ButtonVariant = 'default' | 'primary' | 'highlight' | 'danger'
export type ButtonShape = 'default' | 'circle-sm' | 'circle-lg'

export interface ButtonProps {
   variant?: ButtonVariant
   shape?: ButtonShape
   disabled?: boolean
   ariaPressed?: boolean
   type?: 'button' | 'submit' | 'reset'
   title?: string
   ariaLabel?: string
   className?: string
   onIntent?: () => void
   onClick?: (e: TargetedMouseEvent<HTMLButtonElement>) => void
   children: ComponentChildren
}

export const Button = ({
   variant = 'default',
   shape = 'default',
   disabled = false,
   ariaPressed,
   type = 'button',
   title,
   ariaLabel,
   className = '',
   onIntent,
   onClick,
   children,
}: ButtonProps): JSX.Element => {
   const classes = [
      'btn',
      variant !== 'default' ? `btn--${variant}` : '',
      shape !== 'default' ? `btn--${shape}` : '',
      disabled ? 'btn--disabled' : '',
      className,
   ]
      .filter(Boolean)
      .join(' ')

   return (
      <button
         type={type}
         className={classes}
         disabled={disabled}
         aria-pressed={ariaPressed}
         title={title}
         aria-label={ariaLabel}
         onPointerEnter={onIntent}
         onFocus={onIntent}
         onClick={onClick}
      >
         {children}
      </button>
   )
}
