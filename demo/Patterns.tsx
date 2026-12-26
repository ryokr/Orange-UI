import { COLOR_THEMES, THEME_MODES, useTheme } from './theme'
import { PageHeader } from './PageHeader'
import { useState } from 'preact/hooks'
import {
   Accordion,
   Alert,
   Autocomplete,
   Button,
   Card,
   Checkbox,
   Chip,
   DataTable,
   Divider,
   Drawer,
   Input,
   MultiSelect,
   PasswordInput,
   Popover,
   SearchField,
   SegmentedPillChooser,
   SliderSettingCard,
   SwitchRow,
   FavoriteButton,
   FluentIcon,
   PATHS,
   Rating,
   DropdownMenu,
   Skeleton,
   Spinner,
   Stack,
   Stat,
   InlineNotice,
   Tabs,
} from '@ryokr/orange-ui'
const files = ['Aurora', 'Cherry', 'Amber', 'Forest', 'Stone', 'Lilac'].map((name, i) => ({ name, size: [26, 18, 35, 12, 8, 16][i] }))
const options = ['Design', 'Engineering', 'Support'].map((label) => ({ value: label, label }))
const used = files.reduce((sum, file) => sum + file.size, 0)
const filters = [
   { id: 'all', name: 'All files' },
   { id: 'starred', name: 'Favorites' },
] as const
function WorkspaceSettings({ sync, setSync }: { sync: boolean; setSync: (value: boolean) => void }) {
   const { palette, mode, setPalette, setMode } = useTheme()
   const [limit, setLimit] = useState(250)
   const [enabled, enable] = useState(true)

   return (
      <Stack gap={18}>
         <Card>
            <h2>Appearance</h2>
            <SegmentedPillChooser ariaLabel="Workspace theme" options={THEME_MODES} value={mode.value} onChange={setMode} />
            <SegmentedPillChooser ariaLabel="Workspace palette" options={COLOR_THEMES} value={palette.value} onChange={setPalette} />
         </Card>
         <Card>
            <h2>Storage and sync</h2>
            <div className="workspace-stats">
               <Stat label="Files" value={files.length} />
               <Stat label="Used" value={used + ' MB'} />
               <Stat label="Available" value={enabled ? limit - used + ' MB' : 'Unlimited'} />
            </div>
            <SliderSettingCard
               label="Limit"
               min={used}
               max={500}
               step={5}
               defaultValue={250}
               unit="MB"
               value={limit}
               enabled={enabled}
               onToggle={() => enable(!enabled)}
               onChange={setLimit}
            />
            <SwitchRow
               label="Auto sync"
               description={sync ? 'Sync changes automatically' : 'Sync is paused'}
               checked={sync}
               onChange={setSync}
               icon={<FluentIcon path={PATHS.refresh} />}
            />
         </Card>
      </Stack>
   )
}
export function Patterns() {
   const [profile, save] = useState({ name: '', updates: false, photo: '' })
   const [draft, change] = useState(profile)
   const [error, report] = useState('')
   const [loading, pending] = useState(false)
   async function preview(file?: File) {
      if (!file) return
      report('')
      if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 2097152) {
         report('Choose a PNG, JPEG or WebP up to 2 MB.')
         return
      }
      pending(true)
      const url = URL.createObjectURL(file)
      try {
         const image = new Image()
         image.src = url
         await image.decode()
         const canvas = document.createElement('canvas')
         canvas.width = canvas.height = 160
         const size = Math.min(image.width, image.height)
         canvas.getContext('2d')?.drawImage(image, (image.width - size) / 2, (image.height - size) / 2, size, size, 0, 0, 160, 160)
         change((previous) => ({ ...previous, photo: canvas.toDataURL() }))
      } catch {
         report('Unable to preview this image.')
      } finally {
         URL.revokeObjectURL(url)
         pending(false)
      }
   }
   const [sync, setSync] = useState(true)
   const [filter, setFilter] = useState<'all' | 'starred'>('all')
   const [favorites, setFavorites] = useState(['Aurora', 'Stone'])
   const [team, setTeam] = useState('Design')
   const [drawer, open] = useState(false),
      [tags, setTags] = useState(['Design', 'Support']),
      [stars, rate] = useState(4),
      [alert, show] = useState(true),
      [query, search] = useState('')
   const matching = files.filter(
      (f) => (filter === 'all' || favorites.includes(f.name)) && f.name.toLowerCase().includes(query.trim().toLowerCase()),
   )
   return (
      <Stack gap={16}>
         <PageHeader section="Patterns" title="Workspace" description="Organize sample files, adjust storage and customize the workspace.">
            <Button
               variant="primary"
               onClick={() => {
                  change(profile)
                  report('')
                  open(true)
               }}
            >
               Edit profile
            </Button>
            <Popover label="Storage details">Storage is calculated from all six sample files, including files hidden by filters.</Popover>
         </PageHeader>
         {drawer && (
            <Drawer title="Edit profile" onDismiss={() => open(false)}>
               <div className="profile-editor">
                  <div className="profile-preview">
                     {draft.photo ? (
                        <img src={draft.photo} alt="Profile preview" />
                     ) : (
                        <b>{Array.from(draft.name.trim())[0]?.toUpperCase() || 'O'}</b>
                     )}
                     <strong>{draft.name.trim() || 'Your profile'}</strong>
                  </div>
                  <Input
                     type="file"
                     label="Profile picture"
                     disabled={loading}
                     accept="image/png,image/jpeg,image/webp"
                     error={error}
                     onChange={(e) => preview(e.currentTarget.files?.[0])}
                  />
                  <Input
                     label="Display name"
                     placeholder="Your name"
                     value={draft.name}
                     maxLength={60}
                     onInput={(e) => change({ ...draft, name: e.currentTarget.value })}
                  />
                  <PasswordInput label="Password" value="Example only" readOnly autoComplete="off" />
                  <SwitchRow
                     label="Email updates"
                     description="Weekly workspace summary"
                     checked={draft.updates}
                     onChange={(updates) => change({ ...draft, updates })}
                  />
                  <small>Preview only. Changes reset when you leave Patterns.</small>
                  <div className="row">
                     <Button onClick={() => open(false)}>Cancel</Button>
                     <Button
                        variant="primary"
                        disabled={loading}
                        onClick={() => {
                           save(draft)
                           open(false)
                        }}
                     >
                        Save changes
                     </Button>
                  </div>
               </div>
            </Drawer>
         )}
         {alert ? (
            <Alert tone={sync ? 'success' : 'warning'} onDismiss={() => show(false)}>
               {sync ? 'All six sample files are synced.' : 'Sync paused. Changes stay in this preview.'}
            </Alert>
         ) : (
            <Button onClick={() => show(true)}>Show status</Button>
         )}
         <Tabs
            label="Workspace views"
            items={[
               {
                  id: 'files',
                  label: 'Files',
                  content: (
                     <div className="workspace-files">
                        <Card>
                           <SegmentedPillChooser ariaLabel="File group" options={[...filters]} value={filter} onChange={setFilter} />
                           <SearchField label="Filter files" value={query} onChange={search} resultCount={matching.length} />
                           <DataTable
                              caption="Design files"
                              pageSize={3}
                              rowKey={(f) => f.name}
                              rows={matching}
                              columns={[
                                 {
                                    id: 'name',
                                    label: 'Name',
                                    cell: (f) => (
                                       <Stack row gap={8}>
                                          <FluentIcon path={PATHS.folderOpen} />
                                          {f.name}
                                       </Stack>
                                    ),
                                    compare: (a, b) => a.name.localeCompare(b.name),
                                 },
                                 { id: 'size', label: 'Size', cell: (f) => f.size + ' MB', compare: (a, b) => a.size - b.size },
                                 {
                                    id: 'favorite',
                                    label: 'Favorite',
                                    cell: (f) => (
                                       <FavoriteButton
                                          item={f.name}
                                          selected={favorites.includes(f.name)}
                                          onChange={(selected) =>
                                             setFavorites((prev) => (selected ? [...prev, f.name] : prev.filter((name) => name !== f.name)))
                                          }
                                       />
                                    ),
                                 },
                              ]}
                           />
                        </Card>
                        <WorkspaceSettings sync={sync} setSync={setSync} />
                     </div>
                  ),
               },
               {
                  id: 'preferences',
                  label: 'Preferences',
                  content: (
                     <div className="pattern-grid">
                        <Card>
                           <h2>Team access</h2>
                           <DropdownMenu label="Primary team" options={options} value={team} onChange={setTeam} />
                           <MultiSelect label="Shared with" options={options} value={tags} onChange={setTags} />
                           <Stack row>
                              {tags.map((t) => (
                                 <Chip key={t} label={t} onRemove={() => setTags(tags.filter((x) => x !== t))} />
                              ))}
                           </Stack>
                           <Autocomplete label="City" suggestions={['Bangkok', 'Chiang Mai', 'Tokyo']} />
                           <Rating label="Experience" value={stars} onChange={rate} />
                        </Card>
                        <Card>
                           <h2>Schedule</h2>
                           <Input label="Start time" type="time" />
                           <InlineNotice>Reminders use your selected local time.</InlineNotice>
                           <Input label="Email" type="email" hint="Used for reminders" />
                           <Divider />
                           <Accordion
                              items={[
                                 { id: 'a', title: 'Notification settings', content: <Checkbox label="Weekly summary" /> },
                                 {
                                    id: 'b',
                                    title: 'Loading preview',
                                    content: (
                                       <Stack>
                                          <Spinner />
                                          <Skeleton />
                                          <Skeleton width="60%" />
                                       </Stack>
                                    ),
                                 },
                              ]}
                           />
                        </Card>
                     </div>
                  ),
               },
            ]}
         />
      </Stack>
   )
}
