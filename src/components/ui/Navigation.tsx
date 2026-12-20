import type { ComponentChildren } from 'preact'
import { useId, useState } from 'preact/hooks'
export function Breadcrumbs({ items, label = 'Breadcrumb' }: { items: readonly { label: string; href?: string }[]; label?: string }) {
   return (
      <nav aria-label={label} className="ui-crumbs">
         {items.map((item, i) => (
            <span key={i} aria-current={i === items.length - 1 ? 'page' : undefined}>
               {item.href ? <a href={item.href}>{item.label}</a> : item.label}
            </span>
         ))}
      </nav>
   )
}
export function Steps({ items, current }: { items: readonly string[]; current: number }) {
   return (
      <ol className="ui-steps">
         {items.map((item, i) => (
            <li key={i} aria-current={current === i ? 'step' : undefined} data-complete={i < current}>
               {item}
            </li>
         ))}
      </ol>
   )
}
export function Pagination({
   page,
   pages,
   onChange,
   label = 'Pagination',
}: {
   page: number
   pages: number
   onChange: (page: number) => void
   label?: string
}) {
   if (!Number.isSafeInteger(pages) || pages < 1) return null
   page = Math.min(pages, Math.max(1, Number.isFinite(page) ? Math.floor(page) : 1))
   return (
      <nav className="ui-pages" aria-label={label}>
         <button type="button" disabled={page <= 1} onClick={() => onChange(page - 1)}>
            Previous
         </button>
         <span aria-live="polite">
            {page} / {pages}
         </span>
         <button type="button" disabled={page >= pages} onClick={() => onChange(page + 1)}>
            Next
         </button>
      </nav>
   )
}
export type TabItem = { id: string; label: string; content: ComponentChildren; disabled?: boolean }
export function Tabs({
   items,
   label,
   value,
   onChange,
}: {
   items: readonly TabItem[]
   label: string
   value?: string
   onChange?: (id: string) => void
}) {
   const id = useId(),
      [local, set] = useState<string>()
   const enabled = items.filter((t) => !t.disabled)
   const active = enabled.find((t) => t.id === (value ?? local)) ?? enabled[0]
   function select(t: TabItem) {
      set(t.id)
      onChange?.(t.id)
   }
   return (
      <div className="ui-tabs">
         <div role="tablist" aria-label={label}>
            {items.map((t, i) => (
               <button
                  type="button"
                  key={t.id}
                  role="tab"
                  id={id + 't' + i}
                  disabled={t.disabled}
                  aria-controls={id + 'p' + i}
                  aria-selected={active === t}
                  tabIndex={active === t ? 0 : -1}
                  onClick={() => select(t)}
                  onKeyDown={(e) => {
                     const pos = enabled.indexOf(t),
                        n = enabled.length
                     const next = (
                        { ArrowRight: (pos + 1) % n, ArrowLeft: (pos + n - 1) % n, Home: 0, End: n - 1 } as Record<string, number>
                     )[e.key]
                     if (typeof next !== 'number') return
                     e.preventDefault()
                     const target = enabled[next]
                     e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role=tab]')[items.indexOf(target)]?.focus()
                     select(target)
                  }}
               >
                  {t.label}
               </button>
            ))}
         </div>
         {items.map((t, i) => (
            // biome-ignore lint/a11y/noNoninteractiveTabindex: Panels can contain only text and must remain reachable from the tab list.
            <div key={t.id} role="tabpanel" tabIndex={0} hidden={active !== t} id={id + 'p' + i} aria-labelledby={id + 't' + i}>
               {t.content}
            </div>
         ))}
      </div>
   )
}
export type Column<T> = { id: string; label: string; cell: (row: T) => ComponentChildren; compare?: (a: T, b: T) => number }
export function DataTable<T>({
   caption,
   rows,
   columns,
   rowKey,
   empty = 'No results',
   pageSize,
}: {
   caption: string
   rows: readonly T[]
   columns: readonly Column<T>[]
   rowKey: (row: T) => string | number
   empty?: ComponentChildren
   pageSize?: number
}) {
   const [sort, setSort] = useState({ id: '', desc: false }),
      [page, setPage] = useState(1)
   const compare = columns.find((c) => c.id === sort.id)?.compare
   const ordered = compare ? [...rows].sort((a, b) => compare(a, b) * (sort.desc ? -1 : 1)) : rows
   const size = pageSize && Number.isFinite(pageSize) && pageSize >= 1 ? Math.floor(pageSize) : Math.max(1, rows.length),
      pages = Math.ceil(rows.length / size),
      current = Math.max(1, Math.min(page, pages))
   return (
      <div className="ui-data">
         <div>
            <table>
               <caption>{caption}</caption>
               <thead>
                  <tr>
                     {columns.map((c) => (
                        <th scope="col" key={c.id} aria-sort={sort.id === c.id ? (sort.desc ? 'descending' : 'ascending') : undefined}>
                           {c.compare ? (
                              <button
                                 type="button"
                                 onClick={() => {
                                    setSort({ id: c.id, desc: c.id === sort.id && !sort.desc })
                                    setPage(1)
                                 }}
                              >
                                 {c.label}
                                 <span aria-hidden="true">{c.id === sort.id ? (sort.desc ? ' ↓' : ' ↑') : ' ↕'}</span>
                              </button>
                           ) : (
                              c.label
                           )}
                        </th>
                     ))}
                  </tr>
               </thead>
               <tbody>
                  {ordered.slice((current - 1) * size, current * size).map((row) => (
                     <tr key={rowKey(row)}>
                        {columns.map((c) => (
                           <td key={c.id}>{c.cell(row)}</td>
                        ))}
                     </tr>
                  ))}
                  {!rows.length && (
                     <tr>
                        <td colSpan={columns.length}>{empty}</td>
                     </tr>
                  )}
               </tbody>
            </table>
         </div>
         {pages > 1 && <Pagination page={current} pages={pages} onChange={setPage} />}
      </div>
   )
}
