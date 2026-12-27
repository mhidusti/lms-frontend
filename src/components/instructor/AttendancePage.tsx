"use client"
import { useState } from 'react'
import { repo, type Row } from '@/services/instructor'
import { card, input, primary } from './ui'
import { attendanceRate, downloadCsv, fa, percent } from './stats'

const STATUSES = ['حاضر', 'غایب', 'تأخیر', 'مرخصی موجه', 'غیبت غیرموجه', 'حضور آنلاین']
type Draft = Record<string, Record<string, string>>

export default function InstructorAttendancePage() {
  const classes = repo.list('classes')
  const [classId, setClassId] = useState(classes[0]?.id ?? '')
  const [records, setRecords] = useState<Row[]>(() => repo.list('attendance'))
  const [draft, setDraft] = useState<Draft>({})
  const [picked, setPicked] = useState<string[]>([])
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('')
  const [saved, setSaved] = useState(false)

  const session = classes.find((c) => c.id === classId)
  const students = repo.list('students').filter((s) => s.courseId === session?.courseId)
  const stored = (studentId: string) => records.find((r) => r.classId === classId && r.studentId === studentId)
  const value = (studentId: string, field: string) => draft[studentId]?.[field] ?? stored(studentId)?.[field] ?? ''
  const change = (ids: string[], field: string, v: string) => {
    setSaved(false)
    setDraft((d) => ids.reduce<Draft>((next, id) => ({ ...next, [id]: { ...next[id], [field]: v } }), d))
  }
  function save() {
    Object.entries(draft).forEach(([studentId, v]) => repo.save('attendance', stored(studentId) ? v : { ...v, classId, studentId }, stored(studentId)?.id))
    setRecords(repo.list('attendance'))
    setDraft({})
    setSaved(true)
  }
  const count = (status: string) => students.filter((s) => value(s.id, 'status') === status).length
  const shown = students.filter((s) => `${s.title} ${s.code}`.includes(query.trim()) && (!filter || value(s.id, 'status') === filter))

  return (
    <>
      <h1 className="font-title text-title-lg text-navy">حضور و غیاب</h1>
      <select aria-label="جلسه" className={input} value={classId} onChange={(e) => { if (Object.keys(draft).length && !confirm('تغییرات ذخیره‌نشده حذف شود؟')) return; setClassId(e.target.value); setDraft({}); setPicked([]) }}>
        {classes.map((c) => <option key={c.id} value={c.id}>{c.title} — {fa(c.date)}</option>)}
      </select>
      <section className="grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-8">
        {[['کل', fa(students.length)], ...STATUSES.map((s) => [s, fa(count(s))]), ['حضور کلی', percent(attendanceRate(students.map((s) => s.id)))]].map(([l, v]) => <div key={l} className={card}><p className="text-sm text-navy opacity-60">{l}</p><p className="font-title text-title-md text-navy">{v}</p></div>)}
      </section>
      <div className="flex flex-wrap gap-2">
        <input type="search" placeholder="جست‌وجوی دانشجو..." value={query} onChange={(e) => setQuery(e.target.value)} className={`${input} md:!w-56`} />
        <select aria-label="فیلتر وضعیت" value={filter} onChange={(e) => setFilter(e.target.value)} className={`${input} md:!w-44`}><option value="">همه وضعیت‌ها</option>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
        <button type="button" className={card} onClick={() => change(students.map((s) => s.id), 'status', 'حاضر')}>حضور همه</button>
        <select aria-label="وضعیت گروهی" value="" disabled={picked.length === 0} onChange={(e) => change(picked, 'status', e.target.value)} className={`${input} md:!w-52`}><option value="">وضعیت گروهی ({fa(picked.length)})</option>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
        <button type="button" className={card} onClick={() => window.print()}>چاپ / PDF</button>
        <button type="button" className={card} onClick={() => downloadCsv('attendance', [['نام', 'شناسه', 'وضعیت', 'ورود', 'تأخیر', 'توضیحات'], ...shown.map((s) => [s.title, s.code, ...['status', 'time', 'delay', 'note'].map((f) => value(s.id, f))])])}>خروجی CSV</button>
      </div>
      <div className={`${card} overflow-x-auto !p-0`}>
        <table className="w-full whitespace-nowrap text-right text-sm text-navy">
          <thead className="bg-pale-green"><tr>{['انتخاب', 'ردیف', 'دانشجو', 'شناسه', 'تماس', 'وضعیت', 'ساعت ورود', 'تأخیر (دقیقه)', 'توضیحات', 'حضور کل'].map((h) => <th key={h} className="p-2">{h}</th>)}</tr></thead>
          <tbody>
            {shown.map((s, i) => (
              <tr key={s.id} className="border-t border-border-subtle">
                <td className="p-2"><input type="checkbox" aria-label={s.title} checked={picked.includes(s.id)} onChange={(e) => setPicked(e.target.checked ? [...picked, s.id] : picked.filter((x) => x !== s.id))} /></td>
                <td className="p-2">{fa(i + 1)}</td>
                <td className="p-2"><span className="ml-2 inline-grid h-8 w-8 place-items-center rounded-full bg-jade-tint">{s.title[0]}</span>{s.title}</td>
                <td className="p-2">{fa(s.code)}</td>
                <td className="p-2" dir="ltr">{fa(s.phone)}</td>
                <td className="p-2"><select aria-label="وضعیت" className={`${input} !w-36`} value={value(s.id, 'status')} onChange={(e) => change([s.id], 'status', e.target.value)}><option value="">ثبت نشده</option>{STATUSES.map((x) => <option key={x}>{x}</option>)}</select></td>
                {['time', 'delay', 'note'].map((field) => <td key={field} className="p-2"><input aria-label={field} type={field === 'time' ? 'time' : field === 'delay' ? 'number' : 'text'} min={0} className={`${input} ${field === 'note' ? '!w-44' : '!w-28'}`} value={value(s.id, field)} onChange={(e) => change([s.id], field, e.target.value)} /></td>)}
                <td className="p-2">{percent(attendanceRate([s.id]))}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {shown.length === 0 && <p className="p-6 text-center">دانشجویی یافت نشد.</p>}
      </div>
      <div className="flex items-center gap-3">
        <button type="button" className={`${primary} disabled:opacity-40`} disabled={Object.keys(draft).length === 0} onClick={save}>ذخیره تغییرات</button>
        <button type="button" className="text-navy" onClick={() => setDraft({})}>لغو تغییرات</button>
        {saved && <span role="status" className="text-jade-deep">ذخیره شد.</span>}
      </div>
    </>
  )
}
