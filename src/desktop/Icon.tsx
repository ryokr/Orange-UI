import type { JSX } from 'preact'
import { useDesktop } from './Host.js'
import { type IconMotion, motions } from './motion.js'
import { type Glyph, iconNames as PATHS } from './names.js'

export { PATHS }

export interface IconProps {
   width?: number
   height?: number
   active?: boolean
}

const playbackGlyphs = new Set<Glyph>([
   PATHS.play,
   PATHS.pause,
   PATHS.previous,
   PATHS.next,
   PATHS.rewind,
   PATHS.fastForward,
   PATHS.rewindTen,
   PATHS.forwardThirty,
   PATHS.repeat,
   PATHS.repeatOne,
   PATHS.shuffle,
   PATHS.speaker,
   PATHS.speakerOff,
])

export function Icon({ path, width = 16, height = 16, active, preset }: IconProps & { path: Glyph; preset?: IconMotion }): JSX.Element {
   const sprite = useDesktop().sprite()
   const playback = playbackGlyphs.has(path)
   return (
      <svg
         className="icon"
         data-glyph={path}
         data-playback={playback || undefined}
         width={width}
         height={height}
         viewBox="0 0 20 20"
         fill="currentColor"
         aria-hidden="true"
         data-active={active || undefined}
         style={{ '--icon-motion': `icon-${preset ?? motions[path] ?? 'pop'}` }}
      >
         <g>
            {!playback && !active && <use className="icon-regular" href={`${sprite}#${path}-regular`} />}
            <use className="icon-filled" href={`${sprite}#${path}-filled`} />
         </g>
      </svg>
   )
}

export const IconGradientDefs = (): JSX.Element => (
   <svg width="1" height="1" style={{ position: 'absolute', opacity: 0, pointerEvents: 'none' }} aria-hidden="true">
      <defs>
         <linearGradient id="ui-active-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" style={{ stopColor: 'var(--palette-deep)' }} />
            <stop offset="50%" style={{ stopColor: 'var(--primary-color)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--palette-tone)' }} />
         </linearGradient>
      </defs>
   </svg>
)

function icon(path: Glyph, size = 16) {
   return ({ width = size, height = size, active }: IconProps) => <Icon path={path} width={width} height={height} active={active} />
}

export const IconMinimize = icon(PATHS.subtract)
export const IconMaximize = icon(PATHS.maximize, 14)
export const IconRestore = icon(PATHS.restore, 14)
export const IconClose = icon(PATHS.dismiss)
export const IconUsers = icon(PATHS.person, 18)
export const IconExpandDown = icon(PATHS.chevronDown)
export const IconFolderOpen = icon(PATHS.folderOpen)
export const IconSearch = icon(PATHS.search, 14)
export const IconHeart = ({ width = 16, height = 16, filled = false }: IconProps & { filled?: boolean }): JSX.Element => (
   <Icon path={filled ? PATHS.heartFilled : PATHS.heartRegular} preset="pop" width={width} height={height} active={filled} />
)

export const IconPlay = icon(PATHS.play, 22)
export const IconPause = icon(PATHS.pause, 22)
export const IconPrevious = icon(PATHS.previous, 20)
export const IconNext = icon(PATHS.next, 20)
export const IconAppearance = icon(PATHS.color, 15)
export const IconWindow = icon(PATHS.window, 15)
export const IconOptions = icon(PATHS.options, 15)
export const IconAccessibility = icon(PATHS.accessibility, 15)
export const IconLayer = icon(PATHS.layerDiagonal)
export const IconTrayMinimize = icon(PATHS.arrowMinimize)
export const IconPin = icon(PATHS.pin)
export const IconReduceMotion = icon(PATHS.flashOff)
export const IconContrast = icon(PATHS.darkTheme)
export const IconEye = icon(PATHS.eye)
export const IconKeyboard = icon(PATHS.keyboard)
export const IconWindowClose = icon(PATHS.windowClose)
export const IconUndo = icon(PATHS.undo, 15)
