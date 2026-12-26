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
   const SIDE_GAP = 8
   const clampX = (x: number) => Math.max(minX, Math.min(x, maxX - tipW))
   const clampY = (y: number) => Math.max(minY, Math.min(y, maxY - tipH))
   let left: number
   if (align === 'left') {
      left = clampX(rect.left)
   } else if (align === 'right') {
      left = clampX(rect.right - tipW)
   } else {
      let anchorX = rect.left + rect.width / 2
      if (rect.width > 240 && Number.isFinite(pointerX) && pointerX >= rect.left && pointerX <= rect.right) {
         anchorX = Math.max(rect.left + 24, Math.min(pointerX, rect.right - 24))
      }
      left = clampX(anchorX - tipW / 2)
   }

   const GAP = 6
   const aboveY = Math.round(rect.top - tipH - GAP)
   const belowY = Math.round(rect.bottom + GAP)
   const fitsAbove = aboveY >= minY
   const fitsBelow = belowY + tipH <= maxY

   // Keep edge buttons clear of their horizontal neighbors, even while gliding.
   if (fitsBelow && (!fitsAbove || (isGliding && lastSide === 'below'))) return { left, top: belowY, side: 'below' }
   if (fitsAbove) return { left, top: aboveY, side: 'above' }

   const top = clampY(rect.top + (rect.height - tipH) / 2)
   if (rect.right + SIDE_GAP + tipW <= maxX) return { left: rect.right + SIDE_GAP, top, side: 'right' }
   if (rect.left - SIDE_GAP - tipW >= minX) return { left: rect.left - SIDE_GAP - tipW, top, side: 'left' }
   const above = rect.top - minY >= maxY - rect.bottom
   return { left, top: clampY(above ? aboveY : belowY), side: above ? 'above' : 'below' }
}
