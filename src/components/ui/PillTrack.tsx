import type { ComponentChildren, JSX, RefObject } from 'preact'

interface PillTrackProps {
   trackRef: RefObject<HTMLDivElement | null>
   contentClass?: string
   renderContent: (selected: boolean) => ComponentChildren
   handle?: boolean
}

// Both label layers and the fill use the same inset box, including at fractional zoom.
export function PillTrack({ trackRef, contentClass = '', renderContent, handle }: PillTrackProps): JSX.Element {
   return (
      <div className="ui-pill-track" ref={trackRef}>
         <div className={`ui-pill-content ${contentClass}`}>{renderContent(false)}</div>
         <div className="ui-pill-fill" />
         <div className={`ui-pill-content ui-pill-content--fill ${contentClass}`} aria-hidden="true">
            {renderContent(true)}
         </div>
         {handle && <div className="ui-pill-handle" />}
      </div>
   )
}
