import { Link } from 'react-router-dom'

export default function RegisterProfileSetupMobilePage() {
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
            مرحله ۵ از ۶: تکمیل پروفایل
          </span>
          {" "}
          <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
            ۵ / ۶
          </span>
        </div>
        <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-md">
          <h1 className="font-headline text-headline-sm text-navy">
            تکمیل پروفایل
          </h1>
          <div className="flex items-center gap-3 bg-pale-green rounded-md p-3">
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrC4fq6q-z93-MI3iioJ4jaEv2KUSZl0Kb2LWlR-1DD4xTds5-tg1mg6WCCJkWx8DQDfnqIhes3IErar_wn_IlQuGUbILOyRdF9dUcdWfWv5x5RpY1X1hdabt9TMxp73hjPc1XB7CD2pc62_Hq_oeNa9UXR63N8wwfnDXkaPfRCTH5fQSVx29nEqJLmQ_WhRmuH9x2WcysRW3FIUUtn3AMO_PRCeQO7OMZzz9izkPi58U4jDTXSP" alt="پروفایل" className="w-14 h-14 rounded-full object-cover shrink-0" />
            {" "}
            <button type="button" className="px-3 py-1.5 rounded bg-card-white border border-border-subtle font-label text-label-md text-navy">
              انتخاب تصویر
            </button>
          </div>
          <div className="flex flex-col gap-1">
            <label className="font-label text-label-md text-navy">
              شهر
            </label>
            <select className="w-full rounded bg-warm-white border border-border-subtle px-3 py-2.5 font-body text-body-md">
              <option>
                تهران
              </option>
              <option>
                اصفهان
              </option>
            </select>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-3 py-1.5 rounded-full bg-jade-deep text-light-on-secondary font-label text-label-md">
              طراحی محصول
            </span>
            {" "}
            <span className="px-3 py-1.5 rounded-full bg-pale-green text-navy font-label text-label-md">
              برنامه‌نویسی
            </span>
          </div>
          <div className="flex items-center gap-gutter-sm pt-2">
            <Link to="/register/4" className="flex-1 py-2.5 rounded border border-border-subtle text-center font-label text-label-md text-navy">
              مرحله قبل
            </Link>
            {" "}
            <Link to="/register/6" className="flex-1 py-2.5 rounded bg-jade-deep text-light-on-secondary text-center font-label text-label-lg">
              تکمیل ثبت‌نام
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
