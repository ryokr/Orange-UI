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

export const IconMinimize = /* @__PURE__ */ icon(PATHS.subtract)
export const IconMaximize = /* @__PURE__ */ icon(PATHS.maximize, 14)
export const IconRestore = /* @__PURE__ */ icon(PATHS.restore, 14)
export const IconClose = /* @__PURE__ */ icon(PATHS.dismiss)
export const IconUsers = /* @__PURE__ */ icon(PATHS.person, 18)
export const IconExpandDown = /* @__PURE__ */ icon(PATHS.chevronDown)
export const IconFolderOpen = /* @__PURE__ */ icon(PATHS.folderOpen)
export const IconSearch = /* @__PURE__ */ icon(PATHS.search, 14)
export const IconHeart = ({ width = 16, height = 16, filled = false }: IconProps & { filled?: boolean }): JSX.Element => (
   <FluentIcon path={filled ? PATHS.heartFilled : PATHS.heartRegular} preset="pop" width={width} height={height} active={filled} />
)

export const IconPlay = /* @__PURE__ */ icon(PATHS.play, 22)
export const IconPause = /* @__PURE__ */ icon(PATHS.pause, 22)
export const IconPrevious = /* @__PURE__ */ icon(PATHS.previous, 20)
export const IconNext = /* @__PURE__ */ icon(PATHS.next, 20)
export const IconAppearance = /* @__PURE__ */ icon(PATHS.color, 15)
export const IconWindow = /* @__PURE__ */ icon(PATHS.window, 15)
export const IconOptions = /* @__PURE__ */ icon(PATHS.options, 15)
export const IconAccessibility = /* @__PURE__ */ icon(PATHS.accessibility, 15)
export const IconLayer = /* @__PURE__ */ icon(PATHS.layerDiagonal)
export const IconTrayMinimize = /* @__PURE__ */ icon(PATHS.arrowMinimize)
export const IconPin = /* @__PURE__ */ icon(PATHS.pin)
export const IconReduceMotion = /* @__PURE__ */ icon(PATHS.flashOff)
export const IconContrast = /* @__PURE__ */ icon(PATHS.darkTheme)
export const IconEye = /* @__PURE__ */ icon(PATHS.eye)
export const IconKeyboard = /* @__PURE__ */ icon(PATHS.keyboard)
export const IconWindowClose = /* @__PURE__ */ icon(PATHS.windowClose)
export const IconUndo = /* @__PURE__ */ icon(PATHS.undo, 15)

export const IconPlus = /* @__PURE__ */ icon(PATHS.add)
export const IconSettings = /* @__PURE__ */ icon(PATHS.settings)
export const IconSparkles = /* @__PURE__ */ icon(PATHS.sparkle)
