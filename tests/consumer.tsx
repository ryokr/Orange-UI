/** @jsxImportSource preact */
import { Button, DataTable, Input, type ButtonProps } from '@ryokr/ui'
import { Dialog } from '@ryokr/ui/unstyled'
const button: ButtonProps = { children: 'Save', variant: 'primary', 'aria-label': 'Save' }
export const Example = () => (
   <Dialog title="Files" onDismiss={() => {}}>
      <Button {...button} />
      <Input label="Filter" onInput={(event) => event.currentTarget.value.trim()} />
      <DataTable
         caption="Items"
         rows={[{ name: 'A' }]}
         rowKey={(row) => row.name}
         columns={[{ id: 'name', label: 'Name', cell: (row) => row.name }]}
      />
   </Dialog>
)
