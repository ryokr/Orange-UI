import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Button, DataTable, FluentIcon, Input, isAdjustmentWheel, PATHS, Pagination, Progress, Rating, Tabs } from '@ryokr/orange-ui'
import { h } from 'preact'
import render from 'preact-render-to-string'
import { formatDuration, formatTimecode } from '../dist/utils/formatDuration.js'

test('server rendering preserves native button attributes and field descriptions', () => {
   const button = render(h(Button, { id: 'save', 'aria-label': 'Save', children: 'Save' }))
   assert.match(button, /id="save"/)
   assert.match(button, /type="button"/)
   assert.match(button, /aria-label="Save"/)
   const field = render(h(Input, { label: 'Email', error: 'Required' }))
   assert.ok(field.includes('id="' + field.match(/aria-describedby="([^"]+)"/)[1] + '"'))
})
test('all public icon keys render both paths', () => {
   for (const path of Object.values(PATHS)) assert.equal(render(h(FluentIcon, { path })).match(/<path /g)?.length, 2)
})
test('invalid pagination, empty tables, disabled tabs and rating limits', () => {
   assert.equal(render(h(Pagination, { page: 1, pages: Infinity, onChange() {} })), '')
   assert.match(
      render(h(DataTable, { caption: 'Files', columns: [{ id: 'name', label: 'Name', cell: String }], rowKey: String, rows: [] })),
      /No results/,
   )
   assert.match(
      render(
         h(Tabs, {
            label: 'Views',
            items: [
               { id: 'a', label: 'A', disabled: true },
               { id: 'b', label: 'B' },
            ],
         }),
      ),
      /aria-selected="true"/,
   )
   assert.equal(render(h(Rating, { max: Infinity, label: 'Score', value: 1, onChange() {} })).match(/type="radio"/g)?.length, 5)
})
test('time labels and wheel guards', () => {
   assert.equal(formatDuration(-1), '0:00')
   assert.equal(formatTimecode(NaN), '00:00:00.000')
   assert.equal(formatTimecode(59.9999), '00:01:00.000')
   assert.equal(isAdjustmentWheel({ ctrlKey: true, cancelable: true, deltaY: 3 }), false)
})

test('progress uses a noninteractive pill with bounded values', () => {
   const bar = (value, max) => render(h(Progress, { label: 'Upload', value, max }))
   assert.match(bar(60, 40), /aria-valuenow="40"/)
   assert.match(bar(-2, 0), /aria-valuenow="0"/)
   assert.match(bar(1, 4), /25%/)
   assert.match(bar(1, 4), /ui-pill-fill/)
   assert.doesNotMatch(bar(NaN), /aria-valuenow|tabindex|NaN/i)
})

test('desktop controls use host sprites and preserve native class names', async () => {
   const { DesktopProvider, Button, SearchField, DropdownMenu } = await import('@ryokr/orange-ui/desktop')
   const view = render(
      h(
         DesktopProvider,
         { value: { sprite: () => '/icons.svg' } },
         h(Button, { variant: 'primary' }, 'Save'),
         h(SearchField, { label: 'Search', value: '' }),
         h(DropdownMenu, { label: 'Theme', options: [{ value: 'light', label: 'Light' }], value: 'light' }),
      ),
   )
   assert.match(view, /class="btn btn--primary"/)
   assert.match(view, /icons.svg#search/)
   assert.match(view, /<button(?=[^>]*class="dropdown-select")[^>]*\bdisabled\b/)
})
