import { Link } from 'react-router-dom'

export default function RegisterWelcomeDesktopPage() {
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
          {" "}
          <Link to="/" className="font-label text-label-lg text-light-on-surface-variant hover:text-navy flex items-center gap-1">
            <span className="material-symbols-outlined text-[18px]">
              arrow_forward
            </span>
            <span>
              بازگشت به سایت
            </span>
          </Link>
        </div>
      </header>
      <main className="flex-1 py-section-sm">
        <div className="max-w-[960px] mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <nav aria-label="مراحل ثبت‌نام" className="bg-card-white border border-border-subtle rounded-lg p-gutter-md grid grid-cols-6 gap-2">
            <div className="flex items-center gap-2 text-jade-deep rounded px-3 py-2">
              <span className="w-6 h-6 rounded-full bg-jade-tint text-jade-deep flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[14px]">
                  check
                </span>
              </span>
              <span className="font-label text-label-md">
                نوع حساب
              </span>
            </div>
            <div className="flex items-center gap-2 text-jade-deep rounded px-3 py-2">
              <span className="w-6 h-6 rounded-full bg-jade-tint text-jade-deep flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[14px]">
                  check
                </span>
              </span>
              <span className="font-label text-label-md">
                اطلاعات پایه
              </span>
            </div>
            <div className="flex items-center gap-2 text-jade-deep rounded px-3 py-2">
              <span className="w-6 h-6 rounded-full bg-jade-tint text-jade-deep flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[14px]">
                  check
                </span>
              </span>
              <span className="font-label text-label-md">
                تایید موبایل
              </span>
            </div>
            <div className="flex items-center gap-2 text-jade-deep rounded px-3 py-2">
              <span className="w-6 h-6 rounded-full bg-jade-tint text-jade-deep flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[14px]">
                  check
                </span>
              </span>
              <span className="font-label text-label-md">
                تایید ایمیل
              </span>
            </div>
            <div className="flex items-center gap-2 text-jade-deep rounded px-3 py-2">
              <span className="w-6 h-6 rounded-full bg-jade-tint text-jade-deep flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[14px]">
                  check
                </span>
              </span>
              <span className="font-label text-label-md">
                پروفایل
              </span>
            </div>
            <div className="flex items-center gap-2 bg-jade-tint text-jade-deep rounded px-3 py-2">
              <span className="w-6 h-6 rounded-full bg-jade-deep text-light-on-secondary font-label text-label-md flex items-center justify-center shrink-0 tabular-nums">
                ۶
              </span>
              <span className="font-label text-label-md">
                خوش‌آمدگویی
              </span>
            </div>
          </nav>
          <section className="bg-card-white border border-border-subtle rounded-lg p-gutter-xl flex flex-col items-center text-center gap-gutter-lg">
            <span className="w-16 h-16 rounded-full bg-jade-tint text-jade-deep flex items-center justify-center">
              <span className="material-symbols-outlined text-[36px]">
                celebration
              </span>
            </span>
            <div className="flex flex-col gap-2 max-w-xl">
              <h1 className="font-headline text-headline-lg text-navy">
                پارسا عزیز، به آکادمی نوین خوش آمدید!
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                حساب کاربری دانش‌پذیر شما با موفقیت فعال شد. از همین لحظه می‌توانید در دوره‌ها ثبت‌نام کنید و کلاس‌های خود را مدیریت نمایید.
              </p>
            </div>
            <div className="w-full grid grid-cols-3 gap-gutter-md text-right">
              <div className="bg-pale-green rounded-md p-gutter-md flex flex-col gap-1">
                <span className="font-label text-label-md text-jade-deep">
                  نقش حساب
                </span>
                {" "}
                <span className="font-title text-title-md text-navy">
                  دانش‌پذیر
                </span>
              </div>
              <div className="bg-pale-green rounded-md p-gutter-md flex flex-col gap-1">
                <span className="font-label text-label-md text-jade-deep">
                  تاریخ عضویت
                </span>
                {" "}
                <span className="font-title text-title-md text-navy tabular-nums">
                  ۲۳ آذر ۱۴۰۵
                </span>
              </div>
              <div className="bg-pale-green rounded-md p-gutter-md flex flex-col gap-1">
                <span className="font-label text-label-md text-jade-deep">
                  وضعیت تایید
                </span>
                {" "}
                <span className="font-title text-title-md text-navy">
                  موبایل و ایمیل تایید شده
                </span>
              </div>
            </div>
            <div className="flex items-center gap-gutter-md pt-gutter-sm">
              <Link to="/login" className="px-gutter-xl py-3 rounded bg-jade-deep text-light-on-secondary hover:bg-navy font-label text-label-lg">
                ورود به داشبورد یادگیری
              </Link>
              {" "}
              <Link to="/courses" className="px-gutter-xl py-3 rounded bg-pale-green text-navy hover:bg-jade-tint font-label text-label-lg">
                مشاهده دوره‌های پیشنهادی
              </Link>
            </div>
          </section>
          <p className="text-center font-label text-label-md text-light-on-surface-variant">
            اطلاعات شما مطابق با
            {" "}
            <a href="#" className="text-jade-deep underline" onClick={(e) => e.preventDefault()}>
              سیاست حریم خصوصی
            </a>
            {" "}
            محافظت می‌شود.
          </p>
        </div>
      </main>
      <footer className="bg-card-white border-t border-border-subtle py-4 px-gutter-lg">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between text-light-on-surface-variant">
          <p className="font-label text-label-md">
            © ۱۴۰۵ آکادمی نوین
          </p>
          <div className="flex items-center gap-gutter-lg">
            <a href="#" className="font-label text-label-md hover:text-navy" onClick={(e) => e.preventDefault()}>
              قوانین و مقررات
            </a>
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
