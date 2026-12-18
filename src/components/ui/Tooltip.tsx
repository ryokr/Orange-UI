import type { JSX } from 'preact'
import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks'
import {
   computeTooltipPosition,
   type RichTooltipData,
   readTooltipData,
   resolveTooltipTarget,
   richTooltipAttrs,
   stripAllTitles,
   stripElementTitle,
   TOOLTIP_GRACE_PERIOD_MS,
   TOOLTIP_WARMUP_DELAY_MS,
   type TooltipAlign,
   type TooltipRect,
   type TooltipSide,
} from '../../utils/tooltip.js'

export { type RichTooltipData, richTooltipAttrs, stripAllTitles, type TooltipAlign }

interface TooltipState extends RichTooltipData {
   rect: DOMRect
   pointerX: number
   pointerY: number
   isTransitioning: boolean
}

interface TooltipCoords {
   left: number
   top: number
   originX?: number
   originY?: number
   width?: number
   height?: number
   ready: boolean
   glide: boolean
}

function renderTooltipBody(tipData: TooltipState): JSX.Element {
   const hasRich = Boolean(tipData.image || tipData.badge || tipData.description)
   return (
      <div className={`ui-tooltip-inner ${hasRich ? 'ui-tooltip-inner--rich' : ''}`}>
         {!hasRich ? (
            <span className="ui-tooltip-text">{tipData.title}</span>
         ) : (
            <div className="ui-tooltip-card">
               {tipData.image && <img className="ui-tooltip-preview" src={tipData.image} alt="" />}
               <div className="ui-tooltip-header">
                  <span className="ui-tooltip-title">{tipData.title}</span>
                  {tipData.badge && <span className="ui-tooltip-badge">{tipData.badge}</span>}
               </div>
               {tipData.description && <div className="ui-tooltip-description">{tipData.description}</div>}
            </div>
         )}
      </div>
   )
}

export const Tooltip = (): JSX.Element | null => {
   const [tip, setTip] = useState<TooltipState | null>(null)
   const [closing, setClosing] = useState(false)
   const [coords, setCoords] = useState<TooltipCoords>({ left: 0, top: 0, ready: false, glide: false })
   const tooltipRef = useRef<HTMLDivElement>(null)
   const contentRef = useRef<HTMLDivElement>(null)
   const shellElRef = useRef<Element | null>(null)
   const activeElRef = useRef<Element | null>(null)
   const tipRef = useRef<TooltipState | null>(null)
   tipRef.current = tip
   const pointerRef = useRef<{ x: number; y: number }>({ x: -9999, y: -9999 })
   const wasVisibleRef = useRef<boolean>(false)
   const lastSideRef = useRef<TooltipSide | null>(null)
   const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
   const warmupTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

   useEffect(() => {
      stripAllTitles()
      const titleObserver = new MutationObserver((mutations) => {
         const tipEl = tooltipRef.current
         for (const mutation of mutations) {
            if (tipEl?.contains(mutation.target)) continue
            if (mutation.type === 'attributes' && mutation.attributeName === 'title') {
               const el = mutation.target as Element
               if (el.hasAttribute('title')) stripElementTitle(el)
            } else if (mutation.type === 'childList') {
               for (const node of mutation.addedNodes) {
                  if (node instanceof Element && !tipEl?.contains(node)) {
                     stripElementTitle(node)
                     if (node.firstElementChild) stripAllTitles(node)
                  }
               }
            }
         }
      })

      titleObserver.observe(document.getElementById('app') ?? document.body, {
         attributes: true,
         attributeFilter: ['title'],
         childList: true,
         subtree: true,
      })

      return () => titleObserver.disconnect()
   }, [])

   useEffect(() => {
      const trackPointer = (event: PointerEvent) => {
         pointerRef.current.x = event.clientX
         pointerRef.current.y = event.clientY
      }
      const stopWarmup = () => {
         if (warmupTimerRef.current === null) return
         clearTimeout(warmupTimerRef.current)
         warmupTimerRef.current = null
         window.removeEventListener('pointermove', trackPointer)
      }
      const clearTimers = (): void => {
         if (hideTimerRef.current !== null) {
            clearTimeout(hideTimerRef.current)
            hideTimerRef.current = null
         }
         stopWarmup()
      }

      let exitTimer: ReturnType<typeof setTimeout> | undefined

      const hideTooltip = (): void => {
         clearTimers()
         activeElRef.current = null
         wasVisibleRef.current = false
         lastSideRef.current = null
         if (!tipRef.current || exitTimer !== undefined) return
         const finish = () => {
            exitTimer = undefined
            setTip(null)
            setClosing(false)
            setCoords({ left: 0, top: 0, ready: false, glide: false })
         }
         if (document.body.classList.contains('reduce-motion') || matchMedia('(prefers-reduced-motion: reduce)').matches) {
            finish()
         } else {
            setClosing(true)
            exitTimer = setTimeout(finish, 140)
         }
      }

      const commitTarget = (target: Element, pointerX: number, pointerY: number): void => {
         const data = readTooltipData(target)
         if (!data) {
            hideTooltip()
            return
         }
         clearTimeout(exitTimer)
         exitTimer = undefined
         setClosing(false)
         const rect = target.getBoundingClientRect()
         const isTransitioning = wasVisibleRef.current
         wasVisibleRef.current = true
         if (!isTransitioning) {
            setCoords((c) => (c.ready || c.glide ? { ...c, ready: false, glide: false } : c))
         }
         setTip({ ...data, rect, pointerX, pointerY, isTransitioning })
      }

      const showForTarget = (target: Element, pointerX: number, pointerY: number): void => {
         clearTimers()
         if (wasVisibleRef.current) {
            commitTarget(target, pointerX, pointerY)
         } else {
            window.addEventListener('pointermove', trackPointer, { passive: true })
            warmupTimerRef.current = setTimeout(() => {
               stopWarmup()
               if (activeElRef.current === target && target.isConnected) {
                  commitTarget(target, pointerRef.current.x, pointerRef.current.y)
               }
            }, TOOLTIP_WARMUP_DELAY_MS)
         }
      }

      const handlePointerOver = (e: PointerEvent): void => {
         pointerRef.current = { x: e.clientX, y: e.clientY }
         const target = resolveTooltipTarget(e.target)
         if (target === activeElRef.current) {
            if (hideTimerRef.current !== null) {
               clearTimeout(hideTimerRef.current)
               hideTimerRef.current = null
            }
            if (target && !tipRef.current && warmupTimerRef.current === null) {
               showForTarget(target, e.clientX, e.clientY)
            }
            return
         }
         if (!target) {
            stopWarmup()
            if (wasVisibleRef.current && hideTimerRef.current === null) {
               hideTimerRef.current = setTimeout(hideTooltip, TOOLTIP_GRACE_PERIOD_MS)
            }
            return
         }
         activeElRef.current = target
         showForTarget(target, e.clientX, e.clientY)
      }

      const handlePointerOut = (e: PointerEvent): void => {
         if (!activeElRef.current) return
         if (!resolveTooltipTarget(e.relatedTarget)) {
            clearTimers()
            if (wasVisibleRef.current) {
               hideTimerRef.current = setTimeout(hideTooltip, TOOLTIP_GRACE_PERIOD_MS)
            } else {
               hideTooltip()
            }
         }
      }

      const focusTarget = (event: FocusEvent): void => {
         if (!(event.target instanceof Element) || !event.target.matches(':focus-visible')) return
         const target = resolveTooltipTarget(event.target)
         if (!target) return
         const rect = target.getBoundingClientRect()
         activeElRef.current = target
         pointerRef.current = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
         showForTarget(target, pointerRef.current.x, pointerRef.current.y)
      }
      window.addEventListener('focusin', focusTarget)
      window.addEventListener('focusout', hideTooltip)
      window.addEventListener('pointerover', handlePointerOver, { passive: true })
      window.addEventListener('pointerout', handlePointerOut, { passive: true })
      window.addEventListener('pointerdown', hideTooltip, { passive: true, capture: true })
      window.addEventListener('wheel', hideTooltip, { passive: true, capture: true })
      window.addEventListener('keydown', hideTooltip, { passive: true, capture: true })
      window.addEventListener('blur', hideTooltip)
      window.addEventListener('resize', hideTooltip, { passive: true })

      return () => {
         clearTimeout(exitTimer)
         clearTimers()
         window.removeEventListener('focusin', focusTarget)
         window.removeEventListener('focusout', hideTooltip)
         window.removeEventListener('pointerover', handlePointerOver)
         window.removeEventListener('pointerout', handlePointerOut)
         window.removeEventListener('pointerdown', hideTooltip, { capture: true })
         window.removeEventListener('wheel', hideTooltip, { capture: true })
         window.removeEventListener('keydown', hideTooltip, { capture: true })
         window.removeEventListener('blur', hideTooltip)
         window.removeEventListener('resize', hideTooltip)
      }
   }, [])

   useLayoutEffect(() => {
      if (!tip || !tooltipRef.current) return
      const contentEl = contentRef.current
      if (!shellElRef.current?.isConnected) {
         shellElRef.current = document.querySelector('.shell')
      }
      const shellRect = shellElRef.current?.getBoundingClientRect()
      const viewportRect: TooltipRect = shellRect || {
         left: 0,
         top: 0,
         right: window.innerWidth,
         bottom: window.innerHeight,
         width: window.innerWidth,
         height: window.innerHeight,
      }

      const scale = Number.parseFloat(getComputedStyle(document.documentElement).zoom) || 1
      const measured = contentEl ?? tooltipRef.current
      const tipW = Math.max(measured.scrollWidth, measured.offsetWidth) + 2
      const tipH = Math.max(measured.scrollHeight, measured.offsetHeight) + 2
      const { left, top, side } = computeTooltipPosition(
         tip.rect,
         tipW * scale,
         tipH * scale,
         tip.pointerX,
         lastSideRef.current,
         tip.isTransitioning,
         tip.align,
         viewportRect,
      )
      lastSideRef.current = side
      // Place the collapsed 2px box on the facing edge of the final, viewport-clamped tooltip.
      const spanX = Math.max(0, tipW - 2)
      const spanY = Math.max(0, tipH - 2)
      const pointerOffsetX = Math.max(0, Math.min(spanX, (tip.pointerX - left) / scale - 1))
      const pointerOffsetY = Math.max(0, Math.min(spanY, (tip.pointerY - top) / scale - 1))
      const originX = left / scale + (side === 'right' ? 0 : side === 'left' ? spanX : pointerOffsetX)
      const originY = top / scale + (side === 'below' ? 0 : side === 'above' ? spanY : pointerOffsetY)
      if (!tip.isTransitioning) {
         const shell = tooltipRef.current
         shell.style.setProperty('--tooltip-origin-x', `${originX}px`)
         shell.style.setProperty('--tooltip-origin-y', `${originY}px`)
         // Establish the collapsed box at its measured anchor before enabling transitions.
         shell.getBoundingClientRect()
      }
      setCoords({
         left: left / scale,
         top: top / scale,
         originX,
         originY,
         width: tipW,
         height: tipH,
         ready: true,
         glide: tip.isTransitioning,
      })
   }, [tip])

   if (!tip) return null
   const hasRichContent = Boolean(tip.image || tip.badge || tip.description)

   return (
      <div
         ref={tooltipRef}
         role="tooltip"
         data-measuring={coords.ready ? undefined : true}
         aria-hidden={closing || undefined}
         className={`ui-tooltip ${hasRichContent ? 'ui-tooltip--rich' : ''} ${coords.glide && !closing ? 'ui-tooltip--gliding' : ''} ${coords.ready && !closing ? 'ui-tooltip--visible' : ''}`}
         style={{
            '--tooltip-left': `${coords.left}px`,
            '--tooltip-top': `${coords.top}px`,
            '--tooltip-origin-x': `${coords.originX ?? coords.left}px`,
            '--tooltip-origin-y': `${coords.originY ?? coords.top}px`,
            '--tooltip-width': coords.ready && coords.width ? `${coords.width}px` : undefined,
            '--tooltip-height': coords.ready && coords.height ? `${coords.height}px` : undefined,
         }}
      >
         <div ref={contentRef} className="ui-tooltip-content">
            {renderTooltipBody(tip)}
         </div>
      </div>
   )
}
