import { PillTrack } from './PillTrack.js'
import type { ComponentChildren as Content } from 'preact'
import { useId, useLayoutEffect, useRef } from 'preact/hooks'
type Box = { children: Content }
export function Stack({ children, gap = 12, row = false }: Box & { gap?: number; row?: boolean }) {
   return (
      <div
         className="ui-stack"
         style={{ gap, flexDirection: row ? 'row' : 'column', flexWrap: row ? 'wrap' : 'nowrap', alignItems: row ? 'center' : 'stretch' }}
      >
         {children}
      </div>
   )
}
export function Card({ title, children, footer }: Box & { title?: string; footer?: Content }) {
   return (
      <section className="ui-surface">
         {title && <h3>{title}</h3>}
         {children}
         {footer && <footer>{footer}</footer>}
      </section>
   )
}
export function Divider() {
   return <hr className="ui-rule" />
}
export function Badge({ children }: Box) {
   return <span className="ui-badge">{children}</span>
}
export function Chip({ label, onRemove }: { label: string; onRemove?: () => void }) {
   return (
      <span className="ui-chip">
         {label}
         {onRemove && (
            <button type="button" aria-label={'Remove ' + label} onClick={onRemove}>
               ×
            </button>
         )}
      </span>
   )
}
export function Stat({ label, value, detail }: { label: string; value: Content; detail?: Content }) {
   return (
      <div className="ui-stat">
         {label}
         <b>{value}</b>
         {detail}
      </div>
   )
}
export function Alert({
   children,
   tone = 'info',
   onDismiss,
}: Box & { tone?: 'info' | 'success' | 'error' | 'warning'; onDismiss?: () => void }) {
   return (
      <div className="ui-alert" data-tone={tone} role={tone === 'error' ? 'alert' : 'status'}>
         <div>{children}</div>
         {onDismiss && (
            <button type="button" aria-label="Dismiss" onClick={onDismiss}>
               ×
            </button>
         )}
      </div>
   )
}
export function Progress({ label, value, max = 100 }: { label: string; value?: number; max?: number }) {
   const trackRef = useRef<HTMLDivElement>(null)
   const limit = Number.isFinite(max) && max > 0 ? max : 100
   const current = value !== undefined && Number.isFinite(value) ? Math.min(limit, Math.max(0, value)) : undefined
   const percent = current === undefined ? undefined : (current / limit) * 100
   return (
      <div
         className="ui-pill ui-pill--progress ui-progress"
         role="progressbar"
         aria-label={label}
         aria-valuemin={0}
         aria-valuemax={limit}
         aria-valuenow={current}
         style={{ '--fill-pct': (percent ?? 35) + '%' }}
      >
         <PillTrack
            trackRef={trackRef}
            renderContent={() => (
               <>
                  <span className="ui-pill-left">{label}</span>
                  <span className="ui-pill-right">{percent === undefined ? '…' : Math.round(percent) + '%'}</span>
               </>
            )}
         />
      </div>
   )
}
export function Spinner({ label = 'Loading' }: { label?: string }) {
   return (
      <span role="status" className="ui-spin">
         {label}
      </span>
   )
}
export function Skeleton({ width = '100%', height = 16 }: { width?: string; height?: number }) {
   return <div aria-hidden="true" className="ui-skeleton" style={{ width, height }} />
}
export function Accordion({
   items,
   multiple = false,
}: {
   items: readonly { id: string; title: string; content: Content }[]
   multiple?: boolean
}) {
   const group = useId()
   return (
      <div className="ui-accordion">
         {items.map((item) => (
            <details key={item.id} name={multiple ? undefined : group}>
               <summary>{item.title}</summary>
               {item.content}
            </details>
         ))}
      </div>
   )
}
export function Drawer({
   title,
   children,
   onDismiss,
   side = 'right',
}: Box & { title: string; onDismiss: () => void; side?: 'left' | 'right' }) {
   const ref = useRef<HTMLDialogElement>(null),
      id = useId()
   useLayoutEffect(() => {
      const el = ref.current
      el?.showModal()
      return () => el?.close()
   }, [])
   return (
      <dialog
         className="ui-drawer"
         data-side={side}
         ref={ref}
         aria-labelledby={id}
         onCancel={(e) => {
            e.preventDefault()
            onDismiss()
         }}
      >
         <div>
            <h2 id={id}>{title}</h2>
            <button type="button" aria-label="Close drawer" onClick={onDismiss}>
               ×
            </button>
         </div>
         {children}
      </dialog>
   )
}
export function Popover({ label, children }: Box & { label: string }) {
   const id = useId()
   return (
      <>
         <button type="button" className="ui-btn" popovertarget={id}>
            {label}
         </button>
         <div id={id} className="ui-pop" popover="auto">
            {children}
         </div>
      </>
   )
}
