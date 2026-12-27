import { Link } from 'react-router-dom'

export default function ResetPasswordMobilePage() {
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
          <img src="https://lh3.googleusercontent.com/aida/ALJJyrA-NLeDPJxipO13wXDecRdoLK83vm0OET_N3F6-ssVwRacLlfBD5iahHI6LF1RcFk_YGk0HnFUQuWThZ9ks0cr3TuqQoIrkHiONRP_6geJFCQbxQbUYX1wsYVon0U_1NzJ04neawS-AinY4pkJ4Dgk4GM25EM0iEVYjTNHGHKTbYn9x-vAAVRTt0envJqQOiMNaKTQTRYwcjwIj5RxZH6xl6eHlwyExl29ve9gK0aCeW9FXENady8Wy7EERoJjCtAYcSw" alt="رمز جدید" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 p-gutter-md flex items-end">
            <span className="font-title text-title-md text-light-on-primary">
              تعیین رمز عبور جدید
            </span>
          </div>
        </div>
        <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-md">
          <h1 className="font-headline text-headline-sm text-navy">
            رمز عبور جدید
          </h1>
          <div className="flex flex-col gap-1">
            <label htmlFor="m-np-1" className="font-label text-label-md text-navy">
              رمز عبور جدید
            </label>
            {" "}
            <input id="m-np-1" type="password" defaultValue="••••••••" className="w-full rounded bg-warm-white border border-border-subtle px-3 py-2.5 font-body text-body-md" />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="m-np-2" className="font-label text-label-md text-navy">
              تکرار رمز عبور
            </label>
            {" "}
            <input id="m-np-2" type="password" defaultValue="••••••••" className="w-full rounded bg-warm-white border border-border-subtle px-3 py-2.5 font-body text-body-md" />
          </div>
          <button type="button" className="w-full py-3 rounded bg-jade-deep text-light-on-secondary font-label text-label-lg">
            ثبت رمز عبور جدید
          </button>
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
