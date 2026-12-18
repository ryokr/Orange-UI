import type { RefObject, TargetedKeyboardEvent, TargetedPointerEvent } from 'preact'
import { useCallback, useEffect, useRef, useState } from 'preact/hooks'
import { isAdjustmentWheel } from '../utils/wheel.js'

export interface UseHorizontalIndexSelectOptions {
   count: number
   activeIndex: number
   onSelectIndex: (index: number) => void
   containerRef: RefObject<HTMLElement | null>
   wheelRef?: RefObject<HTMLElement | null>
   commitOnRelease?: boolean
}

export interface UseHorizontalIndexSelectResult {
   isDragging: boolean
   previewIndex: number | null
   handlePointerDown: (e: TargetedPointerEvent<HTMLElement>) => void
   handlePointerMove: (e: TargetedPointerEvent<HTMLElement>) => void
   finishPointerDrag: (e: TargetedPointerEvent<HTMLElement>) => void
   handleKeyDown: (e: TargetedKeyboardEvent<HTMLElement>) => void
}

export function useHorizontalIndexSelect({
   count,
   activeIndex,
   onSelectIndex,
   containerRef,
   wheelRef,
   commitOnRelease = false,
}: UseHorizontalIndexSelectOptions): UseHorizontalIndexSelectResult {
   const [isDragging, setIsDragging] = useState<boolean>(false)
   const [previewIndex, setPreviewIndex] = useState<number | null>(null)
   const dragRectRef = useRef<DOMRect | null>(null)
   const safeCount = Math.max(1, count)
   const targetWheelRef = wheelRef ?? containerRef

   const latestRef = useRef({ activeIndex, safeCount, onSelectIndex })
   latestRef.current = { activeIndex, safeCount, onSelectIndex }

   const pickIndexFromClientX = useCallback(
      (clientX: number): number => {
         const { activeIndex: curIdx, safeCount: curCount } = latestRef.current
         const rect = dragRectRef.current || containerRef.current?.getBoundingClientRect()
         if (!rect || rect.width <= 0) return curIdx
         const frac = Math.min(0.9999, Math.max(0, (clientX - rect.left) / rect.width))
         return Math.min(curCount - 1, Math.max(0, Math.floor(frac * curCount)))
      },
      [containerRef],
   )

   useEffect(() => {
      const el = targetWheelRef.current
      if (!el) return
      const onWheel = (e: WheelEvent): void => {
         if (!isAdjustmentWheel(e) || dragRectRef.current) return
         const { activeIndex: curIdx, safeCount: curCount, onSelectIndex: select } = latestRef.current
         const dir = e.deltaY > 0 ? 1 : -1
         const nextIdx = Math.min(curCount - 1, Math.max(0, curIdx + dir))
         if (nextIdx === curIdx) return
         e.preventDefault()
         e.stopPropagation()
         select(nextIdx)
      }
      el.addEventListener('wheel', onWheel, { passive: false })
      return () => el.removeEventListener('wheel', onWheel)
   }, [targetWheelRef])

   const handlePointerDown = useCallback(
      (e: TargetedPointerEvent<HTMLElement>): void => {
         if (e.button !== 0 || !e.isPrimary) return
         e.preventDefault()
         dragRectRef.current = containerRef.current?.getBoundingClientRect() ?? null
         try {
            e.currentTarget.setPointerCapture(e.pointerId)
         } catch {
            // Ignore pointer capture errors
         }
         setIsDragging(true)
         const index = pickIndexFromClientX(e.clientX)
         if (commitOnRelease) setPreviewIndex(index)
         else latestRef.current.onSelectIndex(index)
      },
      [containerRef, pickIndexFromClientX, commitOnRelease],
   )

   const handlePointerMove = useCallback(
      (e: TargetedPointerEvent<HTMLElement>): void => {
         if (!dragRectRef.current || !e.isPrimary) return
         const index = pickIndexFromClientX(e.clientX)
         if (commitOnRelease) setPreviewIndex(index)
         else latestRef.current.onSelectIndex(index)
      },
      [commitOnRelease, pickIndexFromClientX],
   )

   const finishPointerDrag = useCallback(
      (e: TargetedPointerEvent<HTMLElement>): void => {
         if (!dragRectRef.current || !e.isPrimary) return
         if (commitOnRelease && e.type === 'pointerup') latestRef.current.onSelectIndex(pickIndexFromClientX(e.clientX))
         try {
            if (e.currentTarget.hasPointerCapture(e.pointerId)) {
               e.currentTarget.releasePointerCapture(e.pointerId)
            }
         } catch {
            // Ignore pointer release errors
         }
         dragRectRef.current = null
         setPreviewIndex(null)
         setIsDragging(false)
      },
      [commitOnRelease, pickIndexFromClientX],
   )

   const handleKeyDown = useCallback((e: TargetedKeyboardEvent<HTMLElement>): void => {
      const { activeIndex: curIdx, safeCount: curCount, onSelectIndex: select } = latestRef.current
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
         e.preventDefault()
         select(Math.min(curCount - 1, curIdx + 1))
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
         e.preventDefault()
         select(Math.max(0, curIdx - 1))
      }
   }, [])

   return {
      isDragging,
      previewIndex,
      handlePointerDown,
      handlePointerMove,
      finishPointerDrag,
      handleKeyDown,
   }
}
