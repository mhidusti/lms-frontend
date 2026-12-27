import { Link } from 'react-router-dom'

export default function ClassEndedMobilePage() {
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-[884px] flex flex-col">
      <header className="h-16 bg-card-white border-b border-border-subtle px-gutter-md flex items-center justify-between">
        <span className="font-title text-title-md text-navy">
          پایان کلاس
        </span>
        {" "}
        <Link to="/dashboard" className="font-label text-label-md text-jade-deep">
          داشبورد
        </Link>
      </header>
      <main className="flex-1 p-gutter-md flex flex-col gap-gutter-md">
        <section className="bg-navy text-light-on-primary rounded-md p-gutter-md flex flex-col gap-2">
          <h1 className="font-title text-title-lg text-light-on-primary">
            کلاس با موفقیت پایان یافت
          </h1>
          <p className="font-label text-label-md text-pale-green tabular-nums">
            مدت زمان: ۱ ساعت و ۲۴ دقیقه • وضعیت: حاضر
          </p>
        </section>
        <section className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex flex-col gap-gutter-sm">
          <h2 className="font-title text-title-md text-navy">
            فایل‌ها و ضبط کلاس
          </h2>
          <div className="p-3 rounded bg-pale-green flex items-center justify-between">
            <span className="font-body text-body-md text-navy">
              اسلایدهای جلسه (PDF)
            </span>
            <a href="#" className="font-label text-label-md text-jade-deep" onClick={(e) => e.preventDefault()}>
              دریافت
            </a>
          </div>
          <div className="p-3 rounded bg-warm-white border border-border-subtle">
            <span className="font-body text-body-md text-navy">
              ویدیو ضبط‌شده تا ۱۰ دقیقه دیگر آماده می‌شود.
            </span>
          </div>
        </section>
        <section className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex flex-col gap-2">
          <span className="font-label text-label-md text-jade-deep">
            جلسه بعدی
          </span>
          <p className="font-title text-title-md text-navy">
            چهارشنبه ۲۵ آذر • ساعت ۱۶:۰۰
          </p>
          <Link to="/dashboard/courses/overview" className="w-full py-2.5 rounded bg-jade-deep text-light-on-secondary text-center font-label text-label-lg">
            بازگشت به دوره
          </Link>
        </section>
      </main>
      <footer className="bg-card-white border-t border-border-subtle px-gutter-md py-3 flex items-center justify-between text-light-on-surface-variant font-label text-label-md">
        <span>
          پشتیبانی
        </span>
        {" "}
        <span className="tabular-nums">
          نسخه ۲.۴.۰
        </span>
      </footer>
    </div>
  )
}
