export type ColorTheme = 'orange' | 'aurora' | 'pastel' | 'cherry'
export type ThemeMode = 'system' | 'dark' | 'light'
import type { SegmentedOption } from '@ryokr/orange-ui'

export const THEME_MODES: SegmentedOption<ThemeMode>[] = [
   { id: 'system', name: 'System' },
   { id: 'dark', name: 'Dark' },
   { id: 'light', name: 'Light' },
]

export const COLOR_THEMES: SegmentedOption<ColorTheme>[] = [
   { id: 'orange', name: 'Orange', swatch: 'var(--orange-fill)' },
   { id: 'aurora', name: 'Aurora', swatch: 'var(--aurora-fill)' },
   { id: 'pastel', name: 'Pastel', swatch: 'var(--pastel-fill)' },
   { id: 'cherry', name: 'Cherry', swatch: 'var(--cherry-fill)' },
]
import { useState, useEffect } from 'preact/hooks'
const system = matchMedia('(prefers-color-scheme: light)')
let mode: ThemeMode = 'system'
let palette: ColorTheme = 'orange'
try {
   mode = THEME_MODES.find((m) => m.id === localStorage.mode)?.id ?? mode
   palette = COLOR_THEMES.find((p) => p.id === localStorage.palette)?.id ?? palette
} catch {
   /* Storage can be disabled in embedded previews. */
}
function settings() {
   return { mode, palette }
}
function persist() {
   try {
      localStorage.mode = mode
      localStorage.palette = palette
   } catch {
      /* Use in-memory preferences. */
   }
   apply()
}
function apply() {
   const { mode, palette } = settings()
   document.documentElement.dataset.theme = mode === 'system' ? (system.matches ? 'light' : 'dark') : mode
   document.documentElement.dataset.colorTheme = palette
   window.dispatchEvent(new Event('themechange'))
}
apply()
system.addEventListener('change', apply)
export function useTheme() {
   const [current, update] = useState(settings)
   useEffect(() => {
      const sync = () => update(settings())
      window.addEventListener('themechange', sync)
      return () => window.removeEventListener('themechange', sync)
   }, [])
   return {
      mode: { value: current.mode },
      palette: { value: current.palette },
      setMode(value: ThemeMode) {
         mode = value
         persist()
      },
      setPalette(value: ColorTheme) {
         palette = value
         persist()
      },
   }
}
export function showToast(message: string) {
   window.dispatchEvent(new CustomEvent('notice', { detail: message }))
}
