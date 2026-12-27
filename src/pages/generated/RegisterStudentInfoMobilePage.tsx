import { Link } from 'react-router-dom'

export default function RegisterStudentInfoMobilePage() {
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-[884px] flex flex-col">
      <header className="bg-card-white border-b border-border-subtle">
        <div className="px-gutter-md h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-gutter-sm">
            <span className="w-9 h-9 rounded bg-navy text-light-on-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">
                school
              </span>
            </span>
            {" "}
            <span className="font-title text-title-md text-navy">
              آکادمی نوین
            </span>
          </Link>
          {" "}
          <Link to="/login" className="font-label text-label-md text-jade-deep">
            ورود
          </Link>
        </div>
      </header>
      <main className="flex-1 px-gutter-md py-gutter-lg flex flex-col gap-gutter-md">
        <div className="bg-card-white border border-border-subtle rounded-md p-3 flex items-center justify-between">
          <span className="font-label text-label-md text-jade-deep">
            مرحله ۲ از ۶: اطلاعات پایه
          </span>
          {" "}
          <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
            ۲ / ۶
          </span>
        </div>
        <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
          <h1 className="font-headline text-headline-sm text-navy">
            اطلاعات ثبت‌نام
          </h1>
          <div className="flex flex-col gap-1">
            <label className="font-label text-label-md text-navy">
              نام و نام خانوادگی
            </label>
            <input type="text" defaultValue="پارسا کریمی" className="w-full rounded bg-warm-white border border-border-subtle px-3 py-2.5 font-body text-body-md" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="font-label text-label-md text-navy">
              شماره موبایل
            </label>
            <input type="tel" defaultValue="۰۹۱۲۳۴۵۶۷۸۹" className="w-full rounded bg-warm-white border border-border-subtle px-3 py-2.5 font-body text-body-md tabular-nums" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="font-label text-label-md text-navy">
              ایمیل
            </label>
            <input type="email" defaultValue="parsa@novinacademy.ir" className="w-full rounded bg-warm-white border border-border-subtle px-3 py-2.5 font-body text-body-md" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="font-label text-label-md text-navy">
              رمز عبور
            </label>
            <input type="password" defaultValue="••••••••" className="w-full rounded bg-warm-white border border-border-subtle px-3 py-2.5 font-body text-body-md" />
          </div>
          <div className="flex items-center gap-gutter-sm pt-2">
            <Link to="/register/1" className="flex-1 py-2.5 rounded border border-border-subtle text-center font-label text-label-md text-navy">
              مرحله قبل
            </Link>
            {" "}
            <Link to="/dashboard/courses/overview" className="flex-1 py-2.5 rounded bg-jade-deep text-light-on-secondary text-center font-label text-label-lg">
              ادامه
            </Link>
          </div>
        </div>
        <p className="text-center font-label text-label-md text-light-on-surface-variant">
          اطلاعات شما محرمانه می‌ماند.
        </p>
      </main>
      <footer className="bg-card-white border-t border-border-subtle py-3 px-gutter-md flex items-center justify-between text-light-on-surface-variant">
        <span className="font-label text-label-md">
          © ۱۴۰۵ آکادمی نوین
        </span>
        {" "}
        <Link to="/contact" className="font-label text-label-md">
          پشتیبانی
        </Link>
      </footer>
    </div>
  )
}
