"use client"
import { useState, type FormEvent } from 'react'
import { repo, type Row } from '@/services/instructor'
import { card, input, primary } from './ui'
import { downloadCsv, fa } from './stats'

export type Field = { name: string; label: string; type?: 'text' | 'date' | 'time' | 'number' | 'url' | 'textarea'; options?: string[]; from?: string; optional?: boolean }
export type Resource = { name: string; title: string; fields: Field[]; note?: string; computed?: [string, (row: Row) => string][] }

export default function ResourcePage({ name, title, fields, note, computed = [] }: Resource) {
  const [rows, setRows] = useState(() => repo.list(name))
  const [editing, setEditing] = useState<Row | null>(null)
  const [query, setQuery] = useState('')
  const [adding, setAdding] = useState(false)
  const [filter, setFilter] = useState('')
  const [sort, setSort] = useState({ column: 0, up: true })
  const [page, setPage] = useState(0)
  const [done, setDone] = useState('')
  const filterField = fields.find((f) => f.name === 'status') ?? fields.find((f) => f.from || f.options)

  // Related records are stored by id and shown by their title.
  const show = (f: Field, value = '') => (f.from ? repo.list(f.from).find((r) => r.id === value)?.title ?? '—' : value)

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    repo.save(name, Object.fromEntries(new FormData(form)) as Record<string, string>, editing?.id)
    form.reset()
    setEditing(null)
    setAdding(false)
    setDone('تغییرات ذخیره شد.')
    setRows(repo.list(name))
  }

  const columns: [string, (r: Row) => string][] = [...fields.filter((f) => f.type !== 'textarea' && f.type !== 'url').map((f): [string, (r: Row) => string] => [f.label, (r) => show(f, r[f.name])]), ...computed]
  const shown = rows
    .filter((r) => (!filter || (filterField && r[filterField.name] === filter)) && columns.some(([, get]) => get(r).includes(query.trim())))
    .sort((a, b) => columns[sort.column][1](a).localeCompare(columns[sort.column][1](b), 'fa', { numeric: true }) * (sort.up ? 1 : -1))
  const pages = Math.max(1, Math.ceil(shown.length / 8))
  const current = Math.min(page, pages - 1)
  const choices = filterField?.from ? repo.list(filterField.from).map((r) => [r.id, r.title]) : filterField?.options?.map((o) => [o, o]) ?? []
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="font-title text-title-lg text-navy">{title} ({fa(rows.length)})</h1>
        <div className="flex gap-2">
          <button type="button" className={card} onClick={() => downloadCsv(name, [columns.map(([l]) => l), ...shown.map((r) => columns.map(([, get]) => get(r)))])}>خروجی CSV</button>
          <button type="button" className={primary} onClick={() => { setAdding(true); setDone('') }}>افزودن</button>
        </div>
      </div>
      {note && <p className="rounded bg-gold-tint p-3 text-navy">{note}</p>}
      {done && <p role="status" className="rounded bg-jade-tint p-3 text-jade-deep">{done}</p>}
      {(adding || editing) && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-navy/50 p-4">
      <form key={editing?.id ?? 'new'} onSubmit={submit} className={`${card} grid max-h-[90vh] w-full max-w-2xl gap-3 overflow-y-auto md:grid-cols-2`}>
        {fields.map((f) => {
          const options = f.from ? repo.list(f.from).map((r) => [r.id, r.title]) : f.options?.map((o) => [o, o])
          const props = { name: f.name, required: !f.optional, defaultValue: editing?.[f.name] ?? '', className: input }
          return (
            <label key={f.name} className="flex flex-col gap-1 text-navy">
              {f.label}
              {options ? (
                <select {...props}><option value="">انتخاب کنید</option>{options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
              ) : f.type === 'textarea' ? <textarea {...props} rows={3} /> : <input {...props} type={f.type ?? 'text'} min={f.type === 'number' ? 0 : undefined} />}
            </label>
          )
        })}
        <div className="flex gap-2 md:col-span-2">
          <button type="submit" className={primary}>{editing ? 'ذخیره تغییرات' : 'افزودن'}</button>
          <button type="button" onClick={() => { setEditing(null); setAdding(false) }}>انصراف</button>
        </div>
      </form>
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        <input type="search" placeholder="جست‌وجو..." value={query} onChange={(e) => { setQuery(e.target.value); setPage(0) }} className={`${input} md:!w-64`} />
        {filterField && (
          <select aria-label={filterField.label} value={filter} onChange={(e) => { setFilter(e.target.value); setPage(0) }} className={`${input} md:!w-56`}>
            <option value="">همه ({filterField.label})</option>
            {choices.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        )}
      </div>
      <div className={`${card} overflow-x-auto !p-0`}>
        <table className="w-full whitespace-nowrap text-right text-sm text-navy">
          <thead className="bg-pale-green">
            <tr>
              {columns.map(([label], i) => <th key={label} className="p-3"><button type="button" onClick={() => setSort({ column: i, up: sort.column === i ? !sort.up : true })}>{label}{sort.column === i ? (sort.up ? ' ▲' : ' ▼') : ''}</button></th>)}
              <th className="p-3">عملیات</th>
            </tr>
          </thead>
          <tbody>
            {shown.slice(current * 8, current * 8 + 8).map((r) => (
              <tr key={r.id} className="border-t border-border-subtle">
                {columns.map(([label, get]) => <td key={label} className="p-3">{get(r).includes('@') ? get(r) : fa(get(r) || '—')}</td>)}
                <td className="flex gap-3 p-3">
                  <button type="button" className="text-jade-deep" onClick={() => { setEditing(r); setDone('') }}>ویرایش</button>
                  <button type="button" onClick={() => { if (confirm('حذف شود؟')) { repo.remove(name, r.id); setRows(repo.list(name)); setDone('حذف شد.') } }}>حذف</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {shown.length === 0 && <p className="p-6 text-center">موردی یافت نشد.</p>}
      </div>
      <div className="flex items-center gap-3 text-navy">
        <button type="button" disabled={current === 0} className="disabled:opacity-40" onClick={() => setPage(current - 1)}>قبلی</button>
        <span>صفحه {fa(current + 1)} از {fa(pages)}</span>
        <button type="button" disabled={current >= pages - 1} className="disabled:opacity-40" onClick={() => setPage(current + 1)}>بعدی</button>
      </div>
    </>
  )
}
