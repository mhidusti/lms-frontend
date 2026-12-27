import { Link, useNavigate } from 'react-router-dom'

export default function OtpLoginMobilePage() {
  const navigate = useNavigate()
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
          <Link to="/register/1" className="px-3 py-1.5 rounded border border-navy text-navy font-label text-label-md">
            ثبت‌نام
          </Link>
        </div>
      </header>
      <main className="flex-1 px-gutter-md py-gutter-lg flex flex-col gap-gutter-md">
        <div className="relative rounded-md overflow-hidden h-24 bg-navy">
          <img src="https://lh3.googleusercontent.com/aida/ALJJyrDQ9OEQBcJj5VCoyvzflrYNahTm6BDe4_EFcdGmeIVbuioP0ZwGGj1hRdnHLCXjvPejFepnqY4Bb2NoruByX2sOzjmrCiVgsvmFXHJ3aD5LihPDLqswnaCPZkesr_Ky2LlszJ0puDOAoUhY3KfZhlAXOjB9siJ4HmR_dKIksRW6fxROnFSrRRkLlfN0AE5aKsQkJi95GJGa-lRhgx6VE_bAILgf2E96ckRCcWA1PggHtmCehtOLXjkUeAZ3A_Vk" alt="ورود امن" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 p-gutter-md flex items-end">
            <span className="font-title text-title-md text-light-on-primary">
              ورود با رمز یک‌بارمصرف
            </span>
          </div>
        </div>
        <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-md">
          <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
            کد ۶ رقمی ارسال‌شده به ۰۹۱۲۳۴۵۶۷۸۹ را وارد کنید:
          </p>
          <div className="grid grid-cols-6 gap-2" dir="ltr">
            <input type="text" maxLength={1} defaultValue="۴" className="h-11 text-center rounded bg-warm-white border border-border-subtle font-title text-title-md text-navy tabular-nums" />
            {" "}
            <input type="text" maxLength={1} defaultValue="۸" className="h-11 text-center rounded bg-warm-white border border-border-subtle font-title text-title-md text-navy tabular-nums" />
            {" "}
            <input type="text" maxLength={1} defaultValue="۲" className="h-11 text-center rounded bg-warm-white border border-border-subtle font-title text-title-md text-navy tabular-nums" />
            {" "}
            <input type="text" maxLength={1} defaultValue="۱" className="h-11 text-center rounded bg-warm-white border border-border-subtle font-title text-title-md text-navy tabular-nums" />
            {" "}
            <input type="text" maxLength={1} placeholder="•" className="h-11 text-center rounded bg-warm-white border border-jade-deep font-title text-title-md text-navy" />
            {" "}
            <input type="text" maxLength={1} placeholder="•" className="h-11 text-center rounded bg-warm-white border border-border-subtle font-title text-title-md text-navy" />
          </div>
          <div className="flex items-center justify-between font-label text-label-md">
            <span className="text-light-on-surface-variant tabular-nums">
              ۰۱:۴۵ تا ارسال مجدد
            </span>
            {" "}
            <Link to="/register/2" className="text-jade-deep">
              ویرایش شماره
            </Link>
          </div>
          <button type="button" className="w-full py-3 rounded bg-jade-deep text-light-on-secondary font-label text-label-lg" onClick={() => navigate("/dashboard")}>
            تایید و ورود
          </button>
          {" "}
          <Link to="/login" className="w-full py-2.5 rounded bg-pale-green text-navy text-center font-label text-label-md">
            ورود با رمز عبور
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
