import { Link } from 'react-router-dom'

export default function ForgotPasswordMobilePage() {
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
          <Link to="/login" className="px-3 py-1.5 rounded border border-navy text-navy font-label text-label-md">
            ورود
          </Link>
        </div>
      </header>
      <main className="flex-1 px-gutter-md py-gutter-lg flex flex-col gap-gutter-md">
        <div className="relative rounded-md overflow-hidden h-24 bg-navy">
          <img src="https://lh3.googleusercontent.com/aida/ALJJyrArKYJOiwKCo_5UF06FKlcYGttipQtEnZaCsvQIX0i2uyJTiDZRnrIHlXEDpL9PjGG9DMvNzbzxK7dWsARzrh1M-42AuZlYcJwm4YU6Lm10JmqCyPvNtnUJWbt4ba2uFyN8L9v18Sz48Kz0QbLgRJGOijrxoksgR4rjqzvOsbT6fPgoD5HiPYjyhzGvYQ1rryLGwnqaLwlRLc_082iVbfBSuu2QgDLetqSTWndvZLRi0Q33DNVolC-FI3DE" alt="بازیابی رمز عبور" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 p-gutter-md flex items-end">
            <span className="font-title text-title-md text-light-on-primary">
              بازیابی رمز عبور
            </span>
          </div>
        </div>
        <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-md">
          <h1 className="font-headline text-headline-sm text-navy">
            فراموشی رمز عبور
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            ایمیل یا شماره موبایل خود را وارد کنید.
          </p>
          <div className="flex flex-col gap-1">
            <label htmlFor="m-fp" className="font-label text-label-md text-navy">
              ایمیل یا موبایل
            </label>
            {" "}
            <input id="m-fp" type="text" placeholder="۰۹۱۲۳۴۵۶۷۸۹" className="w-full rounded bg-warm-white border border-border-subtle px-3 py-2.5 font-body text-body-md tabular-nums" />
          </div>
          <button type="button" className="w-full py-3 rounded bg-jade-deep text-light-on-secondary font-label text-label-lg">
            ارسال لینک بازیابی
          </button>
          {" "}
          <Link to="/login" className="w-full py-2.5 rounded bg-pale-green text-navy text-center font-label text-label-md">
            بازگشت به ورود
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
