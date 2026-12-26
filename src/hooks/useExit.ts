import { useLayoutEffect, useRef, useState } from 'preact/hooks'

// Keep the last visible content mounted during dismissal. A reopen cancels cleanup.
export function useExit<T>(current: T | null) {
   const last = useRef(current)
   const [, refresh] = useState(0)
   const visible = current !== null
   useLayoutEffect(() => {
      if (visible || last.current === null) return
      const finish = () => {
         last.current = null
         refresh((n) => n + 1)
      }
      if (document.body.classList.contains('reduce-motion') || matchMedia('(prefers-reduced-motion: reduce)').matches) {
         finish()
         return
      }
      const timer = window.setTimeout(finish, 170)
      return () => clearTimeout(timer)
   }, [visible])
   if (visible) last.current = current
   return { value: current ?? last.current, exiting: !visible && last.current !== null }
}
