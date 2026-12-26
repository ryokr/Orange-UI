import type { ComponentChildren, JSX, TargetedMouseEvent } from 'preact'

export type ButtonVariant = 'default' | 'primary' | 'highlight' | 'danger'
export type ButtonShape = 'default' | 'circle-sm' | 'circle-lg'

export interface ButtonProps extends Omit<JSX.IntrinsicElements['button'], 'class' | 'shape'> {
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
   ...props
}: ButtonProps): JSX.Element => {
   const classes = [
      'ui-btn',
      variant !== 'default' ? `ui-btn--${variant}` : '',
      shape !== 'default' ? `ui-btn--${shape}` : '',
      disabled ? 'ui-btn--disabled' : '',
      className,
   ]
      .filter(Boolean)
      .join(' ')

   return (
      <button
         {...props}
         onPointerEnter={(event) => {
            props.onPointerEnter?.(event)
            if (!disabled) onIntent?.()
         }}
         onFocus={(event) => {
            props.onFocus?.(event)
            if (!disabled) onIntent?.()
         }}
         type={type}
         className={classes}
         disabled={disabled}
         aria-pressed={ariaPressed ?? props['aria-pressed']}
         title={title}
         aria-label={ariaLabel ?? props['aria-label']}
         onClick={onClick}
      >
         {children}
      </button>
   )
}
