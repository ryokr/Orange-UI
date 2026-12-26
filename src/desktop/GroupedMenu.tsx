import type { ComponentChildren, JSX } from 'preact'
import { Fragment } from 'preact'
import { createPortal } from 'preact/compat'
import { useLayoutEffect, useRef } from 'preact/hooks'
import { useDesktop } from './Host.js'
import { Icon, PATHS } from './Icon.js'

export type MenuAnchor =
   | {
        kind: 'element'
        element: HTMLElement
        rect: { left: number; top: number; right: number; bottom: number }
     }
   | {
        kind: 'point'
        x: number
        y: number
        actionButton?: HTMLElement | null
     }

export interface GroupedMenuItem {
   id: string
   label: string
   icon?: keyof typeof PATHS
   hint?: string
   chevron?: boolean
   checked?: boolean
   checkedIcon?: keyof typeof PATHS
   variant?: 'default' | 'danger'
   disabled?: boolean
   keepOpen?: boolean
   onSelect: () => void | Promise<void>
}

export interface GroupedMenuSection {
   id: string
   label?: string
   items: readonly GroupedMenuItem[]
}

export interface GroupedMenuProps {
   children?: ComponentChildren
   anchor: MenuAnchor
   ariaLabel: string
   header?: {
      title: string
      subtitle?: string
      media?: ComponentChildren
   }
   submenu?: { id: string; sections: readonly GroupedMenuSection[]; close: () => void }
   parentItem?: HTMLElement
   sections: readonly GroupedMenuSection[]
   emptyText?: string
   focusFirst?: boolean
   onClose: () => void
}

function positionMenu(popover: HTMLElement, anchor: MenuAnchor, parentItem?: HTMLElement): void {
   const zone = popover.parentElement
   if (!zone) return
   const bounds = zone.getBoundingClientRect()
   // DOMRects and pointer coordinates are in viewport pixels. The shell's CSS zoom
   // also applies to the absolute offsets and sizing constraints we write below.
   const scale = bounds.width / Number.parseFloat(getComputedStyle(zone).width)
   if (!Number.isFinite(scale) || scale <= 0) return
   const gap = 6 * scale
   const parent = parentItem?.closest<HTMLElement>('.menu-popover')
   if (parent && parentItem) {
      // Share the available width on compact windows. Keep the parent anchored
      // unless the child would run past the edge of the overlay layer.
      const usable = bounds.width - gap
      const parentLimit = Math.max(usable / 2, usable - 224 * scale)
      parent.style.setProperty('--parent-width', `${parentLimit / scale}px`)
      parent.style.transitionProperty = 'none'
      positionMenu(parent, anchor)
      const rect = parent.getBoundingClientRect()
      const origin = rect.left
      const limit = usable - rect.width
      popover.style.setProperty('--menu-width-limit', `${limit / scale}px`)
      const { width, height } = popover.getBoundingClientRect()
      const left = origin - bounds.left
      const right = bounds.right - origin - rect.width
      const after = right >= width + gap || right >= left
      const shift = Math.max(0, width + gap - (after ? right : left))
      parent.style.left = `${(left + (after ? -shift : shift)) / scale}px`
      const x = after ? origin + rect.width + gap - shift : origin - gap - width + shift
      const y = parentItem.getBoundingClientRect().top - gap
      popover.style.left = `${Math.max(0, Math.min(x - bounds.left, bounds.width - width)) / scale}px`
      popover.style.top = `${Math.max(0, Math.min(y - bounds.top, bounds.height - height)) / scale}px`
      return
   }
   const box =
      anchor.kind === 'point'
         ? { left: anchor.x, right: anchor.x, top: anchor.y, bottom: anchor.y }
         : anchor.element.isConnected
           ? anchor.element.getBoundingClientRect()
           : anchor.rect
   const above = Math.max(0, box.top - bounds.top - gap)
   const below = Math.max(0, bounds.bottom - box.bottom - gap)
   // Row actions line up vertically. Keep that entire column available so
   // another song's menu can be opened without first dismissing this one.
   const actionButton = anchor.kind === 'point' ? anchor.actionButton : anchor.element.matches('.more-trigger') ? anchor.element : null
   const rail = actionButton?.isConnected ? actionButton.getBoundingClientRect() : box
   const left = rail.left - bounds.left - gap
   const right = bounds.right - rail.right - gap
   const sideSpace = Math.max(left, right)
   const besideActions = !!actionButton && sideSpace >= 140 * scale
   popover.style.setProperty('--menu-width-limit', besideActions ? `${sideSpace / scale}px` : '100%')
   const width = popover.getBoundingClientRect().width
   const fitsBeside = left >= width || right >= width
   popover.style.maxHeight = fitsBeside ? '' : `min(100%, ${Math.max(above, below) / scale}px)`
   const height = popover.getBoundingClientRect().height
   let x = anchor.kind === 'point' ? box.left : box.right - width
   let y = box.bottom + gap
   if (besideActions) {
      x = left >= width - 0.1 ? rail.left - gap - width : rail.right + gap
      if (anchor.kind === 'point' && x + width <= rail.left) x = Math.min(x, box.left)
      y = box.top
   } else if (height > below + 0.1) {
      if (height <= above + 0.1 || !fitsBeside) y = box.top - gap - height
      else {
         x = left >= width ? rail.left - gap - width : rail.right + gap
         y = box.top
      }
   }
   const offsetX = Math.max(0, Math.min(x - bounds.left, bounds.width - width))
   const offsetY = Math.max(0, Math.min(y - bounds.top, bounds.height - height))
   popover.style.left = `${offsetX / scale}px`
   popover.style.top = `${offsetY / scale}px`
}

export function GroupedMenu({
   children,
   anchor,
   ariaLabel,
   header,
   submenu,
   parentItem,
   sections,
   emptyText = 'No actions available',
   focusFirst = false,
   onClose,
}: GroupedMenuProps): JSX.Element {
   const { verticalScrollbar } = useDesktop()
   const menuRef = useRef<HTMLDivElement>(null)
   const zone = menuRef.current?.parentElement?.parentElement
   const trigger = submenu ? menuRef.current?.querySelector<HTMLButtonElement>(`[data-submenu="${submenu.id}"]`) : null
   const placementSize = useRef({ width: 0, height: 0 })
   const nonEmptySections = sections.filter((section) => section.items.length > 0)

   const dismiss = (restoreFocus = false) => {
      if (restoreFocus && anchor.kind === 'element' && anchor.element.isConnected) {
         anchor.element.focus({ preventScroll: true })
      }
      onClose()
   }

   useLayoutEffect(() => {
      const popover = menuRef.current?.parentElement
      const zone = popover?.parentElement
      if (!popover || !zone) return
      // Animate only switching targets. A growing menu must move clear of its
      // button in the same frame that the new actions become visible.
      popover.style.removeProperty('transition-property')
      positionMenu(popover, anchor, parentItem)
      placementSize.current = popover.getBoundingClientRect()
      const position = () => {
         if (popover.style.getPropertyValue('--parent-width')) return
         popover.style.transitionProperty = 'none'
         positionMenu(popover, anchor, parentItem)
         placementSize.current = popover.getBoundingClientRect()
      }
      popover.scrollTop = 0
      if (focusFirst)
         (menuRef.current?.querySelector<HTMLElement>('input:checked,button:not(:disabled)') ?? menuRef.current)?.focus({
            preventScroll: true,
         })
      let initialResize = true
      const observer = new ResizeObserver((entries) => {
         const current = popover.getBoundingClientRect()
         if (
            current.width !== placementSize.current.width ||
            current.height !== placementSize.current.height ||
            (entries.some((entry) => entry.target !== popover) && !initialResize)
         )
            position()
         initialResize = false
      })
      observer.observe(zone)
      observer.observe(popover)
      if (parentItem) {
         observer.observe(parentItem)
         const parent = parentItem.closest('.menu-popover')
         if (parent) observer.observe(parent)
      } else if (anchor.kind === 'element') observer.observe(anchor.element)
      const onScroll = (event: Event) => {
         if (
            event.target instanceof Node &&
            !popover.contains(event.target) &&
            (parentItem || !popover.style.getPropertyValue('--parent-width'))
         )
            position()
      }
      window.addEventListener('scroll', onScroll, true)
      return () => {
         observer.disconnect()
         const parent = parentItem?.closest<HTMLElement>('.menu-popover')
         if (parent) {
            parent.style.removeProperty('--parent-width')
            positionMenu(parent, anchor)
         }
         window.removeEventListener('scroll', onScroll, true)
      }
   }, [anchor, focusFirst, parentItem])

   useLayoutEffect(() => {
      const popover = menuRef.current?.parentElement
      if (!popover || popover.style.getPropertyValue('--parent-width')) return
      const size = popover.getBoundingClientRect()
      if (size.width !== placementSize.current.width || size.height !== placementSize.current.height) {
         popover.style.transitionProperty = 'none'
         positionMenu(popover, anchor, parentItem)
         placementSize.current = popover.getBoundingClientRect()
      }
   })

   useLayoutEffect(() => {
      if (parentItem) return
      const onClickOutside = (event: MouseEvent) => {
         const popover = menuRef.current?.parentElement
         if (!popover) return
         if (event.composedPath().includes(popover) || (event.target instanceof Element && event.target.closest('.submenu'))) return
         if (anchor.kind === 'element' && event.target instanceof Node && anchor.element.contains(event.target)) return
         if (event.button === 2) return
         dismiss(false)
      }
      // Item menus stop propagation. A right-click reaching window is unclaimed.
      const onContextMenu = () => dismiss(false)
      const onKeyDownGlobal = (event: KeyboardEvent) => {
         if (event.key === 'Escape') {
            event.preventDefault()
            event.stopPropagation()
            if (submenu) {
               trigger?.focus({ preventScroll: true })
               submenu.close()
            } else dismiss(true)
         }
      }
      const onWindowBlur = () => dismiss(false)
      window.addEventListener('click', onClickOutside)
      window.addEventListener('contextmenu', onContextMenu)
      window.addEventListener('keydown', onKeyDownGlobal, true)
      window.addEventListener('blur', onWindowBlur)
      return () => {
         window.removeEventListener('click', onClickOutside)
         window.removeEventListener('contextmenu', onContextMenu)
         window.removeEventListener('keydown', onKeyDownGlobal, true)
         window.removeEventListener('blur', onWindowBlur)
      }
   }, [anchor, parentItem, submenu, onClose])

   const onKeyDown = (event: KeyboardEvent) => {
      const container = menuRef.current
      if (!container) return
      if (event.key === 'Tab') {
         dismiss(false)
         return
      }
      if (event.key === 'ArrowRight' && event.target instanceof HTMLButtonElement && event.target.hasAttribute('aria-haspopup')) {
         event.preventDefault()
         if (event.target.getAttribute('aria-expanded') !== 'true') event.target.click()
         else zone?.querySelector<HTMLElement>('.submenu .menu')?.focus()
         return
      }
      if (event.key === 'ArrowLeft' && parentItem) {
         event.preventDefault()
         parentItem.click()
         parentItem.focus({ preventScroll: true })
         return
      }
      if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return
      const items = [...container.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')]
      if (!items.length) return
      const current = items.indexOf(document.activeElement as HTMLButtonElement)
      let next = 0
      if (event.key === 'Home') next = 0
      else if (event.key === 'End') next = items.length - 1
      else if (current < 0) next = event.key === 'ArrowUp' ? items.length - 1 : 0
      else next = (current + (event.key === 'ArrowUp' ? -1 : 1) + items.length) % items.length
      event.preventDefault()
      items[next].focus({ preventScroll: true })
   }

   if (children)
      return (
         <div ref={menuRef} role="dialog" aria-label={ariaLabel} className="menu" onKeyDown={onKeyDown}>
            {children}
         </div>
      )

   return (
      <div
         ref={menuRef}
         {...({ focusgroup: 'menu nomemory' } as Record<string, string>)}
         role="menu"
         tabIndex={-1}
         aria-label={ariaLabel}
         className="menu"
         onKeyDown={onKeyDown}
      >
         {header && (
            <div className="menu-header">
               {header.media && <div className="menu-media">{header.media}</div>}
               <div className="menu-copy">
                  <strong title={header.title}>{header.title}</strong>
                  {header.subtitle && <span title={header.subtitle}>{header.subtitle}</span>}
               </div>
            </div>
         )}
         {submenu &&
            zone &&
            trigger &&
            createPortal(
               <div className="menu-popover submenu" ref={verticalScrollbar}>
                  <GroupedMenu
                     anchor={anchor}
                     parentItem={trigger}
                     ariaLabel={trigger.textContent || submenu.id}
                     sections={submenu.sections}
                     focusFirst
                     onClose={onClose}
                  />
               </div>,
               zone,
            )}
         {nonEmptySections.length === 0 ? (
            <div className="menu-empty">{emptyText}</div>
         ) : (
            nonEmptySections.map((section, sectionIndex) => (
               <Fragment key={section.id}>
                  {sectionIndex > 0 && <hr className="menu-separator" />}
                  <div className="menu-group">
                     {section.label && <div className="menu-label">{section.label}</div>}
                     {section.items.map((item) => {
                        const content = (
                           <>
                              <span className="menu-icon" aria-hidden="true">
                                 {item.checked && !item.checkedIcon ? (
                                    <Icon path={PATHS.checkmark} width={15} height={15} />
                                 ) : (
                                    item.icon && (
                                       <Icon
                                          path={PATHS[item.checked && item.checkedIcon ? item.checkedIcon : item.icon]}
                                          active={item.checked}
                                          width={16}
                                          height={16}
                                       />
                                    )
                                 )}
                              </span>
                              <span className="menu-text">{item.label}</span>
                              {item.chevron ? (
                                 <span className="menu-hint" aria-hidden="true">
                                    <Icon path={PATHS.chevronRight} width={14} height={14} />
                                 </span>
                              ) : (
                                 item.hint && (
                                    <span className="menu-hint" aria-hidden="true">
                                       {item.hint}
                                    </span>
                                 )
                              )}
                           </>
                        )
                        const className = `menu-item ${item.variant === 'danger' ? 'menu-item--danger' : ''}`
                        const onPointerMove = (event: PointerEvent & { currentTarget: HTMLButtonElement }) => {
                           if (!item.disabled && document.activeElement !== event.currentTarget) {
                              event.currentTarget.focus({ preventScroll: true })
                           }
                        }
                        const onClick = () => {
                           void Promise.resolve(item.onSelect()).finally(() => {
                              if (!item.keepOpen) dismiss(false)
                           })
                        }
                        return item.checked !== undefined ? (
                           <button
                              key={item.id}
                              type="button"
                              role="menuitemcheckbox"
                              aria-checked={item.checked}
                              disabled={item.disabled}
                              className={className}
                              onPointerMove={onPointerMove}
                              onClick={onClick}
                           >
                              {content}
                           </button>
                        ) : (
                           <button
                              key={item.id}
                              type="button"
                              role="menuitem"
                              data-submenu={item.chevron ? item.id : undefined}
                              aria-haspopup={item.chevron ? 'menu' : undefined}
                              aria-expanded={item.chevron ? submenu?.id === item.id : undefined}
                              disabled={item.disabled}
                              className={className}
                              onPointerMove={onPointerMove}
                              onClick={onClick}
                           >
                              {content}
                           </button>
                        )
                     })}
                  </div>
               </Fragment>
            ))
         )}
      </div>
   )
}
