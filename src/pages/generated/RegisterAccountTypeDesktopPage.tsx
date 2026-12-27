import { Link, useNavigate } from 'react-router-dom'

export default function RegisterAccountTypeDesktopPage() {
  const navigate = useNavigate()
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-screen flex flex-col">
      <header className="bg-card-white border-b border-border-subtle">
        <div className="max-w-[1200px] mx-auto px-gutter-lg h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-gutter-sm">
            <span className="w-10 h-10 rounded bg-navy text-light-on-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-[22px]">
                school
              </span>
            </span>
            {" "}
            <span className="font-title text-title-lg text-navy">
              آکادمی نوین
            </span>
          </Link>
          <div className="flex items-center gap-gutter-lg">
            <Link to="/" className="font-label text-label-lg text-light-on-surface-variant hover:text-navy flex items-center gap-1">
              <span className="material-symbols-outlined text-[18px]">
                arrow_forward
              </span>
              {" "}
              <span>
                بازگشت به سایت
              </span>
            </Link>
            {" "}
            <Link to="/login" className="px-gutter-md py-2 rounded border border-navy text-navy hover:bg-pale-green font-label text-label-lg">
              ورود به حساب
            </Link>
          </div>
        </div>
      </header>
      <main className="flex-1 py-section-sm">
        <div className="max-w-[960px] mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <nav aria-label="مراحل ثبت‌نام" className="bg-card-white border border-border-subtle rounded-lg p-gutter-md grid grid-cols-6 gap-2">
            <div className="flex items-center gap-2 bg-jade-tint text-jade-deep rounded px-3 py-2">
              <span className="w-6 h-6 rounded-full bg-jade-deep text-light-on-secondary font-label text-label-md flex items-center justify-center shrink-0 tabular-nums">
                ۱
              </span>
              {" "}
              <span className="font-label text-label-md">
                نوع حساب
              </span>
            </div>
            <div className="flex items-center gap-2 text-light-on-surface-variant rounded px-3 py-2">
              <span className="w-6 h-6 rounded-full bg-pale-green text-navy font-label text-label-md flex items-center justify-center shrink-0 tabular-nums">
                ۲
              </span>
              {" "}
              <span className="font-label text-label-md">
                اطلاعات پایه
              </span>
            </div>
            <div className="flex items-center gap-2 text-light-on-surface-variant rounded px-3 py-2">
              <span className="w-6 h-6 rounded-full bg-pale-green text-navy font-label text-label-md flex items-center justify-center shrink-0 tabular-nums">
                ۳
              </span>
              {" "}
              <span className="font-label text-label-md">
                تایید موبایل
              </span>
            </div>
            <div className="flex items-center gap-2 text-light-on-surface-variant rounded px-3 py-2">
              <span className="w-6 h-6 rounded-full bg-pale-green text-navy font-label text-label-md flex items-center justify-center shrink-0 tabular-nums">
                ۴
              </span>
              {" "}
              <span className="font-label text-label-md">
                تایید ایمیل
              </span>
            </div>
            <div className="flex items-center gap-2 text-light-on-surface-variant rounded px-3 py-2">
              <span className="w-6 h-6 rounded-full bg-pale-green text-navy font-label text-label-md flex items-center justify-center shrink-0 tabular-nums">
                ۵
              </span>
              {" "}
              <span className="font-label text-label-md">
                پروفایل
              </span>
            </div>
            <div className="flex items-center gap-2 text-light-on-surface-variant rounded px-3 py-2">
              <span className="w-6 h-6 rounded-full bg-pale-green text-navy font-label text-label-md flex items-center justify-center shrink-0 tabular-nums">
                ۶
              </span>
              {" "}
              <span className="font-label text-label-md">
                خوش‌آمدگویی
              </span>
            </div>
          </nav>
          <section className="bg-card-white border border-border-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-1">
              <h1 className="font-headline text-headline-lg text-navy">
                نوع حساب کاربری خود را انتخاب کنید
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                محیط کاربری و ابزارهای آکادمی نوین متناسب با نقش شما تنظیم می‌شود.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-gutter-lg">
              <button type="button" className="role-card text-right p-gutter-lg rounded-lg border-2 border-jade-deep bg-jade-tint flex items-start gap-gutter-md" onClick={() => navigate("/register/2")}>
                <span className="w-12 h-12 rounded-md bg-jade-deep text-light-on-secondary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">
                    person
                  </span>
                </span>
                <div className="flex flex-col gap-1">
                  <span className="font-title text-title-lg text-navy">
                    دانش‌پذیر
                  </span>
                  {" "}
                  <span className="font-body text-body-md text-text-primary">
                    شرکت در دوره‌ها، کلاس‌های زنده، آزمون‌ها و دریافت گواهینامه.
                  </span>
                </div>
              </button>
              {" "}
              <button type="button" className="role-card text-right p-gutter-lg rounded-lg border border-border-subtle bg-warm-white hover:bg-pale-green flex items-start gap-gutter-md" onClick={() => navigate("/register/2")}>
                <span className="w-12 h-12 rounded-md bg-navy text-light-on-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">
                    co_present
                  </span>
                </span>
                <div className="flex flex-col gap-1">
                  <span className="font-title text-title-lg text-navy">
                    مدرس
                  </span>
                  {" "}
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    ساخت دوره آموزشی، برگزاری کلاس آنلاین و مدیریت تمرین‌ها.
                  </span>
                </div>
              </button>
              {" "}
              <button type="button" className="role-card text-right p-gutter-lg rounded-lg border border-border-subtle bg-warm-white hover:bg-pale-green flex items-start gap-gutter-md" onClick={() => navigate("/register/2")}>
                <span className="w-12 h-12 rounded-md bg-navy text-light-on-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">
                    apartment
                  </span>
                </span>
                <div className="flex flex-col gap-1">
                  <span className="font-title text-title-lg text-navy">
                    موسسه و مدرسه
                  </span>
                  {" "}
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    راه‌اندازی آکادمی سازمانی، پنل اساتید و گزارش‌های پیشرفت.
                  </span>
                </div>
              </button>
              {" "}
              <button type="button" className="role-card text-right p-gutter-lg rounded-lg border border-border-subtle bg-warm-white hover:bg-pale-green flex items-start gap-gutter-md" onClick={() => navigate("/register/2")}>
                <span className="w-12 h-12 rounded-md bg-navy text-light-on-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">
                    family_restroom
                  </span>
                </span>
                <div className="flex flex-col gap-1">
                  <span className="font-title text-title-lg text-navy">
                    والدین
                  </span>
                  {" "}
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    پیگیری حضور در کلاس، کارنامه و روند پیشرفت تحصیلی فرزند.
                  </span>
                </div>
              </button>
            </div>
            <div className="pt-gutter-md border-t border-border-subtle flex items-center justify-between">
              <Link to="/register/2" className="px-gutter-lg py-3 rounded border border-border-subtle text-light-on-surface-variant hover:bg-pale-green font-label text-label-lg">
                بازگشت
              </Link>
              {" "}
              <Link to="/dashboard/courses/overview" className="px-gutter-xl py-3 rounded bg-jade-deep text-light-on-secondary hover:bg-navy font-label text-label-lg flex items-center gap-2">
                <span>
                  ادامه به مرحله بعد
                </span>
                {" "}
                <span className="material-symbols-outlined text-[18px]">
                  arrow_back
                </span>
              </Link>
            </div>
          </section>
          <p className="text-center font-label text-label-md text-light-on-surface-variant">
            اطلاعات شما مطابق با
            {" "}
            <Link to="/register/2" className="text-jade-deep underline">
              سیاست حریم خصوصی آکادمی نوین
            </Link>
            {" "}
            نگهداری می‌شود.
          </p>
        </div>
      </main>
      <footer className="bg-card-white border-t border-border-subtle py-4 px-gutter-lg">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between text-light-on-surface-variant">
          <p className="font-label text-label-md">
            © ۱۴۰۵ آکادمی نوین
          </p>
          <div className="flex items-center gap-gutter-lg">
            <Link to="/register/2" className="font-label text-label-md hover:text-navy">
              قوانین و مقررات
            </Link>
            {" "}
            <Link to="/contact" className="font-label text-label-md hover:text-navy">
              پشتیبانی
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
