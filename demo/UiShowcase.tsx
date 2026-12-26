import { PageHeader } from './PageHeader'
import type { JSX } from 'preact'
import { useEffect, useState } from 'preact/hooks'
import { useTheme, COLOR_THEMES, THEME_MODES, showToast, type ColorTheme, type ThemeMode } from './theme'
import type { DockPosition } from '@ryokr/orange-ui'
import {
   Avatar,
   Button,
   type CardChooserItem,
   CheckboxRow,
   CollapsibleCardChooser,
   DateField,
   DetailList,
   Dialog,
   Disclosure,
   DropdownMenu,
   EmptyState,
   FavoriteButton,
   FluentToggle,
   GridRow,
   IconPlus,
   IconSettings,
   IconSparkles,
   InfoCard,
   InlineNotice,
   MultiSelectTiles,
   PILL_SLIDER_RESET_HINT,
   PillSlider,
   PlaybackControls,
   RadioList,
   ResponsiveGrid,
   richTooltipAttrs,
   SearchField,
   SegmentedPillChooser,
   SliderSettingCard,
   SwitchRow,
   TagEditor,
   TextAreaField,
   TextField,
   TimelinePill,
   WindowPositionDock,
} from '@ryokr/orange-ui'

const DEMO_CARDS: CardChooserItem<'acrylic' | 'mica' | 'solid'>[] = [
   { id: 'acrylic', name: 'Acrylic', badge: 'BLUR', description: 'Translucent acrylic surface with backdrop vibrancy.' },
   { id: 'mica', name: 'Mica', badge: 'ALT', description: 'Subtle desktop-tinted material elevation.' },
   { id: 'solid', name: 'Solid', badge: 'OPAQUE', description: 'High-contrast fallback surface.' },
]

const PREVIEW_TRACKS = [
   { name: 'Opening', duration: 210 },
   { name: 'Interlude', duration: 60 },
   { name: 'Finale', duration: 120 },
] as const

const PREVIEW_CHANNELS = [
   { id: 'voice', name: 'Voice' },
   { id: 'music', name: 'Music' },
   { id: 'effects', name: 'Effects' },
] as const

const PALETTE_ORDERS = [
   { value: 'default', label: 'Default order' },
   { value: 'ascending', label: 'Name (A–Z)' },
   { value: 'descending', label: 'Name (Z–A)' },
] as const

function ThemeExamples(): JSX.Element {
   const { mode, palette, setMode, setPalette } = useTheme()
   return (
      <section className="showcase-section">
         <div className="showcase-section-header">
            <h2 className="showcase-section-title">Appearance</h2>
         </div>
         <div className="showcase-stack">
            <SegmentedPillChooser<ThemeMode> options={THEME_MODES} value={mode.value} ariaLabel="Demo Theme Mode" onChange={setMode} />
            <SegmentedPillChooser<ColorTheme>
               options={COLOR_THEMES}
               value={palette.value}
               ariaLabel="Demo Color Theme"
               onChange={setPalette}
            />
         </div>
      </section>
   )
}

function PaletteLibrary(): JSX.Element {
   const { setPalette } = useTheme()
   const [order, setOrder] = useState<(typeof PALETTE_ORDERS)[number]['value']>('default')
   const [preview, setPreview] = useState<(typeof COLOR_THEMES)[number] | null>(null)
   const [query, setQuery] = useState('')
   const [favorites, setFavorites] = useState<ColorTheme[]>([])
   const [onlyFavorites, setOnlyFavorites] = useState(false)
   const matches = COLOR_THEMES.filter(
      (palette) => palette.name.toLowerCase().includes(query.trim().toLowerCase()) && (!onlyFavorites || favorites.includes(palette.id)),
   )
   if (order !== 'default') matches.sort((a, b) => (order === 'ascending' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)))
   return (
      <section className="showcase-section">
         <h2 className="showcase-section-title">Palette library</h2>
         <div className="showcase-library-tools">
            <SearchField label="Search palettes" value={query} onChange={setQuery} resultCount={matches.length} />
            <DropdownMenu label="Sort by" value={order} options={PALETTE_ORDERS} onChange={setOrder} />
         </div>
         <SwitchRow
            label="Favorites only"
            description="Show palettes marked with a heart"
            checked={onlyFavorites}
            onChange={setOnlyFavorites}
         />
         {matches.length ? (
            <ul className="showcase-palette-list">
               {matches.map((palette) => (
                  <li className="showcase-palette" key={palette.id}>
                     <button
                        type="button"
                        className="showcase-palette-preview"
                        aria-label={`Preview ${palette.name} palette`}
                        onClick={() => setPreview(palette)}
                     >
                        <span className="showcase-palette-swatch" style={{ background: palette.swatch }} />
                        <span className="showcase-palette-name">{palette.name}</span>
                     </button>
                     <FavoriteButton
                        item={palette.name}
                        selected={favorites.includes(palette.id)}
                        onChange={(selected) =>
                           setFavorites((current) => (selected ? [...current, palette.id] : current.filter((id) => id !== palette.id)))
                        }
                     />
                  </li>
               ))}
            </ul>
         ) : (
            <EmptyState title="No matching palettes" description="Clear the filters to see all palettes.">
               <Button
                  onClick={() => {
                     setQuery('')
                     setOnlyFavorites(false)
                  }}
               >
                  Clear filters
               </Button>
            </EmptyState>
         )}
         {preview && (
            <Dialog title={`${preview.name} palette`} onDismiss={() => setPreview(null)}>
               <div className="showcase-palette-sample" style={{ background: preview.swatch }} />
               <Button
                  variant="highlight"
                  onClick={() => {
                     setPalette(preview.id)
                     setPreview(null)
                  }}
               >
                  Apply palette
               </Button>
            </Dialog>
         )}
      </section>
   )
}

function SliderExamples(): JSX.Element {
   const [progress, setProgress] = useState(64)
   const [verticalLevel, setVerticalLevel] = useState(72)
   const [sliderVal, setSliderVal] = useState(120)
   const [sliderEnabled, setSliderEnabled] = useState(true)
   return (
      <section className="showcase-section">
         <div className="showcase-section-header">
            <h2 className="showcase-section-title">Sliders</h2>
         </div>
         <div className="showcase-split">
            <div className="showcase-stack">
               <PillSlider
                  className="ui-pill--progress"
                  value={progress}
                  min={0}
                  max={100}
                  defaultValue={50}
                  wheelStep={2}
                  ariaLabel="Progress"
                  leftContent="Progress"
                  title={PILL_SLIDER_RESET_HINT}
                  rightContent={`${progress}%`}
                  onInput={setProgress}
               />
               <SliderSettingCard
                  label="Release Offset"
                  min={-200}
                  max={200}
                  step={5}
                  defaultValue={0}
                  unit="MS"
                  value={sliderVal}
                  enabled={sliderEnabled}
                  onToggle={() => setSliderEnabled((v) => !v)}
                  onChange={setSliderVal}
               />
            </div>
            <PillSlider
               orientation="vertical"
               value={verticalLevel}
               min={0}
               max={100}
               defaultValue={50}
               wheelStep={5}
               ariaLabel="Level"
               leftContent="LVL"
               rightContent={`${verticalLevel}%`}
               onInput={setVerticalLevel}
            />
         </div>
      </section>
   )
}

function TimelineExamples(): JSX.Element {
   const [position, setPosition] = useState(42)
   const [trackIndex, setTrackIndex] = useState(0)
   const [playing, setPlaying] = useState(false)
   const track = PREVIEW_TRACKS[trackIndex]
   useEffect(() => {
      if (!playing) return
      if (position >= track.duration) {
         setPlaying(false)
         return
      }
      const started = performance.now()
      const timer = window.setTimeout(() => {
         const elapsed = Math.max(1, Math.floor((performance.now() - started) / 1000))
         setPosition(Math.min(track.duration, position + elapsed))
      }, 1000)
      return () => window.clearTimeout(timer)
   }, [playing, position, track])
   function selectTrack(index: number): void {
      setTrackIndex(index)
      setPosition(0)
   }
   const [channels, setChannels] = useState<(typeof PREVIEW_CHANNELS)[number]['id'][]>([])
   return (
      <section className="showcase-section">
         <h2 className="showcase-section-title">Playback</h2>
         <div className="showcase-player">
            <PlaybackControls
               label="Timeline preview controls"
               onBackTen={() => setPosition((t) => Math.max(0, t - 10))}
               onForwardThirty={() => setPosition((t) => Math.min(track.duration, t + 30))}
               playing={playing}
               onPrevious={trackIndex > 0 ? () => selectTrack(trackIndex - 1) : undefined}
               onNext={trackIndex < PREVIEW_TRACKS.length - 1 ? () => selectTrack(trackIndex + 1) : undefined}
               onToggle={() => {
                  if (!playing && position >= track.duration) setPosition(0)
                  setPlaying(!playing)
               }}
            />
            <TimelinePill
               label={track.name}
               positionSeconds={position}
               durationSeconds={track.duration}
               onSeek={setPosition}
               onPrevious={trackIndex > 0 ? () => selectTrack(trackIndex - 1) : undefined}
               onNext={trackIndex < PREVIEW_TRACKS.length - 1 ? () => selectTrack(trackIndex + 1) : undefined}
            />
         </div>
         <Disclosure label="Channel selection" initiallyOpen>
            <MultiSelectTiles label="Preview channels" options={PREVIEW_CHANNELS} selected={channels} onChange={setChannels} />
         </Disclosure>
      </section>
   )
}

const VISIBILITY_OPTIONS = [
   { value: 'Private', label: 'Private' },
   { value: 'Shared', label: 'Shared' },
] as const

function WorkspacePreview(): JSX.Element {
   const [name, setName] = useState('Studio workspace')
   const [notes, setNotes] = useState('')
   const [date, setDate] = useState('')
   const [pinned, setPinned] = useState(false)
   const [visibility, setVisibility] = useState<(typeof VISIBILITY_OPTIONS)[number]['value']>('Private')
   const [tags, setTags] = useState(['Design'])
   return (
      <section className="showcase-section">
         <h2 className="showcase-section-title">Workspace preview</h2>
         <ResponsiveGrid minColumnWidth={200} maxColumns={3} gap={12}>
            <InfoCard title="Workspace details">
               <TextField label="Workspace name" value={name} onChange={setName} />
               <TextAreaField label="Notes" value={notes} onChange={setNotes} />
               <DateField label="Review date" value={date} onChange={setDate} />
            </InfoCard>
            <InfoCard title="Organization">
               <RadioList label="Visibility" options={VISIBILITY_OPTIONS} value={visibility} onChange={setVisibility} />
               <CheckboxRow label="Pin workspace" checked={pinned} onChange={setPinned} />
               <TagEditor label="Workspace tags" tags={tags} onChange={setTags} />
            </InfoCard>
            <InfoCard title="Preview">
               <Avatar name={name} />
               <DetailList
                  items={[
                     { label: 'Name', value: name.trim() || 'Untitled workspace' },
                     { label: 'Notes', value: notes || 'None' },
                     { label: 'Review date', value: date || 'Unscheduled' },
                     { label: 'Tags', value: tags.join(', ') || 'None' },
                     { label: 'Pinned', value: pinned ? 'Yes' : 'No' },
                  ]}
               />
            </InfoCard>
            <GridRow>
               <InlineNotice>
                  {visibility === 'Private' ? 'Only you can view this workspace.' : 'Workspace members can view this workspace.'}
               </InlineNotice>
            </GridRow>
         </ResponsiveGrid>
      </section>
   )
}

/**
 * Single-file removable UI Showcase.
 * Delete this file and remove its single import/route in App.tsx & NavRail.tsx
 * when starting real application development.
 */
export const UiShowcase = (): JSX.Element => {
   const [toggleA, setToggleA] = useState(true)
   const [cardCollapsed, setCardCollapsed] = useState(false)
   const [selectedMaterial, setSelectedMaterial] = useState<'acrylic' | 'mica' | 'solid'>('acrylic')
   const [demoDock, setDemoDock] = useState<DockPosition>('center')

   return (
      <div className="showcase">
         <PageHeader
            section="Components"
            title="Component playground"
            description="Switch palettes and test the controls with your mouse or keyboard."
         >
            <Button variant="primary" onClick={() => showToast('Hello from Orange UI!')}>
               <IconSparkles width={14} height={14} />
               <span>Trigger Toast</span>
            </Button>
         </PageHeader>

         <ThemeExamples />

         <section className="showcase-section">
            <div className="showcase-section-header">
               <h2 className="showcase-section-title">Buttons &amp; toggles</h2>
            </div>
            <div className="showcase-row">
               <Button variant="primary" onClick={() => showToast('Primary action clicked')}>
                  Primary
               </Button>
               <Button variant="highlight" onClick={() => showToast('Highlight action clicked')}>
                  Highlight
               </Button>
               <Button onClick={() => showToast('Default action clicked')}>Default</Button>
               <Button variant="danger" onClick={() => showToast('Danger action clicked')}>
                  Danger
               </Button>
               <Button shape="circle-sm" ariaLabel="Add" title="Add" onClick={() => showToast('Item added')}>
                  <IconPlus />
               </Button>
               <Button
                  variant="primary"
                  shape="circle-lg"
                  ariaLabel="Settings"
                  title="Appearance"
                  onClick={() => document.querySelector<HTMLInputElement>('[aria-label="Demo Theme Mode"] input:checked')?.focus()}
               >
                  <IconSettings />
               </Button>
               <Button disabled>Disabled</Button>
               <button
                  type="button"
                  onClick={() => showToast('Tooltip preview')}
                  className="ui-badge ui-badge--highlight"
                  {...richTooltipAttrs({
                     title: 'Rich tooltip',
                     badge: 'Help',
                     description: 'Supports warm-up delay, smooth gliding between targets, and edge clamping.',
                  })}
               >
                  Preview tooltip
               </button>
            </div>
            <div className="showcase-row">
               <FluentToggle checked={toggleA} ariaLabel="Enable notifications" onToggle={() => setToggleA((v) => !v)} />{' '}
               <span>Enable notifications</span>
            </div>
         </section>

         <SliderExamples />

         <TimelineExamples />

         <PaletteLibrary />

         <WorkspacePreview />

         <section className="showcase-section">
            <h2 className="showcase-section-title">Surface and position</h2>
            <CollapsibleCardChooser
               title="Surface material"
               items={DEMO_CARDS}
               selectedId={selectedMaterial}
               collapsed={cardCollapsed}
               onToggleCollapse={() => setCardCollapsed((c) => !c)}
               onSelect={setSelectedMaterial}
            />

            <WindowPositionDock value={demoDock} onChange={setDemoDock} />
         </section>
      </div>
   )
}
