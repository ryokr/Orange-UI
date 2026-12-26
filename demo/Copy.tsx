import { useEffect, useState } from 'preact/hooks'
import { FluentIcon, PATHS } from '@ryokr/orange-ui'
import { showToast } from './theme'
export function Copy({ text, label = 'Copy code' }: { text: string; label?: string }) {
   const [done, set] = useState(false)
   useEffect(() => {
      if (!done) return
      const timer = setTimeout(() => set(false), 1800)
      return () => clearTimeout(timer)
   }, [done])
   return (
      <button
         type="button"
         className="copy"
         aria-label={label}
         onClick={async () => {
            try {
               await navigator.clipboard.writeText(text)
               set(true)
               showToast('Copied to clipboard')
            } catch {
               window.prompt('Copy this text', text)
            }
         }}
      >
         {done ? '✓' : <FluentIcon path={PATHS.copy} width={18} height={18} />}
      </button>
   )
}
