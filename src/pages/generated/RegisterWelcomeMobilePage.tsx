import { Link } from 'react-router-dom'

export default function RegisterWelcomeMobilePage() {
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
          <a href="#" className="font-label text-label-md text-jade-deep" onClick={(e) => e.preventDefault()}>
            سایت
          </a>
        </div>
      </header>
      <main className="flex-1 px-gutter-md py-gutter-lg flex flex-col gap-gutter-md">
        <div className="bg-card-white border border-border-subtle rounded-md p-3 flex items-center justify-between">
          <span className="font-label text-label-md text-jade-deep">
            مرحله ۶ از ۶: تکمیل ثبت‌نام
          </span>
          {" "}
          <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
            ۶ / ۶
          </span>
        </div>
        <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col items-center text-center gap-gutter-md">
          <span className="w-14 h-14 rounded-full bg-jade-tint text-jade-deep flex items-center justify-center">
            <span className="material-symbols-outlined text-[28px]">
              celebration
            </span>
          </span>
          <h1 className="font-headline text-headline-sm text-navy">
            پارسا عزیز، خوش آمدید!
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            حساب کاربری دانش‌پذیر شما با موفقیت فعال شد.
          </p>
          <Link to="/login" className="w-full py-3 rounded bg-jade-deep text-light-on-secondary font-label text-label-lg">
            ورود به داشبورد یادگیری
          </Link>
          {" "}
          <Link to="/courses" className="w-full py-2.5 rounded bg-pale-green text-navy font-label text-label-md">
            مشاهده دوره‌ها
          </Link>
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
