import { Link } from 'react-router-dom'

export default function LogoutMobilePage() {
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
          <Link to="/" className="font-label text-label-md text-jade-deep">
            صفحه اصلی
          </Link>
        </div>
      </header>
      <main className="flex-1 px-gutter-md py-gutter-xl flex flex-col justify-center">
        <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col items-center text-center gap-gutter-md">
          <span className="w-12 h-12 rounded-full bg-jade-tint text-jade-deep flex items-center justify-center">
            <span className="material-symbols-outlined text-[24px]">
              logout
            </span>
          </span>
          <h1 className="font-headline text-headline-sm text-navy">
            با موفقیت خارج شدید
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            نشست شما بسته شد و اطلاعات دوره‌ها ذخیره ماند.
          </p>
          <Link to="/login" className="w-full py-3 rounded bg-jade-deep text-light-on-secondary font-label text-label-lg">
            ورود مجدد
          </Link>
          {" "}
          <Link to="/" className="w-full py-2.5 rounded bg-pale-green text-navy font-label text-label-md">
            بازگشت به سایت
          </Link>
        </div>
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
