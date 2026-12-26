import type { ComponentChildren, JSX } from 'preact'
import { useId, useLayoutEffect, useRef } from 'preact/hooks'
import { IconClose } from './Icons.js'

export interface DialogProps {
   exiting?: boolean
   title: string
   onDismiss: () => void
   children: ComponentChildren
}

/** Mount to open. The caller unmounts the dialog on dismissal. */
export function Dialog({ exiting, title, onDismiss, children }: DialogProps): JSX.Element {
   const ref = useRef<HTMLDialogElement>(null)
   const titleId = useId()
   useLayoutEffect(() => {
      const dialog = ref.current
      dialog?.showModal()
      return () => dialog?.close()
   }, [])
   return (
      <dialog
         ref={ref}
         data-exiting={exiting}
         inert={exiting}
         className="ui-dialog"
         aria-labelledby={titleId}
         onCancel={(event) => {
            event.preventDefault()
            if (!exiting) onDismiss()
         }}
      >
         <header className="ui-dialog-header">
            <h2 className="ui-dialog-title" id={titleId}>
               {title}
            </h2>
            <button type="button" className="ui-btn ui-dialog-close" aria-label="Close dialog" onClick={onDismiss}>
               <IconClose />
            </button>
         </header>
         <div className="ui-dialog-body">{children}</div>
      </dialog>
   )
}
