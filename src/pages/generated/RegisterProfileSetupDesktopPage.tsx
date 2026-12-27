import { Link } from 'react-router-dom'

export default function RegisterProfileSetupDesktopPage() {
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
              <span>
                بازگشت به سایت
              </span>
            </Link>
            {" "}
            <Link to="/login" className="px-gutter-md py-2 rounded border border-navy text-navy font-label text-label-lg">
              ورود به حساب
            </Link>
          </div>
        </div>
      </header>
      <main className="flex-1 py-section-sm">
        <div className="max-w-[960px] mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <nav aria-label="مراحل ثبت‌نام" className="bg-card-white border border-border-subtle rounded-lg p-gutter-md grid grid-cols-6 gap-2">
            <div className="flex items-center gap-2 text-jade-deep rounded px-3 py-2">
              <span className="w-6 h-6 rounded-full bg-jade-tint text-jade-deep flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[14px]">
                  check
                </span>
              </span>
              <span className="font-label text-label-md">
                نوع حساب
              </span>
            </div>
            <div className="flex items-center gap-2 text-jade-deep rounded px-3 py-2">
              <span className="w-6 h-6 rounded-full bg-jade-tint text-jade-deep flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[14px]">
                  check
                </span>
              </span>
              <span className="font-label text-label-md">
                اطلاعات پایه
              </span>
            </div>
            <div className="flex items-center gap-2 text-jade-deep rounded px-3 py-2">
              <span className="w-6 h-6 rounded-full bg-jade-tint text-jade-deep flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[14px]">
                  check
                </span>
              </span>
              <span className="font-label text-label-md">
                تایید موبایل
              </span>
            </div>
            <div className="flex items-center gap-2 text-jade-deep rounded px-3 py-2">
              <span className="w-6 h-6 rounded-full bg-jade-tint text-jade-deep flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[14px]">
                  check
                </span>
              </span>
              <span className="font-label text-label-md">
                تایید ایمیل
              </span>
            </div>
            <div className="flex items-center gap-2 bg-jade-tint text-jade-deep rounded px-3 py-2">
              <span className="w-6 h-6 rounded-full bg-jade-deep text-light-on-secondary font-label text-label-md flex items-center justify-center shrink-0 tabular-nums">
                ۵
              </span>
              <span className="font-label text-label-md">
                پروفایل
              </span>
            </div>
            <div className="flex items-center gap-2 text-light-on-surface-variant rounded px-3 py-2">
              <span className="w-6 h-6 rounded-full bg-pale-green text-navy font-label text-label-md flex items-center justify-center shrink-0 tabular-nums">
                ۶
              </span>
              <span className="font-label text-label-md">
                خوش‌آمدگویی
              </span>
            </div>
          </nav>
          <section className="bg-card-white border border-border-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-1">
              <h1 className="font-headline text-headline-lg text-navy">
                تکمیل پروفایل و تصویر کاربری
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                علاقه‌مندی‌های خود را مشخص کنید تا دوره‌های متناسب با هدف شما پیشنهاد شود.
              </p>
            </div>
            <div className="bg-pale-green rounded-lg p-gutter-lg flex items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrC4fq6q-z93-MI3iioJ4jaEv2KUSZl0Kb2LWlR-1DD4xTds5-tg1mg6WCCJkWx8DQDfnqIhes3IErar_wn_IlQuGUbILOyRdF9dUcdWfWv5x5RpY1X1hdabt9TMxp73hjPc1XB7CD2pc62_Hq_oeNa9UXR63N8wwfnDXkaPfRCTH5fQSVx29nEqJLmQ_WhRmuH9x2WcysRW3FIUUtn3AMO_PRCeQO7OMZzz9izkPi58U4jDTXSP" alt="تصویر پروفایل" className="w-20 h-20 rounded-full object-cover border-2 border-card-white" />
                <div className="flex flex-col gap-1">
                  <span className="font-title text-title-md text-navy">
                    تصویر پروفایل
                  </span>
                  {" "}
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    فرمت‌های مجاز: JPG یا PNG، حداکثر ۲ مگابایت
                  </span>
                </div>
              </div>
              <button type="button" className="px-gutter-md py-2.5 rounded bg-card-white border border-border-subtle text-navy hover:bg-warm-white font-label text-label-lg flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">
                  upload
                </span>
                {" "}
                <span>
                  بارگذاری تصویر
                </span>
              </button>
            </div>
            <div className="grid grid-cols-2 gap-gutter-lg">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="p-city" className="font-label text-label-lg text-navy">
                  شهر
                </label>
                {" "}
                <select id="p-city" className="w-full rounded bg-warm-white border border-border-subtle px-4 py-3 font-body text-body-md">
                  <option>
                    تهران
                  </option>
                  <option>
                    اصفهان
                  </option>
                  <option>
                    شیراز
                  </option>
                  <option>
                    مشهد
                  </option>
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="p-level" className="font-label text-label-lg text-navy">
                  سطح فعلی مهارت
                </label>
                {" "}
                <select id="p-level" className="w-full rounded bg-warm-white border border-border-subtle px-4 py-3 font-body text-body-md">
                  <option>
                    مقدماتی
                  </option>
                  <option>
                    متوسط
                  </option>
                  <option>
                    پیشرفته
                  </option>
                </select>
              </div>
              <div className="col-span-2 flex flex-col gap-2">
                <span className="font-label text-label-lg text-navy">
                  حوزه‌های علاقه‌مندی
                </span>
                <div className="flex items-center gap-gutter-sm flex-wrap">
                  <span className="px-4 py-2 rounded-full bg-jade-deep text-light-on-secondary font-label text-label-md">
                    طراحی محصول و UI/UX
                  </span>
                  {" "}
                  <span className="px-4 py-2 rounded-full bg-jade-deep text-light-on-secondary font-label text-label-md">
                    برنامه‌نویسی وب
                  </span>
                  {" "}
                  <span className="px-4 py-2 rounded-full bg-pale-green text-navy font-label text-label-md">
                    هوش مصنوعی و داده
                  </span>
                  {" "}
                  <span className="px-4 py-2 rounded-full bg-pale-green text-navy font-label text-label-md">
                    مدیریت محصول
                  </span>
                </div>
              </div>
              <div className="col-span-2 flex flex-col gap-1.5">
                <label htmlFor="p-bio" className="font-label text-label-lg text-navy">
                  معرفی کوتاه (اختیاری)
                </label>
                {" "}
                <textarea id="p-bio" rows={2} placeholder="هدف شما از یادگیری در آکادمی نوین چیست؟" className="w-full rounded bg-warm-white border border-border-subtle px-4 py-3 font-body text-body-md" />
              </div>
            </div>
            <div className="pt-gutter-md border-t border-border-subtle flex items-center justify-between">
              <Link to="/register/4" className="px-gutter-lg py-3 rounded border border-border-subtle text-navy hover:bg-pale-green font-label text-label-lg">
                مرحله قبل
              </Link>
              {" "}
              <Link to="/register/6" className="px-gutter-xl py-3 rounded bg-jade-deep text-light-on-secondary hover:bg-navy font-label text-label-lg">
                ذخیره و تکمیل ثبت‌نام
              </Link>
            </div>
          </section>
          <p className="text-center font-label text-label-md text-light-on-surface-variant">
            اطلاعات شما مطابق با
            {" "}
            <a href="#" className="text-jade-deep underline" onClick={(e) => e.preventDefault()}>
              سیاست حریم خصوصی
            </a>
            {" "}
            محافظت می‌شود.
          </p>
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
            <Link to="/contact" className="font-label text-label-md hover:text-navy">
              پشتیبانی
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
