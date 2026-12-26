import type { JSX } from 'preact'
import { useExit } from '../hooks/useExit.js'
import { useDesktop } from './Host.js'

export interface ToastProps {
   message?: string | null
}

export const Toast = ({ message: input }: ToastProps): JSX.Element | null => {
   const { toast } = useDesktop()
   const message = input === undefined ? toast?.() : input
   const { value, exiting } = useExit(message || null)
   if (!value) return null
   return (
      <div className="toast" role="status" data-exiting={exiting}>
         {value}
      </div>
   )
}
