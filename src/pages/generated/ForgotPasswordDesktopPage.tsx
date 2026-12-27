import { Link } from 'react-router-dom'
import { useLegacyScript } from '../../lib/legacy'

const SCRIPT = "const fpBtns = document.querySelectorAll('.fp-btn');\n    const fpSuc = document.getElementById('fp-success');\n    const fpErr = document.getElementById('fp-error');\n    fpBtns.forEach(b => {\n      b.addEventListener('click', () => {\n        fpBtns.forEach(x => x.className = 'fp-btn px-2.5 py-1 rounded-full bg-pale-green text-navy font-label text-label-md');\n        b.className = 'fp-btn px-2.5 py-1 rounded-full bg-navy text-light-on-primary font-label text-label-md';\n        fpSuc.hidden = b.dataset.state !== 'success';\n        fpErr.hidden = b.dataset.state !== 'error';\n      });\n    });"

export default function ForgotPasswordDesktopPage() {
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
              <div className="flex items-center gap-2 pb-gutter-sm border-b border-border-subtle">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  وضعیت:
                </span>
                {" "}
                <button type="button" data-state="default" className="fp-btn px-2.5 py-1 rounded-full bg-navy text-light-on-primary font-label text-label-md">
                  پیش‌فرض
                </button>
                {" "}
                <button type="button" data-state="success" className="fp-btn px-2.5 py-1 rounded-full bg-pale-green text-navy font-label text-label-md">
                  لینک ارسال شد
                </button>
                {" "}
                <button type="button" data-state="error" className="fp-btn px-2.5 py-1 rounded-full bg-pale-green text-navy font-label text-label-md">
                  یافت نشد
                </button>
              </div>
              <div className="flex flex-col gap-1">
                <h1 className="font-headline text-headline-lg text-navy">
                  بازیابی رمز عبور
                </h1>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  ایمیل یا شماره موبایل ثبت‌نامی خود را وارد کنید تا لینک یا کد بازیابی ارسال شود.
                </p>
              </div>
              <div id="fp-success" hidden className="bg-jade-tint border border-jade-deep text-jade-deep rounded p-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px]">
                  mark_email_read
                </span>
                {" "}
                <span className="font-label text-label-lg">
                  لینک بازیابی رمز عبور به ایمیل شما ارسال شد.
                </span>
              </div>
              <div id="fp-error" hidden className="bg-gold-tint border border-light-error text-light-error rounded p-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px]">
                  error
                </span>
                {" "}
                <span className="font-label text-label-lg">
                  حساب کاربری با این مشخصات یافت نشد.
                </span>
              </div>
              <form className="flex flex-col gap-gutter-md" onSubmit={(e) => e.preventDefault()}>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="fp-input" className="font-label text-label-lg text-navy">
                    ایمیل یا شماره موبایل
                  </label>
                  {" "}
                  <input id="fp-input" type="text" placeholder="مثلاً sara@novinacademy.ir یا ۰۹۱۲۳۴۵۶۷۸۹" className="w-full rounded bg-warm-white border border-border-subtle px-4 py-3 font-body text-body-md" />
                </div>
                <button type="submit" className="w-full py-3 rounded bg-jade-deep text-light-on-secondary hover:bg-navy font-label text-label-lg">
                  ارسال لینک بازیابی
                </button>
                {" "}
                <Link to="/login" className="w-full py-3 rounded bg-pale-green text-navy hover:bg-jade-tint font-label text-label-lg text-center">
                  بازگشت به صفحه ورود
                </Link>
              </form>
            </div>
            <div className="pt-gutter-md border-t border-border-subtle flex items-center justify-between text-light-on-surface-variant">
              <a href="#" className="font-label text-label-md text-jade-deep hover:underline" onClick={(e) => e.preventDefault()}>
                راهنمای بازیابی حساب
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
                امنیت حساب
              </span>
              <h2 className="font-headline text-headline-lg text-light-on-primary">
                بازیابی سریع و ایمن دسترسی به دوره‌ها
              </h2>
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrArKYJOiwKCo_5UF06FKlcYGttipQtEnZaCsvQIX0i2uyJTiDZRnrIHlXEDpL9PjGG9DMvNzbzxK7dWsARzrh1M-42AuZlYcJwm4YU6Lm10JmqCyPvNtnUJWbt4ba2uFyN8L9v18Sz48Kz0QbLgRJGOijrxoksgR4rjqzvOsbT6fPgoD5HiPYjyhzGvYQ1rryLGwnqaLwlRLc_082iVbfBSuu2QgDLetqSTWndvZLRi0Q33DNVolC-FI3DE" alt="امنیت حساب کاربری" className="w-full h-56 object-cover rounded-md border border-light-on-primary/20" />
            </div>
            <ul className="flex flex-col gap-gutter-sm">
              <li className="flex items-center gap-gutter-sm font-body text-body-md text-pale-green">
                <span className="material-symbols-outlined text-[20px] text-matte-gold">
                  lock_reset
                </span>
                {" "}
                <span>
                  اعتبار لینک بازیابی تا ۱۵ دقیقه پس از ارسال
                </span>
              </li>
              <li className="flex items-center gap-gutter-sm font-body text-body-md text-pale-green">
                <span className="material-symbols-outlined text-[20px] text-matte-gold">
                  shield
                </span>
                {" "}
                <span>
                  حفظ کامل سوابق آزمون‌ها و پیشرفت دوره‌ها
                </span>
              </li>
              <li className="flex items-center gap-gutter-sm font-body text-body-md text-pale-green">
                <span className="material-symbols-outlined text-[20px] text-matte-gold">
                  support_agent
                </span>
                {" "}
                <span>
                  پشتیبانی مستقیم در صورت تغییر شماره موبایل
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
