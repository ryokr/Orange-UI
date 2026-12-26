import { useState, useRef } from 'preact/hooks'
import {
   Avatar,
   Button,
   CheckboxRow,
   RadioList,
   CollapsibleCardChooser,
   DetailList,
   Dialog,
   Disclosure,
   DropdownMenu,
   EmptyState,
   FavoriteButton,
   FluentToggle,
   TextField,
   TextAreaField,
   DateField,
   NumberField,
   InfoCard,
   InlineNotice,
   FluentIcon,
   MultiSelectTiles,
   PillSlider,
   PlaybackControls,
   ResponsiveGrid,
   GroupedMenu,
   GridRow,
   SearchField,
   SegmentedPillChooser,
   SliderSettingCard,
   SwitchRow,
   TagEditor,
   TimelinePill,
   Toast,
   Tooltip,
   WindowPositionDock,
   Breadcrumbs,
   Steps,
   Pagination,
   Tabs,
   DataTable,
   Input,
   PasswordInput,
   Autocomplete,
   Select,
   Checkbox,
   MultiSelect,
   Rating,
   Stack,
   Card,
   Divider,
   Badge,
   Chip,
   Stat,
   Alert,
   Progress,
   Spinner,
   Skeleton,
   Accordion,
   Drawer,
   Popover,
   PATHS,
   richTooltipAttrs,
   type DockPosition,
} from '@ryokr/orange-ui'
/** Trigger an action with a native button and a visual variant. */
export function ButtonDemo() {
   const [saved, setSaved] = useState(false)
   return (
      <Button variant="primary" onClick={() => setSaved(!saved)}>
         {saved ? 'Undo' : 'Save changes'}
      </Button>
   )
}
/** Show a short name as initials. */
export function AvatarDemo() {
   return <Avatar name="River Park" />
}
/** Pair a checkbox with a clickable text label. */
export function CheckboxRowDemo() {
   const [checked, set] = useState(false)
   return <CheckboxRow label="Email updates" checked={checked} onChange={set} />
}
/** Let people choose one option from a visible list. */
export function RadioListDemo() {
   const [value, set] = useState('weekly')
   return (
      <RadioList
         label="Digest"
         value={value}
         options={[
            { value: 'daily', label: 'Daily' },
            { value: 'weekly', label: 'Weekly' },
         ]}
         onChange={set}
      />
   )
}
/** Present selectable cards that collapse into a summary. */
export function CollapsibleCardChooserDemo() {
   const [id, select] = useState('air')
   const [collapsed, toggle] = useState(false)
   return (
      <CollapsibleCardChooser
         title="Material"
         items={[
            { id: 'air', name: 'Air', description: 'Translucent' },
            { id: 'stone', name: 'Stone', description: 'Opaque' },
         ]}
         selectedId={id}
         onSelect={select}
         collapsed={collapsed}
         onToggleCollapse={() => toggle(!collapsed)}
      />
   )
}
/** Display a set of labeled values. */
export function DetailListDemo() {
   return (
      <DetailList
         items={[
            { label: 'Format', value: 'SVG' },
            { label: 'Size', value: '14 KB' },
         ]}
      />
   )
}
/** Open a modal for a focused decision. */
export function DialogDemo() {
   const [open, set] = useState(false)
   return (
      <>
         <Button onClick={() => set(true)}>Open dialog</Button>
         {open && (
            <Dialog title="Project details" onDismiss={() => set(false)}>
               This project is private.
            </Dialog>
         )}
      </>
   )
}
/** Reveal additional content under a labeled control. */
export function DisclosureDemo() {
   return <Disclosure label="File details">SVG · 14 KB</Disclosure>
}
/** Choose a single value from a compact menu. */
export function DropdownMenuDemo() {
   const [value, set] = useState('name')
   return (
      <DropdownMenu
         label="Sort by"
         value={value}
         options={[
            { value: 'name', label: 'Name' },
            { value: 'size', label: 'Size' },
         ]}
         onChange={set}
      />
   )
}
/** Explain why a collection has no items. */
export function EmptyStateDemo() {
   return <EmptyState title="No saved projects" />
}
/** Mark an item as a favorite or remove it from favorites. */
export function FavoriteButtonDemo() {
   const [selected, set] = useState(false)
   return <FavoriteButton item="Orange UI" selected={selected} onChange={set} />
}
/** Switch a setting on or off. */
export function FluentToggleDemo() {
   const [checked, set] = useState(true)
   return <FluentToggle ariaLabel="Auto save" checked={checked} onToggle={() => set(!checked)} />
}
/** Edit one line of text with a controlled value. */
export function TextFieldDemo() {
   const [value, set] = useState('Orange UI')
   return <TextField label="Project" value={value} onChange={set} />
}
/** Edit longer text across multiple lines. */
export function TextAreaFieldDemo() {
   const [value, set] = useState('')
   return <TextAreaField label="Notes" value={value} onChange={set} />
}
/** Select a calendar date using the native date picker. */
export function DateFieldDemo() {
   const [value, set] = useState('')
   return <DateField label="Due date" value={value} onChange={set} />
}
/** Set an initial number and a minimum value. */
export function NumberFieldDemo() {
   const inputRef = useRef<HTMLInputElement>(null)
   return <NumberField label="Copies" inputRef={inputRef} min={1} defaultValue={2} />
}
/** Group a short explanation under a heading. */
export function InfoCardDemo() {
   return <InfoCard title="Storage">12 GB available</InfoCard>
}
/** Place a short message beside the content it describes. */
export function InlineNoticeDemo() {
   return <InlineNotice>Changes are saved automatically.</InlineNotice>
}
/** Render a Fluent glyph at a custom size. */
export function FluentIconDemo() {
   return <FluentIcon path={PATHS.rocket} width={48} height={48} />
}
/** Select multiple options using individual tiles. */
export function MultiSelectTilesDemo() {
   const [selected, set] = useState(['svg'])
   return (
      <MultiSelectTiles
         label="Export formats"
         options={[
            { id: 'png', name: 'PNG' },
            { id: 'svg', name: 'SVG' },
         ]}
         selected={selected}
         onChange={set}
      />
   )
}
/** Adjust a numeric value by dragging or using the arrow keys. */
export function PillSliderDemo() {
   const [value, set] = useState(60)
   return (
      <Stack>
         <PillSlider
            ariaLabel="Volume"
            ariaValueText={value + ' percent'}
            keyboardStep={5}
            value={value}
            min={0}
            max={100}
            onInput={set}
            centerContent={value + '%'}
         />
         <PillSlider
            className="ui-pill--progress"
            ariaLabel="Level"
            leftContent="Level"
            rightContent={value + '%'}
            value={value}
            min={0}
            max={100}
            defaultValue={50}
            onInput={set}
         />
         <div style={{ height: 160, margin: 'auto' }}>
            <PillSlider
               orientation="vertical"
               ariaLabel="Vertical level"
               value={value}
               min={0}
               max={100}
               defaultValue={50}
               wheelStep={5}
               onInput={set}
            />
         </div>
      </Stack>
   )
}
/** Toggle playback and optionally provide track navigation. */
export function PlaybackControlsDemo() {
   const [playing, set] = useState(false)
   const [time, seek] = useState(45)
   return (
      <Stack>
         <PlaybackControls
            label="Sample track"
            playing={playing}
            onToggle={() => set(!playing)}
            onBackTen={() => seek((t) => Math.max(0, t - 10))}
            onForwardThirty={() => seek((t) => Math.min(180, t + 30))}
         />
         <TimelinePill label="Position" positionSeconds={time} durationSeconds={180} onSeek={seek} />
      </Stack>
   )
}
/** Fit columns into the available width. */
export function ResponsiveGridDemo() {
   return (
      <ResponsiveGrid minColumnWidth={120}>
         <Card>Design</Card>
         <Card>Code</Card>
      </ResponsiveGrid>
   )
}
/** Place content in a row within a responsive grid. */
export function GridRowDemo() {
   return (
      <ResponsiveGrid>
         <GridRow>
            <Badge>Full row</Badge>
         </GridRow>
      </ResponsiveGrid>
   )
}
/** Collect a search query and show a result count. */
export function SearchFieldDemo() {
   const [value, set] = useState('')
   const resultCount = ['Amber', 'Orange', 'Cherry'].filter((item) => item.toLowerCase().includes(value.toLowerCase())).length
   return <SearchField label="Search colors" value={value} onChange={set} resultCount={resultCount} />
}
/** Switch between a small set of mutually exclusive options. */
export function SegmentedPillChooserDemo() {
   const [value, set] = useState('day')
   const options = [
      { id: 'day', name: 'Day' },
      { id: 'week', name: 'Week' },
   ]
   return (
      <Stack>
         <SegmentedPillChooser ariaLabel="View" options={options} value={value} onChange={set} />
         <SegmentedPillChooser className="ui-seg--compact" ariaLabel="Compact view" options={options} value={value} onChange={set} />
      </Stack>
   )
}
/** Combine an adjustable value with an enable switch. */
export function SliderSettingCardDemo() {
   const [value, set] = useState(40)
   const [enabled, toggle] = useState(true)
   return (
      <SliderSettingCard
         label="Opacity"
         unit="%"
         min={0}
         max={100}
         value={value}
         enabled={enabled}
         onToggle={() => toggle(!enabled)}
         onChange={set}
      />
   )
}
/** Explain a setting beside its on/off switch. */
export function SwitchRowDemo() {
   const [checked, set] = useState(true)
   return <SwitchRow label="Auto save" description="Save as you type" checked={checked} onChange={set} />
}
/** Add and remove short text labels. */
export function TagEditorDemo() {
   const [tags, set] = useState(['Design', 'Code'])
   return <TagEditor label="Tags" tags={tags} onChange={set} />
}
/** Seek to a position in a timeline measured in seconds. */
export function TimelinePillDemo() {
   const [position, set] = useState(45)
   return <TimelinePill label="Preview" positionSeconds={position} durationSeconds={180} onSeek={set} />
}
/** Announce a brief status update. */
export function ToastDemo() {
   const [message, set] = useState('')
   return (
      <>
         <Button onClick={() => set(message ? '' : 'Changes saved')}>{message ? 'Dismiss' : 'Show toast'}</Button>
         <Toast message={message} />
      </>
   )
}
/** Add extra context to an element on hover or focus. */
export function TooltipDemo() {
   return (
      <>
         <Button {...richTooltipAttrs({ title: 'Save', description: 'Keep your latest changes' })}>Hover or focus</Button>
         <Tooltip />
      </>
   )
}
/** Pick an anchor position from a nine-point grid. */
export function WindowPositionDockDemo() {
   const [value, set] = useState<DockPosition>('center')
   return <WindowPositionDock value={value} onChange={set} />
}
/** Show the current page within a hierarchy. */
export function BreadcrumbsDemo() {
   return <Breadcrumbs items={[{ label: 'API', href: '#api' }, { label: 'Breadcrumbs' }]} />
}
/** Show progress through an ordered set of steps. */
export function StepsDemo() {
   return <Steps items={['Details', 'Review', 'Done']} current={1} />
}
/** Move between numbered pages of results. */
export function PaginationDemo() {
   const [page, set] = useState(1)
   return <Pagination page={page} pages={5} onChange={set} />
}
/** Switch between related panels using a tab list. */
export function TabsDemo() {
   return (
      <Tabs
         label="Workspace"
         items={[
            { id: 'files', label: 'Files', content: '6 files' },
            { id: 'saved', label: 'Saved', content: '2 favorites' },
         ]}
      />
   )
}
/** Display typed rows with custom cells and stable keys. */
export function DataTableDemo() {
   return (
      <DataTable
         caption="Projects"
         rows={[
            { id: 1, name: 'Orange UI' },
            { id: 2, name: 'Showcase' },
         ]}
         rowKey={(row) => row.id}
         columns={[{ id: 'name', label: 'Project', cell: (row) => row.name, compare: (a, b) => a.name.localeCompare(b.name) }]}
      />
   )
}
/** Pair a native input with a label, hint or error. */
export function InputDemo() {
   return <Input label="Display name" placeholder="Your name" />
}
/** Toggle visibility of a masked value. */
export function PasswordInputDemo() {
   return <PasswordInput label="Example password" value="Sample only" readOnly />
}
/** Suggest values while still allowing free text. */
export function AutocompleteDemo() {
   return <Autocomplete label="Color" suggestions={['Orange', 'Amber', 'Cherry']} />
}
/** Choose a single option with a native select element. */
export function SelectDemo() {
   return (
      <Select
         label="Format"
         options={[
            { label: 'PNG', value: 'png' },
            { label: 'SVG', value: 'svg' },
         ]}
      />
   )
}
/** Toggle a single form option. */
export function CheckboxDemo() {
   return <Checkbox label="Remember this device" />
}
/** Choose multiple values from a labeled list. */
export function MultiSelectDemo() {
   const [value, set] = useState(['png'])
   return (
      <MultiSelect
         label="Formats"
         options={[
            { label: 'PNG', value: 'png' },
            { label: 'SVG', value: 'svg' },
         ]}
         value={value}
         onChange={set}
      />
   )
}
/** Collect a score on a configurable scale. */
export function RatingDemo() {
   const [value, set] = useState(3)
   return <Rating label="Rate this preview" value={value} onChange={set} />
}
/** Arrange children vertically or horizontally with consistent spacing. */
export function StackDemo() {
   return (
      <Stack row gap={8}>
         <Badge>Design</Badge>
         <Badge>Code</Badge>
      </Stack>
   )
}
/** Group related content with an optional title and footer. */
export function CardDemo() {
   return <Card title="Workspace">Six files synced</Card>
}
/** Separate adjacent groups of content. */
export function DividerDemo() {
   return (
      <Stack>
         General
         <Divider />
         Advanced
      </Stack>
   )
}
/** Highlight a short status or category. */
export function BadgeDemo() {
   return <Badge>New</Badge>
}
/** Display a compact label with an optional remove action. */
export function ChipDemo() {
   return <Chip label="Design" />
}
/** Pair a metric with its label and supporting detail. */
export function StatDemo() {
   return <Stat label="Storage used" value="115 MB" detail="250 MB total" />
}
/** Highlight a message within the current page. */
export function AlertDemo() {
   return <Alert tone="success">All files are synced.</Alert>
}
/** Communicate how much work has been completed. */
export function ProgressDemo() {
   return <Progress label="Upload" value={65} max={100} />
}
/** Indicate ongoing activity when the duration is unknown. */
export function SpinnerDemo() {
   return <Spinner />
}
/** Reserve space for content while it loads. */
export function SkeletonDemo() {
   return <Skeleton />
}
/** Expand individual sections to reveal their contents. */
export function AccordionDemo() {
   return (
      <Accordion
         items={[
            { id: 'files', title: 'Files', content: 'Six files synced' },
            { id: 'storage', title: 'Storage', content: '115 MB used' },
         ]}
      />
   )
}
/** Open a side panel for a task without leaving the page. */
export function DrawerDemo() {
   const [open, set] = useState(false)
   return (
      <>
         <Button onClick={() => set(true)}>Open drawer</Button>
         {open && (
            <Drawer title="Preferences" onDismiss={() => set(false)}>
               <Checkbox label="Auto save" />
            </Drawer>
         )}
      </>
   )
}
/** Reveal contextual information beside a trigger. */
export function PopoverDemo() {
   return <Popover label="Storage details">115 MB of 250 MB used</Popover>
}
/** Organize related actions and checkable preferences in a keyboard-accessible menu. */
export function GroupedMenuDemo() {
   const [favorite, setFavorite] = useState(false)
   const [status, setStatus] = useState('Ready')
   return (
      <Stack>
         <GroupedMenu
            label="File actions"
            header={{ title: 'Orange UI', subtitle: 'Design file' }}
            sections={[
               {
                  id: 'file',
                  label: 'File',
                  items: [
                     { id: 'open', label: 'Open', icon: 'folderOpen', onSelect: () => setStatus('Opened') },
                     { id: 'save', label: 'Save', disabled: true, onSelect: () => setStatus('Saved') },
                     { id: 'favorite', label: 'Favorite', checked: favorite, keepOpen: true, onSelect: () => setFavorite(!favorite) },
                  ],
               },
               {
                  id: 'manage',
                  items: [{ id: 'remove', label: 'Remove', variant: 'danger', onSelect: () => setStatus('Removed from preview') }],
               },
            ]}
         />
         <span role="status">{status}</span>
      </Stack>
   )
}
