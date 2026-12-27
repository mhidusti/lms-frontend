import { Link } from 'react-router-dom'

export default function RegisterPhoneVerificationMobilePage() {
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
            مرحله ۳ از ۶: تایید موبایل
          </span>
          {" "}
          <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
            ۳ / ۶
          </span>
        </div>
        <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-md">
          <h1 className="font-headline text-headline-sm text-navy">
            کد تایید موبایل
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
            کد ۶ رقمی ارسال‌شده به ۰۹۱۲۳۴۵۶۷۸۹:
          </p>
          <div className="grid grid-cols-6 gap-2" dir="ltr">
            <input type="text" maxLength={1} defaultValue="۵" className="h-11 text-center rounded bg-warm-white border border-border-subtle font-title text-title-md text-navy tabular-nums" />
            {" "}
            <input type="text" maxLength={1} defaultValue="۳" className="h-11 text-center rounded bg-warm-white border border-border-subtle font-title text-title-md text-navy tabular-nums" />
            {" "}
            <input type="text" maxLength={1} defaultValue="۹" className="h-11 text-center rounded bg-warm-white border border-border-subtle font-title text-title-md text-navy tabular-nums" />
            {" "}
            <input type="text" maxLength={1} defaultValue="۱" className="h-11 text-center rounded bg-warm-white border border-border-subtle font-title text-title-md text-navy tabular-nums" />
            {" "}
            <input type="text" maxLength={1} placeholder="•" className="h-11 text-center rounded bg-warm-white border border-jade-deep font-title text-title-md text-navy" />
            {" "}
            <input type="text" maxLength={1} placeholder="•" className="h-11 text-center rounded bg-warm-white border border-border-subtle font-title text-title-md text-navy" />
          </div>
          <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
            ۰۱:۳۰ تا ارسال مجدد کد
          </span>
          <div className="flex items-center gap-gutter-sm pt-2">
            <Link to="/register/2" className="flex-1 py-2.5 rounded border border-border-subtle text-center font-label text-label-md text-navy">
              مرحله قبل
            </Link>
            {" "}
            <Link to="/register/4" className="flex-1 py-2.5 rounded bg-jade-deep text-light-on-secondary text-center font-label text-label-lg">
              تایید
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
