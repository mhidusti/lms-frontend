import { Link, useNavigate } from 'react-router-dom'
import { useLegacyScript } from '../../lib/legacy'

const SCRIPT = "const btns = document.querySelectorAll('.otp-state');\n    const err = document.getElementById('otp-error');\n    const timer = document.getElementById('timer-label');\n    const resend = document.getElementById('resend-btn');\n    btns.forEach(b => {\n      b.addEventListener('click', () => {\n        btns.forEach(x => x.className = 'otp-state px-2.5 py-1 rounded-full bg-pale-green text-navy font-label text-label-md');\n        b.className = 'otp-state px-2.5 py-1 rounded-full bg-navy text-light-on-primary font-label text-label-md';\n        const s = b.dataset.state;\n        err.hidden = s !== 'error';\n        timer.hidden = s === 'resend';\n        resend.hidden = s !== 'resend';\n      });\n    });"

export default function OtpLoginDesktopPage() {
  const navigate = useNavigate()
  useLegacyScript(SCRIPT)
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
            <Link to="/register/1" className="px-gutter-md py-2 rounded border border-navy text-navy hover:bg-pale-green font-label text-label-lg">
              ثبت‌نام
            </Link>
          </div>
        </div>
      </header>
      <main className="flex-1 flex items-center py-section-sm">
        <div className="max-w-[1200px] mx-auto px-gutter-lg w-full grid grid-cols-12 gap-gutter-xl items-stretch">
          <div className="col-span-6 bg-card-white border border-border-subtle rounded-lg p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center gap-2 flex-wrap pb-gutter-sm border-b border-border-subtle">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  وضعیت:
                </span>
                {" "}
                <button type="button" data-state="timer" className="otp-state px-2.5 py-1 rounded-full bg-navy text-light-on-primary font-label text-label-md">
                  تایمر ارسال مجدد
                </button>
                {" "}
                <button type="button" data-state="resend" className="otp-state px-2.5 py-1 rounded-full bg-pale-green text-navy font-label text-label-md">
                  آماده ارسال مجدد
                </button>
                {" "}
                <button type="button" data-state="error" className="otp-state px-2.5 py-1 rounded-full bg-pale-green text-navy font-label text-label-md">
                  کد نامعتبر
                </button>
              </div>
              <div className="flex flex-col gap-1">
                <h1 className="font-headline text-headline-lg text-navy">
                  ورود با رمز یک‌بارمصرف
                </h1>
                <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                  کد تایید ۶ رقمی به شماره ۰۹۱۲۳۴۵۶۷۸۹ ارسال شد.
                </p>
              </div>
              <div id="otp-error" hidden className="bg-gold-tint border border-light-error text-light-error rounded p-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px]">
                  error
                </span>
                {" "}
                <span className="font-label text-label-lg">
                  کد واردشده صحیح نیست یا منقضی شده است.
                </span>
              </div>
              <form className="flex flex-col gap-gutter-md" onSubmit={(e) => e.preventDefault()}>
                <div className="flex flex-col gap-1.5">
                  <label className="font-label text-label-lg text-navy">
                    کد تایید پیامکی
                  </label>
                  <div className="grid grid-cols-6 gap-gutter-sm" dir="ltr">
                    <input type="text" maxLength={1} defaultValue="۴" className="h-12 text-center rounded bg-warm-white border border-border-subtle font-title text-title-lg text-navy tabular-nums" />
                    {" "}
                    <input type="text" maxLength={1} defaultValue="۸" className="h-12 text-center rounded bg-warm-white border border-border-subtle font-title text-title-lg text-navy tabular-nums" />
                    {" "}
                    <input type="text" maxLength={1} defaultValue="۲" className="h-12 text-center rounded bg-warm-white border border-border-subtle font-title text-title-lg text-navy tabular-nums" />
                    {" "}
                    <input type="text" maxLength={1} defaultValue="۱" className="h-12 text-center rounded bg-warm-white border border-border-subtle font-title text-title-lg text-navy tabular-nums" />
                    {" "}
                    <input type="text" maxLength={1} defaultValue="" placeholder="•" className="h-12 text-center rounded bg-warm-white border border-jade-deep font-title text-title-lg text-navy tabular-nums" />
                    {" "}
                    <input type="text" maxLength={1} defaultValue="" placeholder="•" className="h-12 text-center rounded bg-warm-white border border-border-subtle font-title text-title-lg text-navy tabular-nums" />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span id="timer-label" className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                    ۰۱:۴۵ تا امکان ارسال مجدد کد
                  </span>
                  {" "}
                  <button id="resend-btn" hidden type="button" className="font-label text-label-lg text-jade-deep hover:underline">
                    ارسال مجدد کد تایید
                  </button>
                  {" "}
                  <Link to="/register/2" className="font-label text-label-md text-jade-deep hover:underline">
                    ویرایش شماره موبایل
                  </Link>
                </div>
                <button type="submit" className="w-full py-3 rounded bg-jade-deep text-light-on-secondary hover:bg-navy font-label text-label-lg" onClick={() => navigate("/dashboard")}>
                  تایید و ورود
                </button>
                {" "}
                <Link to="/login" className="w-full py-3 rounded bg-pale-green text-navy hover:bg-jade-tint font-label text-label-lg text-center">
                  ورود با رمز عبور ثابت
                </Link>
              </form>
            </div>
            <div className="pt-gutter-md border-t border-border-subtle flex items-center justify-between text-light-on-surface-variant">
              <a href="#" className="font-label text-label-md text-jade-deep hover:underline" onClick={(e) => e.preventDefault()}>
                کد دریافت نکردید؟
              </a>
              {" "}
              <span className="font-label text-label-md tabular-nums">
                پشتیبانی: ۰۲۱-۸۸۴۵۱۲۰۰
              </span>
            </div>
          </div>
          <div className="col-span-6 bg-navy text-light-on-primary rounded-lg p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <span className="self-start px-3 py-1 rounded-full bg-matte-gold text-navy font-label text-label-md">
                ورود امن و سریع
              </span>
              <h2 className="font-headline text-headline-lg text-light-on-primary">
                بدون نیاز به حفظ رمز عبور وارد کلاس شوید
              </h2>
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrDQ9OEQBcJj5VCoyvzflrYNahTm6BDe4_EFcdGmeIVbuioP0ZwGGj1hRdnHLCXjvPejFepnqY4Bb2NoruByX2sOzjmrCiVgsvmFXHJ3aD5LihPDLqswnaCPZkesr_Ky2LlszJ0puDOAoUhY3KfZhlAXOjB9siJ4HmR_dKIksRW6fxROnFSrRRkLlfN0AE5aKsQkJi95GJGa-lRhgx6VE_bAILgf2E96ckRCcWA1PggHtmCehtOLXjkUeAZ3A_Vk" alt="دانش‌پذیران آکادمی نوین" className="w-full h-56 object-cover rounded-md border border-light-on-primary/20" />
            </div>
            <ul className="flex flex-col gap-gutter-sm">
              <li className="flex items-center gap-gutter-sm font-body text-body-md text-pale-green">
                <span className="material-symbols-outlined text-[20px] text-matte-gold">
                  verified_user
                </span>
                {" "}
                <span>
                  ارسال آنی کد یک‌بارمصرف در کمتر از ۱۰ ثانیه
                </span>
              </li>
              <li className="flex items-center gap-gutter-sm font-body text-body-md text-pale-green">
                <span className="material-symbols-outlined text-[20px] text-matte-gold">
                  devices
                </span>
                {" "}
                <span>
                  مدیریت نشست‌های فعال در حساب کاربری
                </span>
              </li>
              <li className="flex items-center gap-gutter-sm font-body text-body-md text-pale-green">
                <span className="material-symbols-outlined text-[20px] text-matte-gold">
                  support_agent
                </span>
                {" "}
                <span>
                  پشتیبانی تلفنی و آنلاین در روزهای کاری
                </span>
              </li>
            </ul>
          </div>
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
            <a href="#" className="font-label text-label-md hover:text-navy" onClick={(e) => e.preventDefault()}>
              حریم خصوصی
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
