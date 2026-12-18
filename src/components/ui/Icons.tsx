import type { JSX } from 'preact'
import { FluentIcon, type IconProps } from './FluentIcon.js'
import { fluentIconNames } from './fluentIconNames.js'

export type { IconProps } from './FluentIcon.js'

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

export const PATHS = fluentIconNames

function icon(path: (typeof PATHS)[keyof typeof PATHS], size = 16) {
   return ({ width = size, height = size, active }: IconProps) => <FluentIcon path={path} width={width} height={height} active={active} />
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
   <FluentIcon path={filled ? PATHS.heartFilled : PATHS.heartRegular} preset="pop" width={width} height={height} active={filled} />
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

export const IconPlus = icon(PATHS.add)
export const IconSettings = icon(PATHS.settings)
export const IconSparkles = icon(PATHS.sparkle)
