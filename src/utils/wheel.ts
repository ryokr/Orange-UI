export function isAdjustmentWheel(event: WheelEvent): boolean {
   return !event.ctrlKey && !event.metaKey && event.cancelable && event.deltaY !== 0
}
