/** @jsxImportSource preact */
import { Button, DataTable, Input, GroupedMenu, PlaybackControls, PillSlider, type ButtonProps } from '@ryokr/orange-ui'
import { Dialog } from '@ryokr/orange-ui/unstyled'
const button: ButtonProps = { children: 'Save', variant: 'primary', 'aria-label': 'Save' }
export const Example = () => (
   <Dialog title="Files" onDismiss={() => {}}>
      <Button {...button} onIntent={() => {}} />
      <GroupedMenu
         label="Actions"
         sections={[{ id: 'files', items: [{ id: 'open', label: 'Open', icon: 'folderOpen', onSelect: () => {} }] }]}
      />
      <PillSlider ariaLabel="Level" keyboardStep={5} ariaValueText="50 percent" value={50} />
      <PlaybackControls label="Player" playing={false} onToggle={() => {}} onBackTen={() => {}} onForwardThirty={() => {}} />
      <Input label="Filter" onInput={(event) => event.currentTarget.value.trim()} />
      <DataTable
         caption="Items"
         rows={[{ name: 'A' }]}
         rowKey={(row) => row.name}
         columns={[{ id: 'name', label: 'Name', cell: (row) => row.name }]}
      />
   </Dialog>
)
