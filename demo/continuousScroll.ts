import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Move the live opening into the space below the footer. Both positions have
// identical viewport coordinates when scrollY is rebased by one cycle.
export function continuousScroll(root: HTMLElement) {
   const opening = root.querySelector<HTMLElement>('.opening')!
   const main = root.parentElement!
   main.classList.add('looping')
   let cycle = 0
   let shifted = false
   let crossed = false
   let frame = 0
   let remaining = 0
   let cursor = 0
   let last = 0
   let expected = window.scrollY
   function shift(next: boolean) {
      if (next === shifted) return
      shifted = next
      opening.style.translate = next ? '0 ' + cycle + 'px' : ''
   }
   function position(y: number) {
      shift(y > cycle / 2)
      window.scrollTo({ top: y, behavior: 'instant' })
      expected = window.scrollY
   }
   function scroll() {
      const y = window.scrollY
      if (Math.abs(y - expected) > 1) stop()
      if (y >= cycle) {
         crossed = true
         position(y % cycle)
         ScrollTrigger.update()
      } else shift(y > cycle / 2)
   }
   function measure() {
      shift(false)
      cycle = root.offsetHeight + 64
      scroll()
   }
   function reset() {
      shift(false)
   }
   function stop() {
      cancelAnimationFrame(frame)
      frame = remaining = 0
   }
   function glide(now: number) {
      const dt = Math.max(1, Math.min(50, now - last))
      last = now
      const step = Math.abs(remaining) < 1 ? remaining : remaining * (1 - Math.exp(-dt / 105))
      cursor += step
      if (cursor >= cycle) crossed = true
      cursor = crossed ? (cursor + cycle) % cycle : Math.max(0, cursor)
      position(cursor)
      remaining -= step
      if (Math.abs(remaining) < 0.1 || (!crossed && !cursor && step < 0)) stop()
      else frame = requestAnimationFrame(glide)
   }
   function wheel(e: WheelEvent) {
      if (e.defaultPrevented || e.ctrlKey || e.shiftKey || !e.cancelable || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return
      if (e.target instanceof Element && e.target.closest('dialog,input,textarea,select,pre,[role="slider"]')) return
      e.preventDefault()
      const delta = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1)
      if (delta * remaining < 0) remaining = 0
      remaining = Math.max(-innerHeight, Math.min(innerHeight, remaining + delta))
      if (!frame) {
         cursor = window.scrollY
         last = performance.now()
         frame = requestAnimationFrame(glide)
      }
   }
   measure()
   const observer = new ResizeObserver(measure)
   observer.observe(root)
   ScrollTrigger.addEventListener('refreshInit', reset)
   ScrollTrigger.addEventListener('refresh', measure)
   window.addEventListener('scroll', scroll)
   window.addEventListener('wheel', wheel, { passive: false })
   window.addEventListener('pointerdown', stop)
   window.addEventListener('keydown', stop)
   return () => {
      stop()
      observer.disconnect()
      window.removeEventListener('scroll', scroll)
      window.removeEventListener('wheel', wheel)
      window.removeEventListener('pointerdown', stop)
      window.removeEventListener('keydown', stop)
      ScrollTrigger.removeEventListener('refreshInit', reset)
      ScrollTrigger.removeEventListener('refresh', measure)
      reset()
      main.classList.remove('looping')
   }
}
