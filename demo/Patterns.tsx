import { useState } from 'preact/hooks'
import {
   Accordion,
   Alert,
   Autocomplete,
   Badge,
   Breadcrumbs,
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
   Progress,
   Rating,
   Select,
   Skeleton,
   Spinner,
   Stack,
   Stat,
   Steps,
   Tabs,
} from '@ryokr/ui'
const files = ['Aurora', 'Cherry', 'Amber', 'Forest', 'Stone', 'Lilac'].map((name, i) => ({ name, size: [26, 18, 35, 12, 8, 16][i] }))
const options = ['Design', 'Engineering', 'Support'].map((label) => ({ value: label, label }))
export function Patterns() {
   const [drawer, open] = useState(false),
      [tags, setTags] = useState(['Design', 'Support']),
      [stars, rate] = useState(4),
      [alert, show] = useState(true),
      [query, search] = useState('')
   return (
      <Stack gap={16}>
         <Breadcrumbs items={[{ label: 'Components', href: '#components' }, { label: 'Patterns' }]} />
         <Stack row>
            <h1>Workspace</h1>
            <Badge>Preview</Badge>
            <Button variant="primary" onClick={() => open(true)}>
               Edit profile
            </Button>
            <Popover label="Storage details">Usage includes all six design files.</Popover>
         </Stack>
         {drawer && (
            <Drawer title="Edit profile" onDismiss={() => open(false)}>
               <Stack>
                  <Input label="Display name" placeholder="Your name" />
                  <PasswordInput label="Password" />
                  <Input type="file" label="Profile picture" accept="image/*" />
                  <Checkbox label="Email updates" />
                  <Button onClick={() => open(false)}>Close</Button>
               </Stack>
            </Drawer>
         )}
         {alert ? (
            <Alert tone="success" onDismiss={() => show(false)}>
               All six files are synced.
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
                     <Stack>
                        <Card>
                           <Stack row gap={40}>
                              <Stat label="Files" value={6} detail="3 formats" />
                              <Stat label="Storage used" value="115 MB" detail="250 MB available in plan" />
                           </Stack>
                           <Progress label="46% used" value={46} />
                        </Card>
                        <Card>
                           <Input label="Filter files" type="search" value={query} onInput={(e) => search(e.currentTarget.value)} />
                           <DataTable
                              caption="Design files"
                              pageSize={3}
                              rowKey={(f) => f.name}
                              rows={files.filter((f) => f.name.toLowerCase().includes(query.toLowerCase()))}
                              columns={[
                                 { id: 'name', label: 'Name', cell: (f) => f.name, compare: (a, b) => a.name.localeCompare(b.name) },
                                 { id: 'size', label: 'Size', cell: (f) => f.size + ' MB', compare: (a, b) => a.size - b.size },
                              ]}
                           />
                        </Card>
                     </Stack>
                  ),
               },
               {
                  id: 'preferences',
                  label: 'Preferences',
                  content: (
                     <div className="pattern-grid">
                        <Card title="Team access">
                           <Steps items={['Profile', 'Teams', 'Review']} current={1} />
                           <Select label="Primary team" options={options} />
                           <MultiSelect label="Shared with" options={options} value={tags} onChange={setTags} />
                           <Stack row>
                              {tags.map((t) => (
                                 <Chip key={t} label={t} onRemove={() => setTags(tags.filter((x) => x !== t))} />
                              ))}
                           </Stack>
                           <Autocomplete label="City" suggestions={['Bangkok', 'Chiang Mai', 'Tokyo']} />
                           <Rating label="Experience" value={stars} onChange={rate} />
                        </Card>
                        <Card title="Schedule">
                           <Input label="Start time" type="time" />
                           <Input label="Accent" type="color" defaultValue="#ee7200" />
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
