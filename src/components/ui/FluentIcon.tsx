import type { JSX } from 'preact'
import { paths } from './paths.js'
import type { fluentIconNames } from './fluentIconNames.js'

export interface IconProps {
   width?: number
   height?: number
   active?: boolean
}

type FluentGlyph = (typeof fluentIconNames)[keyof typeof fluentIconNames]

export type IconMotion = 'spin' | 'twinkle' | 'lift' | 'pop' | 'rotate90' | 'shake' | 'zoomTilt' | 'forward' | 'back'
const motions: Partial<Record<FluentGlyph, IconMotion>> = {
   'settings-20': 'spin',
   'arrow-clockwise-20': 'spin',
   'arrow-rotate-clockwise-20': 'spin',
   'arrow-repeat-all-16': 'spin',
   'arrow-counterclockwise-16': 'spin',
   'sparkle-20': 'twinkle',
   'circle-sparkle-16': 'twinkle',
   'brightness-high-20': 'twinkle',
   'add-16': 'rotate90',
   'search-16': 'zoomTilt',
   'zoom-fit-16': 'zoomTilt',
   'delete-16': 'shake',
   'arrow-shuffle-20': 'shake',
   'speaker-2-16': 'shake',
   'speaker-off-16': 'shake',
   'play-20': 'forward',
   'next-20': 'forward',
   'fast-forward-20': 'forward',
   'skip-forward-30-20': 'forward',
   'chevron-right-16': 'forward',
   'previous-20': 'back',
   'rewind-20': 'back',
   'skip-back-10-20': 'back',
   'chevron-left-16': 'back',
   'home-12': 'lift',
   'column-triple-20': 'lift',
   'person-20': 'lift',
   'tv-48': 'lift',
   'broad-activity-feed-24': 'lift',
   'text-bullet-list-square-20': 'lift',
   'folder-open-16': 'lift',
}

export function FluentIcon({ path, width = 16, height = 16, active, preset }: IconProps & { path: FluentGlyph; preset?: IconMotion }): JSX.Element {
   return (
      <svg
         className="ui-icon"
         width={width}
         height={height}
         viewBox={paths[path+"-regular"].box}
         fill="currentColor"
         aria-hidden="true"
         data-active={active || undefined}
         style={{ '--icon-motion': `icon-${preset ?? motions[path] ?? 'pop'}` }}
      >
         <g>
            <path className="ui-icon-regular" d={paths[path+"-regular"].d} />
            <path className="ui-icon-filled" d={paths[path+"-filled"].d} />
         </g>
      </svg>
   )
}
