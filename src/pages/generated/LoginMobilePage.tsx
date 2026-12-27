import { Link, useNavigate } from 'react-router-dom'

export default function LoginMobilePage() {
  const navigate = useNavigate()
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-[884px] w-full overflow-x-hidden flex flex-col">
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
          <div className="flex items-center gap-gutter-sm">
            <a href="#" className="font-label text-label-md text-light-on-surface-variant" onClick={(e) => e.preventDefault()}>
              سایت
            </a>
            {" "}
            <Link to="/register/1" className="px-3 py-1.5 rounded border border-navy text-navy font-label text-label-md">
              ثبت‌نام
            </Link>
          </div>
        </div>
      </header>
      <main className="flex-1 px-gutter-md py-gutter-lg flex flex-col gap-gutter-md">
        <div className="relative rounded-md overflow-hidden h-24 bg-navy">
          <img src="https://lh3.googleusercontent.com/aida/ALJJyrB5MsqHoysgaVh4QxBE2Hu2nuLFy98VMb_W7v6uUxjIw95cz97LHyGejaMy70ZdpMIl_RmEWIqJw2JXrqOaYgpW65T645ovmxKln1_rE4VvoAR6uaiu33HKBTAyTv92TlC_SKFZjfFlo7DrU3zd20lpW9_w_mwZU6hQgSr1hVRsqF0mM-xW7IACdNeNjYc5a-oX8-I8dl63XJ7W3uLNfF-rhFiwEz1KTkUYWeoyxsxoWLFMIzEVzf0Beu-JiA" alt="آکادمی نوین" className="w-full h-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-navy/70 p-gutter-md flex flex-col justify-end">
            <span className="font-title text-title-md text-light-on-primary">
              خوش آمدید به آکادمی نوین
            </span>
          </div>
        </div>
        <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-md">
          <h1 className="font-headline text-headline-sm text-navy">
            ورود به حساب کاربری
          </h1>
          <form className="flex flex-col gap-gutter-sm" onSubmit={(e) => e.preventDefault()}>
            <div className="flex flex-col gap-1">
              <label htmlFor="m-login-id" className="font-label text-label-md text-navy">
                ایمیل یا شماره موبایل
              </label>
              {" "}
              <input id="m-login-id" type="text" defaultValue="۰۹۱۲۳۴۵۶۷۸۹" className="w-full rounded bg-warm-white border border-border-subtle px-3 py-2.5 font-body text-body-md tabular-nums" />
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <label htmlFor="m-login-pw" className="font-label text-label-md text-navy">
                  رمز عبور
                </label>
                {" "}
                <Link to="/forgot-password" className="font-label text-label-md text-jade-deep">
                  فراموشی رمز؟
                </Link>
              </div>
              <input id="m-login-pw" type="password" defaultValue="••••••••" className="w-full rounded bg-warm-white border border-border-subtle px-3 py-2.5 font-body text-body-md" />
            </div>
            <button type="submit" className="w-full py-3 rounded bg-jade-deep text-light-on-secondary font-label text-label-lg mt-1" onClick={() => navigate("/dashboard")}>
              ورود به حساب
            </button>
            {" "}
            <Link to="/login" className="w-full py-2.5 rounded bg-pale-green text-navy text-center font-label text-label-md">
              ورود با رمز یک‌بارمصرف
            </Link>
          </form>
          <div className="pt-gutter-sm border-t border-border-subtle flex items-center justify-between font-label text-label-md text-light-on-surface-variant">
            <a href="#" className="text-jade-deep" onClick={(e) => e.preventDefault()}>
              راهنما
            </a>
            {" "}
            <span className="tabular-nums">
              ۰۲۱-۸۸۴۵۱۲۰۰
            </span>
          </div>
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
