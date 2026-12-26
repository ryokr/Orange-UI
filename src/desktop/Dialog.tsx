import type { ComponentChildren, JSX } from 'preact'
import { useId, useLayoutEffect, useRef } from 'preact/hooks'
import { useDesktop } from './Host.js'
import { IconClose } from './Icon.js'

export interface DialogProps {
   exiting?: boolean
   title: string
   onDismiss: () => void
   children: ComponentChildren
}

/** Mount to open. The caller unmounts the dialog on dismissal. */
export function Dialog({ exiting, title, onDismiss, children }: DialogProps): JSX.Element {
   const { verticalScrollbar, pendingEdits: PendingEdits } = useDesktop()
   const ref = useRef<HTMLDialogElement>(null)
   const titleId = useId()
   useLayoutEffect(() => {
      const dialog = ref.current
      dialog?.showModal()
      const stopScrollbar = verticalScrollbar?.(dialog)
      return () => {
         stopScrollbar?.()
         dialog?.close()
      }
   }, [])
   return (
      <dialog
         ref={ref}
         className="dialog"
         data-exiting={exiting}
         inert={exiting}
         aria-labelledby={titleId}
         onCancel={(event) => {
            event.preventDefault()
            onDismiss()
         }}
      >
         <header className="dialog-header">
            <h2 className="dialog-title" id={titleId}>
               {title}
            </h2>
            <button type="button" className="btn dialog-close" aria-label="Close dialog" onClick={onDismiss}>
               <IconClose />
            </button>
         </header>
         {PendingEdits && <PendingEdits />}
         <div className="dialog-body">{children}</div>
      </dialog>
   )
}
