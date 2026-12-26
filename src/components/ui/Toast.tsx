import { useExit } from '../../hooks/useExit.js'
import type { JSX } from 'preact'

export interface ToastProps {
   message?: string | null
}

export const Toast = ({ message }: ToastProps): JSX.Element | null => {
   const { value, exiting } = useExit(message || null)
   if (!value) return null
   return (
      <div className="ui-toast" role="status" data-exiting={exiting}>
         {value}
      </div>
   )
}
