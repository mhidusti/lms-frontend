import { Link } from 'react-router-dom'

export default function GradesMobilePage() {
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-[884px] flex flex-col pb-20">
      <header className="h-16 bg-card-white border-b border-border-subtle px-gutter-md flex items-center justify-between sticky top-0 z-30">
        <span className="font-title text-title-md text-navy">
          نمرات و کارنامه
        </span>
        {" "}
        <button type="button" className="px-3 py-1.5 rounded bg-navy text-light-on-primary font-label text-label-md">
          کارنامه PDF
        </button>
      </header>
      <main className="flex-1 p-gutter-md flex flex-col gap-gutter-md">
        <section className="bg-navy text-light-on-primary rounded-md p-gutter-md flex items-center justify-between">
          <div>
            <span className="font-label text-label-md text-pale-green">
              معدل ترم پاییز ۱۴۰۵
            </span>
            <h1 className="font-title text-title-lg text-light-on-primary">
              وضعیت: قبول — ممتاز
            </h1>
          </div>
          <span className="font-headline text-headline-lg text-matte-gold tabular-nums">
            ۱۸.۶
          </span>
        </section>
        <section className="flex flex-col gap-gutter-sm">
          <h2 className="font-title text-title-md text-navy">
            نمرات دروس
          </h2>
          <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-title text-title-md text-navy">
                طراحی UI/UX
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-jade-tint text-jade-deep font-label text-label-md tabular-nums">
                ۱۹.۲
              </span>
            </div>
            <div className="flex justify-between font-label text-label-md text-light-on-surface-variant tabular-nums">
              <span>
                تکالیف: ۱۹.۵
              </span>
              <span>
                میان‌ترم: ۱۸.۵
              </span>
              <span>
                وضعیت: قبول
              </span>
            </div>
          </div>
          <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-title text-title-md text-navy">
                توسعه React
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-jade-tint text-jade-deep font-label text-label-md tabular-nums">
                ۱۸.۴
              </span>
            </div>
            <div className="flex justify-between font-label text-label-md text-light-on-surface-variant tabular-nums">
              <span>
                تکالیف: ۱۸.۸
              </span>
              <span>
                میان‌ترم: ۱۸.۰
              </span>
              <span>
                وضعیت: قبول
              </span>
            </div>
          </div>
        </section>
      </main>
      <nav aria-label="ناوبری پایین موبایل" className="fixed bottom-0 inset-x-0 h-16 bg-card-white border-t border-border-subtle grid grid-cols-5 items-center z-40">
        <Link to="/dashboard" className="flex flex-col items-center justify-center gap-0.5 text-light-on-surface-variant">
          <span className="material-symbols-outlined text-[20px]">
            dashboard
          </span>
          <span className="font-label text-label-sm">
            داشبورد
          </span>
        </Link>
        {" "}
        <Link to="/dashboard/courses" className="flex flex-col items-center justify-center gap-0.5 text-light-on-surface-variant">
          <span className="material-symbols-outlined text-[20px]">
            menu_book
          </span>
          <span className="font-label text-label-sm">
            دوره‌ها
          </span>
        </Link>
        {" "}
        <Link to="/dashboard/schedule" className="flex flex-col items-center justify-center gap-0.5 text-light-on-surface-variant">
          <span className="material-symbols-outlined text-[20px]">
            videocam
          </span>
          <span className="font-label text-label-sm">
            کلاس‌ها
          </span>
        </Link>
        {" "}
        <Link to="/dashboard/assignments" className="flex flex-col items-center justify-center gap-0.5 text-light-on-surface-variant">
          <span className="material-symbols-outlined text-[20px]">
            assignment
          </span>
          <span className="font-label text-label-sm">
            تکالیف
          </span>
        </Link>
        {" "}
        <Link to="/dashboard/grades" className="flex flex-col items-center justify-center gap-0.5 text-jade-deep">
          <span className="material-symbols-outlined text-[20px]">
            grade
          </span>
          <span className="font-label text-label-sm">
            نمرات
          </span>
        </Link>
      </nav>
    </div>
  )
}
