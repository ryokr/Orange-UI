import type { ComponentType } from 'preact'
import { createContext } from 'preact'
import { useContext } from 'preact/hooks'

type Scrollbar = (element: HTMLElement | null) => void | (() => void)
export interface DesktopHost {
   sprite: () => string
   overlayLayer?: () => Element | null
   verticalScrollbar?: Scrollbar
   horizontalScrollbar?: Scrollbar
   pendingEdits?: ComponentType
   toast?: () => string | null
   choices?: {
      active: () => Element | undefined
      open: (
         label: string,
         items: { id: string; label: string; checked: boolean; disabled?: boolean; onSelect: () => void }[],
         anchor: HTMLElement,
      ) => void
   }
}
const host = createContext<DesktopHost>({ sprite: () => '' })
export const DesktopProvider = host.Provider
export const useDesktop = () => useContext(host)
