import { useState } from 'react'
import { repo } from '../../services/instructor'
import { card, input } from '../../components/instructor/ui'

export default function InstructorAttendancePage() {
  const classes = repo.list('classes')
  const [classId, setClassId] = useState('')
  const [marks, setMarks] = useState(() => repo.list('attendance'))
  const session = classes.find((c) => c.id === classId)
  const students = repo.list('students').filter((s) => s.courseId === session?.courseId)
  const markOf = (studentId: string) => marks.find((m) => m.classId === classId && m.studentId === studentId)

  function mark(studentId: string, status: string) {
    repo.save('attendance', { classId, studentId, status }, markOf(studentId)?.id)
    setMarks(repo.list('attendance'))
  }
  function percent(studentId: string) {
    const own = marks.filter((m) => m.studentId === studentId)
    return own.length ? `${Math.round((own.filter((m) => m.status !== 'غایب').length / own.length) * 100)}٪` : '—'
  }

  return (
    <>
      <h1 className="font-title text-title-lg text-navy">حضور و غیاب</h1>
      <select aria-label="جلسه" className={input} value={classId} onChange={(e) => setClassId(e.target.value)}>
        <option value="">جلسه را انتخاب کنید</option>
        {classes.map((c) => <option key={c.id} value={c.id}>{c.title} - {c.date}</option>)}
      </select>
      {session && students.length === 0 && <p className={card}>برای این دوره دانشجویی ثبت نشده است.</p>}
      {students.map((s) => (
        <div key={s.id} className={`${card} flex flex-wrap items-center justify-between gap-2 text-navy`}>
          <span>{s.title} (حضور کل: {percent(s.id)})</span>
          <div className="flex gap-2">
            {['حاضر', 'تأخیر', 'غایب'].map((status) => (
              <button key={status} type="button" aria-pressed={markOf(s.id)?.status === status} onClick={() => mark(s.id, status)}
                className={`rounded-full px-3 py-1 ${markOf(s.id)?.status === status ? 'bg-navy text-white' : 'bg-pale-green'}`}>{status}</button>
            ))}
          </div>
        </div>
      ))}
    </>
  )
}
