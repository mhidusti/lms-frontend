import { Link, useNavigate } from 'react-router-dom'
import { useLegacyScript } from '../../lib/legacy'

const SCRIPT = "const pwInput = document.getElementById('login-pass');\n    document.getElementById('toggle-pw').addEventListener('click', () => {\n      pwInput.type = pwInput.type === 'password' ? 'text' : 'password';\n    });\n\n    const stateBtns = document.querySelectorAll('.state-btn');\n    const errBox = document.getElementById('state-error');\n    const sucBox = document.getElementById('state-success');\n    const submitBtn = document.getElementById('submit-btn');\n    const submitText = document.getElementById('submit-text');\n\n    stateBtns.forEach(btn => {\n      btn.addEventListener('click', () => {\n        stateBtns.forEach(b => b.className = 'state-btn px-2.5 py-1 rounded-full bg-pale-green text-navy font-label text-label-md');\n        btn.className = 'state-btn px-2.5 py-1 rounded-full bg-navy text-light-on-primary font-label text-label-md';\n        const s = btn.dataset.state;\n        errBox.hidden = s !== 'error';\n        sucBox.hidden = s !== 'success';\n        submitBtn.disabled = (s === 'disabled' || s === 'loading');\n        if (s === 'loading') {\n          submitBtn.className = 'w-full py-3 rounded bg-jade-deep/70 text-light-on-secondary font-label text-label-lg flex items-center justify-center gap-2 cursor-wait';\n          submitText.textContent = 'در حال بررسی اطلاعات...';\n        } else if (s === 'disabled') {\n          submitBtn.className = 'w-full py-3 rounded bg-border-subtle text-light-on-surface-variant font-label text-label-lg flex items-center justify-center gap-2 cursor-not-allowed';\n          submitText.textContent = 'ورود به حساب';\n        } else {\n          submitBtn.className = 'w-full py-3 rounded bg-jade-deep text-light-on-secondary hover:bg-navy font-label text-label-lg flex items-center justify-center gap-2';\n          submitText.textContent = 'ورود به حساب';\n        }\n      });\n    });"

export default function LoginDesktopPage() {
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
                  نمایش وضعیت:
                </span>
                {" "}
                <button type="button" data-state="default" className="state-btn px-2.5 py-1 rounded-full bg-navy text-light-on-primary font-label text-label-md">
                  پیش‌فرض
                </button>
                {" "}
                <button type="button" data-state="error" className="state-btn px-2.5 py-1 rounded-full bg-pale-green text-navy font-label text-label-md">
                  خطای اعتبارسنجی
                </button>
                {" "}
                <button type="button" data-state="loading" className="state-btn px-2.5 py-1 rounded-full bg-pale-green text-navy font-label text-label-md">
                  در حال ورود
                </button>
                {" "}
                <button type="button" data-state="disabled" className="state-btn px-2.5 py-1 rounded-full bg-pale-green text-navy font-label text-label-md">
                  غیرفعال
                </button>
                {" "}
                <button type="button" data-state="success" className="state-btn px-2.5 py-1 rounded-full bg-pale-green text-navy font-label text-label-md">
                  موفق
                </button>
              </div>
              <div className="flex flex-col gap-1">
                <h1 className="font-headline text-headline-lg text-navy">
                  ورود به حساب کاربری
                </h1>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  برای دسترسی به کلاس‌ها و دوره‌های خود وارد شوید.
                </p>
              </div>
              <div id="state-error" hidden className="bg-gold-tint border border-light-error text-light-error rounded p-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px]">
                  error
                </span>
                {" "}
                <span className="font-label text-label-lg">
                  شماره موبایل یا رمز عبور نادرست است. لطفاً دوباره بررسی کنید.
                </span>
              </div>
              <div id="state-success" hidden className="bg-jade-tint border border-jade-deep text-jade-deep rounded p-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px]">
                  check_circle
                </span>
                {" "}
                <span className="font-label text-label-lg">
                  ورود با موفقیت انجام شد. در حال انتقال به داشبورد...
                </span>
              </div>
              <form className="flex flex-col gap-gutter-md" onSubmit={(e) => e.preventDefault()}>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="login-id" className="font-label text-label-lg text-navy">
                    ایمیل یا شماره موبایل
                  </label>
                  {" "}
                  <input id="login-id" type="text" defaultValue="۰۹۱۲۳۴۵۶۷۸۹" className="w-full rounded bg-warm-white border border-border-subtle px-4 py-3 font-body text-body-md text-text-primary tabular-nums focus:border-jade-deep focus:ring-jade-deep" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <label htmlFor="login-pass" className="font-label text-label-lg text-navy">
                      رمز عبور
                    </label>
                    {" "}
                    <Link to="/forgot-password" className="font-label text-label-md text-jade-deep hover:underline">
                      فراموشی رمز عبور؟
                    </Link>
                  </div>
                  <div className="relative">
                    <input id="login-pass" type="password" defaultValue="••••••••••" className="w-full rounded bg-warm-white border border-border-subtle px-4 py-3 font-body text-body-md text-text-primary focus:border-jade-deep focus:ring-jade-deep" />
                    {" "}
                    <button type="button" id="toggle-pw" aria-label="نمایش رمز عبور" className="absolute left-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant hover:text-navy">
                      <span className="material-symbols-outlined text-[20px]">
                        visibility
                      </span>
                    </button>
                  </div>
                </div>
                <button id="submit-btn" type="submit" className="w-full py-3 rounded bg-jade-deep text-light-on-secondary hover:bg-navy font-label text-label-lg flex items-center justify-center gap-2" onClick={() => navigate("/dashboard")}>
                  <span id="submit-text">
                    ورود به حساب
                  </span>
                </button>
                <div className="relative flex items-center justify-center py-1">
                  <span className="border-t border-border-subtle w-full"></span>
                  {" "}
                  <span className="bg-card-white px-3 font-label text-label-md text-light-on-surface-variant shrink-0">
                    یا روش جایگزین
                  </span>
                  {" "}
                  <span className="border-t border-border-subtle w-full"></span>
                </div>
                <Link to="/login/otp" className="w-full py-3 rounded bg-pale-green text-navy hover:bg-jade-tint font-label text-label-lg text-center">
                  ورود سریع با رمز یک‌بارمصرف (پیامک)
                </Link>
              </form>
            </div>
            <div className="pt-gutter-md border-t border-border-subtle flex items-center justify-between text-light-on-surface-variant">
              <a href="#" className="font-label text-label-md text-jade-deep hover:underline" onClick={(e) => e.preventDefault()}>
                راهنمای ورود به حساب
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
                پلتفرم آموزش آنلاین
              </span>
              <h2 className="font-headline text-headline-lg text-light-on-primary">
                مسیر یادگیری منظم در کنار اساتید برتر کشور
              </h2>
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrB5MsqHoysgaVh4QxBE2Hu2nuLFy98VMb_W7v6uUxjIw95cz97LHyGejaMy70ZdpMIl_RmEWIqJw2JXrqOaYgpW65T645ovmxKln1_rE4VvoAR6uaiu33HKBTAyTv92TlC_SKFZjfFlo7DrU3zd20lpW9_w_mwZU6hQgSr1hVRsqF0mM-xW7IACdNeNjYc5a-oX8-I8dl63XJ7W3uLNfF-rhFiwEz1KTkUYWeoyxsxoWLFMIzEVzf0Beu-JiA" alt="محیط کلاس آنلاین آکادمی نوین" className="w-full h-56 object-cover rounded-md border border-light-on-primary/20" />
            </div>
            <ul className="flex flex-col gap-gutter-sm">
              <li className="flex items-center gap-gutter-sm font-body text-body-md text-pale-green">
                <span className="material-symbols-outlined text-[20px] text-matte-gold">
                  check_circle
                </span>
                {" "}
                <span>
                  دسترسی نامحدود به ویدیوها، جزوه‌ها و ضبط کلاس‌های زنده
                </span>
              </li>
              <li className="flex items-center gap-gutter-sm font-body text-body-md text-pale-green">
                <span className="material-symbols-outlined text-[20px] text-matte-gold">
                  check_circle
                </span>
                {" "}
                <span>
                  ارزیابی مستمر با آزمونک‌ها و بازخورد مستقیم مدرس
                </span>
              </li>
              <li className="flex items-center gap-gutter-sm font-body text-body-md text-pale-green">
                <span className="material-symbols-outlined text-[20px] text-matte-gold">
                  check_circle
                </span>
                {" "}
                <span>
                  صدور گواهینامه معتبر دوزبانه پس از اتمام دوره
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
