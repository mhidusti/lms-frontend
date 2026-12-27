import { Link } from 'react-router-dom'
import { useLegacyScript } from '../../lib/legacy'

const SCRIPT = "document.getElementById('toggle-np-1').addEventListener('click', () => {\n      const i = document.getElementById('np-1');\n      i.type = i.type === 'password' ? 'text' : 'password';\n    });\n    document.getElementById('toggle-np-2').addEventListener('click', () => {\n      const i = document.getElementById('np-2');\n      i.type = i.type === 'password' ? 'text' : 'password';\n    });\n    const npBtns = document.querySelectorAll('.np-btn');\n    const npErr = document.getElementById('np-error');\n    const npSuc = document.getElementById('np-success');\n    npBtns.forEach(b => {\n      b.addEventListener('click', () => {\n        npBtns.forEach(x => x.className = 'np-btn px-2.5 py-1 rounded-full bg-pale-green text-navy font-label text-label-md');\n        b.className = 'np-btn px-2.5 py-1 rounded-full bg-navy text-light-on-primary font-label text-label-md';\n        npErr.hidden = b.dataset.state !== 'error';\n        npSuc.hidden = b.dataset.state !== 'success';\n      });\n    });"

export default function ResetPasswordDesktopPage() {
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
                <button type="button" data-state="default" className="np-btn px-2.5 py-1 rounded-full bg-navy text-light-on-primary font-label text-label-md">
                  پیش‌فرض
                </button>
                {" "}
                <button type="button" data-state="error" className="np-btn px-2.5 py-1 rounded-full bg-pale-green text-navy font-label text-label-md">
                  عدم تطابق
                </button>
                {" "}
                <button type="button" data-state="success" className="np-btn px-2.5 py-1 rounded-full bg-pale-green text-navy font-label text-label-md">
                  ذخیره شد
                </button>
              </div>
              <div className="flex flex-col gap-1">
                <h1 className="font-headline text-headline-lg text-navy">
                  تعیین رمز عبور جدید
                </h1>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  رمز عبور جدید خود را با حداقل ۸ کاراکتر و ترکیبی از حروف و اعداد انتخاب کنید.
                </p>
              </div>
              <div id="np-error" hidden className="bg-gold-tint border border-light-error text-light-error rounded p-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px]">
                  error
                </span>
                {" "}
                <span className="font-label text-label-lg">
                  رمز عبور جدید و تکرار آن یکسان نیستند.
                </span>
              </div>
              <div id="np-success" hidden className="bg-jade-tint border border-jade-deep text-jade-deep rounded p-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px]">
                  check_circle
                </span>
                {" "}
                <span className="font-label text-label-lg">
                  رمز عبور جدید با موفقیت ثبت شد. اکنون می‌توانید وارد شوید.
                </span>
              </div>
              <form className="flex flex-col gap-gutter-md" onSubmit={(e) => e.preventDefault()}>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="np-1" className="font-label text-label-lg text-navy">
                    رمز عبور جدید
                  </label>
                  <div className="relative">
                    <input id="np-1" type="password" defaultValue="••••••••••" className="w-full rounded bg-warm-white border border-border-subtle px-4 py-3 font-body text-body-md" />
                    {" "}
                    <button type="button" id="toggle-np-1" aria-label="نمایش رمز" className="absolute left-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant">
                      <span className="material-symbols-outlined text-[20px]">
                        visibility
                      </span>
                    </button>
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="np-2" className="font-label text-label-lg text-navy">
                    تکرار رمز عبور جدید
                  </label>
                  <div className="relative">
                    <input id="np-2" type="password" defaultValue="••••••••••" className="w-full rounded bg-warm-white border border-border-subtle px-4 py-3 font-body text-body-md" />
                    {" "}
                    <button type="button" id="toggle-np-2" aria-label="نمایش تکرار رمز" className="absolute left-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant">
                      <span className="material-symbols-outlined text-[20px]">
                        visibility
                      </span>
                    </button>
                  </div>
                </div>
                <div className="bg-pale-green rounded p-3 flex flex-col gap-1.5 font-label text-label-md text-navy">
                  <span className="flex items-center gap-1.5 text-jade-deep">
                    <span className="material-symbols-outlined text-[16px]">
                      check_circle
                    </span>
                    {" "}
                    حداقل ۸ کاراکتر
                  </span>
                  {" "}
                  <span className="flex items-center gap-1.5 text-jade-deep">
                    <span className="material-symbols-outlined text-[16px]">
                      check_circle
                    </span>
                    {" "}
                    شامل عدد و حروف انگلیسی
                  </span>
                </div>
                <button type="submit" className="w-full py-3 rounded bg-jade-deep text-light-on-secondary hover:bg-navy font-label text-label-lg">
                  ثبت رمز عبور جدید
                </button>
              </form>
            </div>
            <div className="pt-gutter-md border-t border-border-subtle flex items-center justify-between text-light-on-surface-variant">
              <Link to="/login" className="font-label text-label-md text-jade-deep hover:underline">
                بازگشت به ورود
              </Link>
              {" "}
              <span className="font-label text-label-md tabular-nums">
                پشتیبانی: ۰۲۱-۸۸۴۵۱۲۰۰
              </span>
            </div>
          </div>
          <div className="col-span-6 bg-navy text-light-on-primary rounded-lg p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <span className="self-start px-3 py-1 rounded-full bg-matte-gold text-navy font-label text-label-md">
                حفاظت از حساب
              </span>
              <h2 className="font-headline text-headline-lg text-light-on-primary">
                انتخاب رمز قوی برای امنیت محتوای آموزشی شما
              </h2>
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrA-NLeDPJxipO13wXDecRdoLK83vm0OET_N3F6-ssVwRacLlfBD5iahHI6LF1RcFk_YGk0HnFUQuWThZ9ks0cr3TuqQoIrkHiONRP_6geJFCQbxQbUYX1wsYVon0U_1NzJ04neawS-AinY4pkJ4Dgk4GM25EM0iEVYjTNHGHKTbYn9x-vAAVRTt0envJqQOiMNaKTQTRYwcjwIj5RxZH6xl6eHlwyExl29ve9gK0aCeW9FXENady8Wy7EERoJjCtAYcSw" alt="محیط امن دانشگاهی" className="w-full h-56 object-cover rounded-md border border-light-on-primary/20" />
            </div>
            <ul className="flex flex-col gap-gutter-sm">
              <li className="flex items-center gap-gutter-sm font-body text-body-md text-pale-green">
                <span className="material-symbols-outlined text-[20px] text-matte-gold">
                  enhanced_encryption
                </span>
                {" "}
                <span>
                  رمزنگاری استاندارد اطلاعات کاربری
                </span>
              </li>
              <li className="flex items-center gap-gutter-sm font-body text-body-md text-pale-green">
                <span className="material-symbols-outlined text-[20px] text-matte-gold">
                  logout
                </span>
                {" "}
                <span>
                  خروج خودکار از نشست‌های قدیمی پس از تغییر رمز
                </span>
              </li>
              <li className="flex items-center gap-gutter-sm font-body text-body-md text-pale-green">
                <span className="material-symbols-outlined text-[20px] text-matte-gold">
                  notifications_active
                </span>
                {" "}
                <span>
                  ارسال پیامک اطلاع‌رسانی تغییر رمز عبور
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
