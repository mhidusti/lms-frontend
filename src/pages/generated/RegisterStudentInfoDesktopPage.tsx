import { Link } from 'react-router-dom'

export default function RegisterStudentInfoDesktopPage() {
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
              <span>
                بازگشت به سایت
              </span>
            </Link>
            {" "}
            <Link to="/login" className="px-gutter-md py-2 rounded border border-navy text-navy font-label text-label-lg">
              ورود به حساب
            </Link>
          </div>
        </div>
      </header>
      <main className="flex-1 py-section-sm">
        <div className="max-w-[960px] mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <nav aria-label="مراحل ثبت‌نام" className="bg-card-white border border-border-subtle rounded-lg p-gutter-md grid grid-cols-6 gap-2">
            <div className="flex items-center gap-2 text-jade-deep rounded px-3 py-2">
              <span className="w-6 h-6 rounded-full bg-jade-tint text-jade-deep font-label text-label-md flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[14px]">
                  check
                </span>
              </span>
              {" "}
              <span className="font-label text-label-md">
                نوع حساب
              </span>
            </div>
            <div className="flex items-center gap-2 bg-jade-tint text-jade-deep rounded px-3 py-2">
              <span className="w-6 h-6 rounded-full bg-jade-deep text-light-on-secondary font-label text-label-md flex items-center justify-center shrink-0 tabular-nums">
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
          <section className="bg-card-white border border-border-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-1">
              <h1 className="font-headline text-headline-lg text-navy">
                اطلاعات ثبت‌نام دانش‌پذیر
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                مشخصات زیر برای صدور گواهینامه و ارسال کدهای تایید استفاده می‌شود.
              </p>
            </div>
            <form className="grid grid-cols-2 gap-gutter-lg" onSubmit={(e) => e.preventDefault()}>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="r-fname" className="font-label text-label-lg text-navy">
                  نام
                </label>
                {" "}
                <input id="r-fname" type="text" defaultValue="پارسا" className="w-full rounded bg-warm-white border border-border-subtle px-4 py-3 font-body text-body-md" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="r-lname" className="font-label text-label-lg text-navy">
                  نام خانوادگی
                </label>
                {" "}
                <input id="r-lname" type="text" defaultValue="کریمی" className="w-full rounded bg-warm-white border border-border-subtle px-4 py-3 font-body text-body-md" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="r-mobile" className="font-label text-label-lg text-navy">
                  شماره موبایل
                </label>
                {" "}
                <input id="r-mobile" type="tel" defaultValue="۰۹۱۲۳۴۵۶۷۸۹" className="w-full rounded bg-warm-white border border-border-subtle px-4 py-3 font-body text-body-md tabular-nums" />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="r-email" className="font-label text-label-lg text-navy">
                  ایمیل
                </label>
                {" "}
                <input id="r-email" type="email" defaultValue="parsa.karimi@novinacademy.ir" className="w-full rounded bg-warm-white border border-border-subtle px-4 py-3 font-body text-body-md" />
              </div>
              <div className="col-span-2 flex flex-col gap-1.5">
                <label htmlFor="r-pw" className="font-label text-label-lg text-navy">
                  رمز عبور (حداقل ۸ کاراکتر)
                </label>
                {" "}
                <input id="r-pw" type="password" defaultValue="••••••••••" className="w-full rounded bg-warm-white border border-border-subtle px-4 py-3 font-body text-body-md" />
              </div>
              <label className="col-span-2 flex items-center gap-2 font-body text-body-md text-text-primary">
                <input type="checkbox" defaultChecked className="rounded border-border-subtle text-jade-deep focus:ring-jade-deep" />
                {" "}
                <span>
                  قوانین و مقررات استفاده از آکادمی نوین را مطالعه کرده و می‌پذیرم.
                </span>
              </label>
            </form>
            <div className="pt-gutter-md border-t border-border-subtle flex items-center justify-between">
              <Link to="/register/1" className="px-gutter-lg py-3 rounded border border-border-subtle text-navy hover:bg-pale-green font-label text-label-lg">
                مرحله قبل
              </Link>
              {" "}
              <Link to="/dashboard/courses/overview" className="px-gutter-xl py-3 rounded bg-jade-deep text-light-on-secondary hover:bg-navy font-label text-label-lg flex items-center gap-2">
                <span>
                  ادامه و ارسال کد تایید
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
