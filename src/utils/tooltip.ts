export const TOOLTIP_VIEWPORT_PAD = 6
export const TOOLTIP_WARMUP_DELAY_MS = 140
export const TOOLTIP_GRACE_PERIOD_MS = 100

export type TooltipAlign = 'left' | 'center' | 'right'
export type TooltipSide = 'above' | 'below' | 'left' | 'right'

export interface RichTooltipData {
   title: string
   image?: string
   badge?: string
   description?: string
   align?: TooltipAlign
}

export interface TooltipRect {
   left: number
   right: number
   top: number
   bottom: number
   width: number
   height: number
}

export function richTooltipAttrs(data: RichTooltipData): Record<string, string> {
   const attrs: Record<string, string> = {
      'data-tooltip': data.title,
      'data-tooltip-title': data.title,
   }
   if (data.image) attrs['data-tooltip-image'] = data.image
   if (data.badge) attrs['data-tooltip-badge'] = data.badge
   if (data.description) attrs['data-tooltip-desc'] = data.description
   if (data.align) attrs['data-tooltip-align'] = data.align
   return attrs
}

export function readTooltipData(el: Element): RichTooltipData | null {
   const title = el.getAttribute('data-tooltip-title') || el.getAttribute('data-tooltip') || ''
   if (!title.trim()) return null

   const badge = el.getAttribute('data-tooltip-badge') || undefined
   const description = el.getAttribute('data-tooltip-desc') || undefined
   const alignAttr = el.getAttribute('data-tooltip-align')
   const align: TooltipAlign = alignAttr === 'left' || alignAttr === 'right' || alignAttr === 'center' ? alignAttr : 'center'

   return { title, badge, description, align, image: el.getAttribute('data-tooltip-image') || undefined }
}

export function stripElementTitle(el: Element): void {
   const rawTitle = el.getAttribute('title')
   if (rawTitle !== null) {
      if (rawTitle.trim()) {
         el.setAttribute('data-tooltip', rawTitle)
      }
      el.removeAttribute('title')
   }
}

export function stripAllTitles(root: ParentNode = document): void {
   const elements = root.querySelectorAll('[title]')
   for (let i = 0; i < elements.length; i++) {
      stripElementTitle(elements[i])
   }
}

export function resolveTooltipTarget(node: EventTarget | null): Element | null {
   let el: Element | null = node instanceof Element ? node : null
   while (el && el !== document.body) {
      stripElementTitle(el)
      if (el.hasAttribute('data-tooltip') || el.hasAttribute('data-tooltip-title')) {
         return el
      }
      el = el.parentElement
   }
   return null
}

export function computeTooltipPosition(
   rect: TooltipRect,
   tipW: number,
   tipH: number,
   pointerX: number,
   lastSide: TooltipSide | null,
   isGliding: boolean,
   align: TooltipAlign = 'center',
   viewportRect: TooltipRect,
): { left: number; top: number; side: TooltipSide } {
   const minX = viewportRect.left + TOOLTIP_VIEWPORT_PAD
   const maxX = viewportRect.right - TOOLTIP_VIEWPORT_PAD
   const minY = viewportRect.top + TOOLTIP_VIEWPORT_PAD
   const maxY = viewportRect.bottom - TOOLTIP_VIEWPORT_PAD
   const relLeft = rect.left - viewportRect.left
   const relTop = rect.top - viewportRect.top

   const besideRight = relLeft < 54 && rect.right + 8 + tipW <= maxX
   const besideLeft = viewportRect.right - rect.right < 54 && rect.left - 8 - tipW >= minX
   if (rect.width <= 48 && (besideRight || besideLeft)) {
      const left = Math.round(besideRight ? rect.right + 8 : rect.left - tipW - 8)
      const top = Math.round(Math.max(minY, Math.min(rect.top + (rect.height - tipH) / 2, maxY - tipH)))
      return { left, top, side: besideRight ? 'right' : 'left' }
   }

   let left: number
   if (align === 'left') {
      left = Math.round(Math.max(minX, Math.min(rect.left, maxX - tipW)))
   } else if (align === 'right') {
      left = Math.round(Math.max(minX, Math.min(rect.right - tipW, maxX - tipW)))
   } else {
      let anchorX = rect.left + rect.width / 2
      if (rect.width > 240 && Number.isFinite(pointerX) && pointerX >= rect.left && pointerX <= rect.right) {
         anchorX = Math.max(rect.left + 24, Math.min(pointerX, rect.right - 24))
      }
      left = Math.round(Math.max(minX, Math.min(anchorX - tipW / 2, maxX - tipW)))
   }

   const GAP = 6
   const aboveY = Math.round(rect.top - tipH - GAP)
   const belowY = Math.round(rect.bottom + GAP)
   const fitsAbove = aboveY >= minY
   const fitsBelow = belowY + tipH <= maxY

   if (relTop < 48) {
      const top = fitsBelow ? belowY : Math.max(minY, Math.min(maxY - tipH, belowY))
      return { left, top, side: 'below' }
   }

   let side: 'above' | 'below'
   if (isGliding && lastSide === 'above' && fitsAbove) {
      side = 'above'
   } else if (isGliding && lastSide === 'below' && fitsBelow) {
      side = 'below'
   } else if (fitsAbove) {
      side = 'above'
   } else if (fitsBelow) {
      side = 'below'
   } else {
      side = aboveY - minY >= maxY - (belowY + tipH) ? 'above' : 'below'
   }

   const top = side === 'above' ? Math.max(minY, aboveY) : Math.min(maxY - tipH, belowY)
   return { left, top, side }
}
