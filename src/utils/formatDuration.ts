export function formatDuration(seconds: number): string {
   seconds = Number.isFinite(seconds) ? Math.max(0, seconds) : 0
   return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`
}

export function formatTimecode(seconds: number): string {
   seconds = Number.isFinite(seconds) ? Math.max(0, seconds) : 0
   const totalMs = Math.round(Math.max(0, seconds) * 1000)
   const hours = Math.floor(totalMs / 3_600_000)
   const minutes = Math.floor(totalMs / 60_000) % 60
   const secs = Math.floor(totalMs / 1000) % 60
   const clock = [hours, minutes, secs].map((part) => String(part).padStart(2, '0')).join(':')
   return `${clock}.${String(totalMs % 1000).padStart(3, '0')}`
}
