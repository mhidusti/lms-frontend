import { Link } from 'react-router-dom'
import { repo } from '../../services/instructor'
import { card } from '../../components/instructor/ui'

export default function InstructorDashboardPage() {
  const courses = repo.list('courses')
  const classes = repo.list('classes')
  const marks = repo.list('attendance')
  const present = marks.filter((m) => m.status !== 'غایب').length
  const upcoming = classes.filter((c) => c.status === 'برنامه‌ریزی‌شده').sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`))
  const stats: [string, string, string][] = [
    ['دوره‌های منتشرشده', String(courses.filter((c) => c.status === 'منتشرشده').length), 'courses'],
    ['دانشجویان', String(repo.list('students').length), 'students'],
    ['کلاس‌های پیش رو', String(upcoming.length), 'classes'],
    ['جلسات برگزارشده', String(classes.filter((c) => c.status === 'برگزارشده').length), 'classes'],
    ['میانگین حضور', marks.length ? `${Math.round((present / marks.length) * 100)}٪` : '—', 'attendance'],
    ['درخواست‌های ثبت‌نام', 'نیازمند API', 'students'],
  ]
  return (
    <>
      <h1 className="font-title text-title-lg text-navy">داشبورد</h1>
      <section className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {stats.map(([label, value, to]) => (
          <Link key={label} to={`/instructor/${to}`} className={card}><p className="text-navy opacity-60">{label}</p><p className="font-title text-title-lg text-navy">{value}</p></Link>
        ))}
      </section>
      <section className={card}>
        <h2 className="mb-2 font-title text-title-md text-navy">کلاس‌های بعدی</h2>
        {upcoming.slice(0, 5).map((c) => <p key={c.id} className="text-navy">{c.title}: <bdi>{c.date} {c.time}</bdi></p>)}
        {upcoming.length === 0 && <Link to="/instructor/classes" className="text-jade-deep">اولین جلسه را زمان‌بندی کنید</Link>}
      </section>
    </>
  )
}
