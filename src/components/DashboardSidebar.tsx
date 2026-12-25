import { Link, NavLink } from 'react-router-dom'

const ITEMS: Item[] = [
  { to: '/dashboard', icon: 'dashboard', label: 'داشبورد', end: true },
  { to: '/dashboard/courses', icon: 'menu_book', label: 'دوره‌ها' },
  { to: '/class/join', icon: 'videocam', label: 'کلاس‌ها' },
  { to: '/dashboard/assignments', icon: 'assignment', label: 'تکالیف' },
  { to: '/dashboard/exams', icon: 'quiz', label: 'آزمون‌ها' },
  { to: '/dashboard/grades', icon: 'grade', label: 'نمرات' },
  { to: '/dashboard/schedule', icon: 'calendar_month', label: 'برنامه' },
  { to: '/dashboard/attendance', icon: 'fact_check', label: 'حضور و غیاب' },
  { to: '/dashboard/messages', icon: 'chat', label: 'پیام‌ها' },
  { to: '/dashboard/announcements', icon: 'campaign', label: 'اطلاعیه‌ها' },
  { to: null, icon: 'settings', label: 'تنظیمات' },
]

type Item = { to: string | null; icon: string; label: string; end?: boolean }
const base = 'flex items-center gap-gutter-sm px-3 py-2.5 rounded font-label text-label-lg'

export default function DashboardSidebar() {
  return (
    <aside className="w-64 shrink-0 bg-card-white border-l border-border-subtle flex flex-col justify-between min-h-screen sticky top-0">
      <div className="p-gutter-lg flex flex-col gap-gutter-lg">
        <Link to="/" className="flex items-center gap-gutter-sm">
          <span className="w-10 h-10 rounded bg-navy text-light-on-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-[22px]">school</span>
          </span>
          <span className="font-title text-title-lg text-navy">آکادمی نوین</span>
        </Link>
        <nav aria-label="منوی پنل دانش‌پذیر" className="flex flex-col gap-1">
          {ITEMS.map((item) =>
            item.to === null ? (
              <a
                key={item.label}
                href="#"
                onClick={(e) => e.preventDefault()}
                className={`${base} text-light-on-surface-variant hover:bg-pale-green`}
              >
                <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                <span>{item.label}</span>
              </a>
            ) : (
            <NavLink
              key={item.label}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `${base} ${
                  isActive
                    ? 'bg-jade-tint text-jade-deep'
                    : 'text-light-on-surface-variant hover:bg-pale-green'
                }`
              }
            >
              <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
            ),
          )}
        </nav>
      </div>
    </aside>
  )
}
