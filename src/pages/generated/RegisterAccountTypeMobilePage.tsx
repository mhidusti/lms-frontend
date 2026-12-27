import { Link, useNavigate } from 'react-router-dom'

export default function RegisterAccountTypeMobilePage() {
  const navigate = useNavigate()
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
            مرحله ۱ از ۶: انتخاب نوع حساب
          </span>
          {" "}
          <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
            ۱ / ۶
          </span>
        </div>
        <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-md">
          <h1 className="font-headline text-headline-sm text-navy">
            نوع حساب کاربری
          </h1>
          <div className="flex flex-col gap-gutter-sm">
            <button type="button" className="text-right p-3 rounded-md border-2 border-jade-deep bg-jade-tint flex items-center gap-3" onClick={() => navigate("/register/2")}>
              <span className="w-10 h-10 rounded bg-jade-deep text-light-on-secondary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]">
                  person
                </span>
              </span>
              <div>
                <p className="font-title text-title-md text-navy">
                  دانش‌پذیر
                </p>
                <p className="font-label text-label-md text-text-primary">
                  شرکت در دوره‌ها و کلاس‌های زنده
                </p>
              </div>
            </button>
            {" "}
            <button type="button" className="text-right p-3 rounded-md border border-border-subtle bg-warm-white flex items-center gap-3" onClick={() => navigate("/register/2")}>
              <span className="w-10 h-10 rounded bg-navy text-light-on-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]">
                  co_present
                </span>
              </span>
              <div>
                <p className="font-title text-title-md text-navy">
                  مدرس
                </p>
                <p className="font-label text-label-md text-light-on-surface-variant">
                  ساخت دوره و برگزاری کلاس
                </p>
              </div>
            </button>
            {" "}
            <button type="button" className="text-right p-3 rounded-md border border-border-subtle bg-warm-white flex items-center gap-3" onClick={() => navigate("/register/2")}>
              <span className="w-10 h-10 rounded bg-navy text-light-on-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]">
                  apartment
                </span>
              </span>
              <div>
                <p className="font-title text-title-md text-navy">
                  موسسه و مدرسه
                </p>
                <p className="font-label text-label-md text-light-on-surface-variant">
                  پنل سازمانی آموزش
                </p>
              </div>
            </button>
            {" "}
            <button type="button" className="text-right p-3 rounded-md border border-border-subtle bg-warm-white flex items-center gap-3" onClick={() => navigate("/register/2")}>
              <span className="w-10 h-10 rounded bg-navy text-light-on-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]">
                  family_restroom
                </span>
              </span>
              <div>
                <p className="font-title text-title-md text-navy">
                  والدین
                </p>
                <p className="font-label text-label-md text-light-on-surface-variant">
                  پیگیری پیشرفت تحصیلی
                </p>
              </div>
            </button>
          </div>
          <div className="flex items-center gap-gutter-sm pt-2">
            <Link to="/register/2" className="flex-1 py-2.5 rounded border border-border-subtle text-center font-label text-label-md text-light-on-surface-variant">
              بازگشت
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
