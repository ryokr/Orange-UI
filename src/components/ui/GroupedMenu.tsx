import { useId, useLayoutEffect, useRef, useState } from 'preact/hooks'
import { FluentIcon } from './FluentIcon.js'
import { PATHS } from './Icons.js'

export interface GroupedMenuItem {
   id: string
   label: string
   icon?: keyof typeof PATHS
   hint?: string
   checked?: boolean
   disabled?: boolean
   keepOpen?: boolean
   variant?: 'default' | 'danger'
   onSelect: () => void
}
export interface GroupedMenuSection {
   id: string
   label?: string
   items: readonly GroupedMenuItem[]
}
export interface GroupedMenuProps {
   label: string
   sections: readonly GroupedMenuSection[]
   header?: { title: string; subtitle?: string }
}

export function GroupedMenu({ label, sections, header }: GroupedMenuProps) {
   const id = useId()
   const trigger = useRef<HTMLButtonElement>(null)
   const panel = useRef<HTMLDivElement>(null)
   const [open, setOpen] = useState(false)
   const last = useRef(false)
   const groups = sections.filter((group) => group.items.length)
   const enabled = () => Array.from(panel.current?.querySelectorAll<HTMLButtonElement>('button:enabled') ?? [])
   const disabled = !groups.some((group) => group.items.some((item) => !item.disabled))
   function close() {
      panel.current?.hidePopover()
      trigger.current?.focus({ preventScroll: true })
   }
   useLayoutEffect(() => {
      const menu = panel.current
      const button = trigger.current
      if (!menu || !button) return
      function position() {
         if (!menu || !button || !menu.matches(':popover-open')) return
         const box = button.getBoundingClientRect()
         const gap = 8
         const top = box.top - gap * 2
         const bottom = window.innerHeight - box.bottom - gap * 2
         const above = bottom < menu.scrollHeight && top > bottom
         menu.style.maxHeight = Math.max(48, above ? top : bottom) + 'px'
         menu.style.left = Math.max(gap, Math.min(box.left, window.innerWidth - menu.offsetWidth - gap)) + 'px'
         menu.style.top = Math.max(gap, above ? box.top - gap - menu.offsetHeight : box.bottom + gap) + 'px'
      }
      const observer = new ResizeObserver(position)
      function stopTracking() {
         observer.disconnect()
         window.removeEventListener('resize', position)
         window.removeEventListener('scroll', position, true)
      }
      function toggle() {
         const visible = !!menu?.matches(':popover-open')
         setOpen(visible)
         if (!visible) return stopTracking()
         position()
         if (button && menu) {
            observer.observe(button)
            observer.observe(menu)
         }
         window.addEventListener('resize', position)
         window.addEventListener('scroll', position, true)
         enabled()
            .at(last.current ? -1 : 0)
            ?.focus({ preventScroll: true })
         last.current = false
      }
      menu.addEventListener('toggle', toggle)
      return () => {
         menu.removeEventListener('toggle', toggle)
         stopTracking()
      }
   }, [])
   useLayoutEffect(() => {
      if (disabled && open) panel.current?.hidePopover()
   }, [disabled, open])
   return (
      <>
         <button
            ref={trigger}
            type="button"
            className="ui-btn"
            disabled={disabled}
            popovertarget={id}
            aria-controls={id}
            aria-haspopup="menu"
            aria-expanded={open}
            onKeyDown={(event) => {
               if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
               event.preventDefault()
               last.current = event.key === 'ArrowUp'
               panel.current?.showPopover()
            }}
         >
            {label}
            <FluentIcon path={PATHS.chevronDown} width={14} height={14} />
         </button>
         <div
            ref={panel}
            id={id}
            className="ui-grouped-menu"
            role="menu"
            popover="auto"
            aria-label={label}
            onKeyDown={(event) => {
               if (event.key === 'Tab') {
                  close()
                  return
               }
               if (event.key === 'Escape') {
                  event.preventDefault()
                  event.stopPropagation()
                  close()
                  return
               }
               const items = enabled()
               const index = items.indexOf(document.activeElement as HTMLButtonElement)
               const target =
                  event.key === 'Home'
                     ? 0
                     : event.key === 'End'
                       ? items.length - 1
                       : event.key === 'ArrowDown'
                         ? (index + 1) % items.length
                         : event.key === 'ArrowUp'
                           ? (index + items.length - 1) % items.length
                           : undefined
               if (target === undefined) return
               event.preventDefault()
               items[target]?.focus()
            }}
         >
            {header && (
               <div role="presentation" className="ui-menu-header">
                  <strong>{header.title}</strong>
                  <small>{header.subtitle}</small>
               </div>
            )}
            {groups.map((group) => (
               <fieldset aria-label={group.label} key={group.id}>
                  {group.label && <small aria-hidden="true">{group.label}</small>}
                  {group.items.map((item) => (
                     <button
                        type="button"
                        tabIndex={-1}
                        key={item.id}
                        disabled={item.disabled}
                        {...(item.checked === undefined
                           ? { role: 'menuitem' as const }
                           : { role: 'menuitemcheckbox' as const, 'aria-checked': item.checked })}
                        data-variant={item.variant}
                        onClick={() => {
                           if (!item.keepOpen) close()
                           item.onSelect()
                        }}
                     >
                        <span>
                           {item.checked ? (
                              <FluentIcon path={PATHS.checkmark} />
                           ) : item.icon ? (
                              <FluentIcon path={PATHS[item.icon]} />
                           ) : null}
                        </span>
                        <span>{item.label}</span>
                        {item.hint && <small>{item.hint}</small>}
                     </button>
                  ))}
               </fieldset>
            ))}
         </div>
      </>
   )
}
