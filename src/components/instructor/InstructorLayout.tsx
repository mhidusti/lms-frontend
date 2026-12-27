"use client"
import { useEffect, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import type { User } from '@/types'
import { authService } from '@/services/auth'

export const menu = [
  ['', 'dashboard', 'داشبورد'], ['courses', 'menu_book', 'دوره‌ها'], ['lessons', 'play_circle', 'جلسات آموزشی'],
  ['classes', 'videocam', 'کلاس‌ها'], ['students', 'group', 'دانشجویان'], ['attendance', 'fact_check', 'حضور و غیاب'],
  ['assignments', 'assignment', 'تکالیف'], ['exams', 'quiz', 'آزمون‌ها'], ['grades', 'grade', 'نمرات'],
  ['announcements', 'campaign', 'اطلاعیه‌ها'], ['profile', 'person', 'پروفایل'],
]

export default function InstructorLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const router = useRouter()
  const path = usePathname()
  const [user, setUser] = useState<User | null>(null)
  // UI guard only: a real backend must enforce this on every request.
  useEffect(() => {
    const current = authService.current()
    if (current?.role === 'teacher') setUser(current)
    else router.replace('/instructor/login')
  }, [path, router])
  if (!user) return <p role="status" className="p-8 text-center">در حال بارگذاری…</p>
  return (
    <div dir="rtl" className="flex min-h-screen bg-warm-white font-body">
      <aside className={`${open ? 'fixed inset-y-0 right-0 z-50 shadow-lg' : 'hidden'} w-64 shrink-0 overflow-y-auto border-l border-border-subtle bg-card-white p-4 lg:sticky lg:top-0 lg:block lg:h-screen`}>
        <Link href="/instructor" className="mb-4 block font-title text-title-lg text-navy">پنل استاد</Link>
        <nav className="flex flex-col gap-1">
          {menu.map(([segment, icon, label]) => {
            const href = segment ? `/instructor/${segment}` : '/instructor'
            return (
              <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={path === href ? 'page' : undefined}
                className={`flex items-center gap-2 rounded px-3 py-2 ${path === href ? 'bg-jade-tint text-jade-deep' : 'text-navy hover:bg-pale-green'}`}>
                <span className="material-symbols-outlined">{icon}</span>{label}
              </Link>
            )
          })}
        </nav>
      </aside>
      {open && <button type="button" aria-label="بستن منو" className="fixed inset-0 z-40 bg-navy/50 lg:hidden" onClick={() => setOpen(false)} />}
      <div className="min-w-0 flex-1">
        <header className="flex h-16 items-center justify-between border-b border-border-subtle bg-card-white px-4 text-navy">
          <button type="button" aria-label="منو" className="material-symbols-outlined lg:invisible" onClick={() => setOpen(true)}>menu</button>
          <span>{user.name}</span>
          <button type="button" onClick={() => { authService.logout(); router.push('/instructor/login') }}>خروج</button>
        </header>
        <main className="flex flex-col gap-4 p-4 lg:p-6">{children}</main>
      </div>
    </div>
  )
}
