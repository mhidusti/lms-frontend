"use client"
import Link from 'next/link'
import { repo } from '@/services/instructor'
import BarChart from './BarChart'
import { card } from './ui'
import { attendanceRate, average, fa, gradeAverage, percent, score } from './stats'

export default function InstructorDashboardPage() {
  const courses = repo.list('courses'), students = repo.list('students'), classes = repo.list('classes')
  const ids = students.map((s) => s.id)
  const upcoming = classes.filter((c) => c.status === 'برنامه‌ریزی‌شده').sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`))
  const of = (courseId: string) => students.filter((s) => s.courseId === courseId).map((s) => s.id)
  const risk = students.filter((s) => (attendanceRate([s.id]) ?? 100) < 70 || (average([gradeAverage([s.id]) ?? 20]) ?? 20) < 12)
  const stats: [string, string, string][] = [
    ['کل دوره‌ها', fa(courses.length), 'courses'], ['دوره‌های فعال', fa(courses.filter((c) => c.status === 'منتشرشده').length), 'courses'],
    ['دانشجویان', fa(students.length), 'students'], ['کلاس‌های برگزارشده', fa(classes.filter((c) => c.status === 'برگزارشده').length), 'classes'],
    ['کلاس‌های پیش رو', fa(upcoming.length), 'classes'], ['تکالیف فعال', fa(repo.list('assignments').filter((a) => a.status === 'فعال').length), 'assignments'],
    ['آزمون‌های فعال', fa(repo.list('exams').filter((e) => e.status === 'منتشرشده').length), 'exams'],
    ['میانگین حضور', percent(attendanceRate(ids)), 'attendance'], ['میانگین نمرات', score(gradeAverage(ids)), 'grades'],
  ]
  const lists: [string, string, string[]][] = [
    ['کلاس‌های پیش رو', 'classes', upcoming.slice(0, 5).map((c) => `${c.title} — ${fa(c.date)} ساعت ${fa(c.time)}`)],
    ['دانشجویان نیازمند پیگیری', 'students', risk.slice(0, 6).map((s) => `${s.title} — حضور ${percent(attendanceRate([s.id]))}، معدل ${score(gradeAverage([s.id]))}`)],
    ['آخرین ثبت‌نام‌ها', 'students', [...students].sort((a, b) => b.joined.localeCompare(a.joined)).slice(0, 5).map((s) => `${s.title} — ${fa(s.joined)}`)],
    ['اطلاعیه‌های اخیر', 'announcements', repo.list('announcements').slice(-5).map((a) => `${a.title} — ${fa(a.date)}`)],
  ]
  return (
    <>
      <h1 className="font-title text-title-lg text-navy">داشبورد</h1>
      <section className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        {stats.map(([label, value, to]) => <Link key={label} href={`/instructor/${to}`} className={card}><p className="text-navy opacity-60">{label}</p><p className="font-title text-title-lg text-navy">{value}</p></Link>)}
      </section>
      <div className="grid gap-4 lg:grid-cols-2">
        <BarChart title="دانشجویان هر دوره" data={courses.map((c) => [c.title, of(c.id).length])} />
        <BarChart title="درصد حضور هر دوره" data={courses.map((c) => [c.title, attendanceRate(of(c.id)) ?? 0])} />
        <BarChart title="میانگین نمره هر دوره" data={courses.map((c) => [c.title, gradeAverage(of(c.id)) ?? 0])} />
        <BarChart title="وضعیت دوره‌ها" data={[...new Set(courses.map((c) => c.status))].map((s) => [s, courses.filter((c) => c.status === s).length])} />
        {lists.map(([heading, to, items]) => (
          <section key={heading} className={`${card} text-navy`}>
            <Link href={`/instructor/${to}`} className="font-title text-title-md">{heading}</Link>
            {items.map((item) => <p key={item} className="border-b border-border-subtle py-2 text-sm">{item}</p>)}
            {items.length === 0 && <p className="py-2 text-sm">موردی نیست.</p>}
          </section>
        ))}
      </div>
    </>
  )
}
