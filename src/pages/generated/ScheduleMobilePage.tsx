import { Link } from 'react-router-dom'

export default function ScheduleMobilePage() {
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-[884px] flex flex-col pb-20">
      <header className="h-16 bg-card-white border-b border-border-subtle px-gutter-md flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded bg-navy text-light-on-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-[18px]">
              calendar_month
            </span>
          </span>
          {" "}
          <span className="font-title text-title-md text-navy">
            برنامه کلاسی
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" aria-label="اعلان‌ها" className="w-9 h-9 rounded-full border border-border-subtle flex items-center justify-center text-navy">
            <span className="material-symbols-outlined text-[18px]">
              notifications
            </span>
          </button>
          {" "}
          <img src="https://lh3.googleusercontent.com/aida/ALJJyrC4fq6q-z93-MI3iioJ4jaEv2KUSZl0Kb2LWlR-1DD4xTds5-tg1mg6WCCJkWx8DQDfnqIhes3IErar_wn_IlQuGUbILOyRdF9dUcdWfWv5x5RpY1X1hdabt9TMxp73hjPc1XB7CD2pc62_Hq_oeNa9UXR63N8wwfnDXkaPfRCTH5fQSVx29nEqJLmQ_WhRmuH9x2WcysRW3FIUUtn3AMO_PRCeQO7OMZzz9izkPi58U4jDTXSP" alt="پارسا کریمی" className="w-8 h-8 rounded-full object-cover" />
        </div>
      </header>
      <main className="flex-1 p-gutter-md flex flex-col gap-gutter-md">
        <section className="bg-navy text-light-on-primary rounded-md p-gutter-md flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between">
            <span className="px-2 py-0.5 rounded-full bg-matte-gold text-navy font-label text-label-sm">
              کلاس بعدی
            </span>
            {" "}
            <span className="font-label text-label-md text-pale-green tabular-nums">
              امروز ۱۶:۰۰
            </span>
          </div>
          <h1 className="font-title text-title-md text-light-on-primary">
            طراحی سیستم در فیگما — جلسه ۱۰
          </h1>
          <Link to="/class/join" className="w-full py-2.5 rounded bg-jade-deep text-light-on-secondary text-center font-label text-label-lg">
            ورود به کلاس
          </Link>
        </section>
        <section className="bg-card-white border border-border-subtle rounded-md p-2 flex items-center justify-between gap-2">
          <div className="grid grid-cols-3 gap-1 flex-1">
            <button type="button" className="py-1.5 rounded font-label text-label-md text-light-on-surface-variant">
              روز
            </button>
            {" "}
            <button type="button" className="py-1.5 rounded bg-jade-deep text-light-on-secondary font-label text-label-md">
              هفته
            </button>
            {" "}
            <button type="button" className="py-1.5 rounded font-label text-label-md text-light-on-surface-variant">
              ماه
            </button>
          </div>
          <span className="font-label text-label-sm text-navy tabular-nums px-2">
            ۲۱–۲۷ آذر
          </span>
        </section>
        <section className="flex flex-col gap-gutter-sm">
          <div className="bg-jade-tint border border-jade-deep rounded-md p-gutter-md flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-jade-deep tabular-nums">
                دوشنبه ۲۳ آذر • ۱۶:۰۰
              </span>
              {" "}
              <span className="px-2 py-0.5 rounded-full bg-jade-deep text-light-on-secondary font-label text-label-sm">
                در شرف شروع
              </span>
            </div>
            <h2 className="font-title text-title-md text-navy">
              طراحی سیستم در فیگما
            </h2>
            <span className="font-label text-label-md text-text-primary">
              دکتر سارا محمدی
            </span>
          </div>
          <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-navy tabular-nums">
                دوشنبه ۲۳ آذر • ۱۸:۳۰
              </span>
              {" "}
              <span className="px-2 py-0.5 rounded-full bg-pale-green text-navy font-label text-label-sm">
                برنامه‌ریزی‌شده
              </span>
            </div>
            <h2 className="font-title text-title-md text-navy">
              معماری کامپوننت ری‌اکت
            </h2>
            <span className="font-label text-label-md text-light-on-surface-variant">
              کیانوش راد
            </span>
          </div>
          <div className="bg-gold-tint border border-matte-gold rounded-md p-gutter-md flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-navy tabular-nums">
                یک‌شنبه ۲۲ آذر • ۱۷:۰۰
              </span>
              {" "}
              <span className="px-2 py-0.5 rounded-full bg-matte-gold text-navy font-label text-label-sm">
                تغییر زمان
              </span>
            </div>
            <h2 className="font-title text-title-md text-navy">
              مدیریت محصول
            </h2>
            <span className="font-label text-label-md text-text-primary">
              مریم کریمی
            </span>
          </div>
          <div className="bg-card-white border border-light-error/40 rounded-md p-gutter-md flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-error tabular-nums">
                سه‌شنبه ۲۴ آذر • ۱۴:۰۰
              </span>
              {" "}
              <span className="px-2 py-0.5 rounded-full bg-light-error text-light-on-error font-label text-label-sm">
                لغو شده
              </span>
            </div>
            <h2 className="font-title text-title-md text-navy">
              تحلیل داده کاربردی
            </h2>
            <span className="font-label text-label-md text-light-on-surface-variant">
              دکتر رضا علوی
            </span>
          </div>
        </section>
        <section className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-jade-deep">
            جزئیات کلاس انتخاب‌شده
          </span>
          <h3 className="font-title text-title-md text-navy">
            طراحی سیستم در فیگما — جلسه ۱۰
          </h3>
          <p className="font-body text-body-md text-light-on-surface-variant">
            موضوع: معماری توکن‌های رنگ و تایپوگرافی
          </p>
          <Link to="/class/join" className="w-full py-2.5 rounded bg-navy text-light-on-primary text-center font-label text-label-lg">
            ورود به کلاس آنلاین
          </Link>
        </section>
      </main>
      <nav aria-label="ناوبری پایین موبایل" className="fixed bottom-0 inset-x-0 h-16 bg-card-white border-t border-border-subtle grid grid-cols-5 items-center z-40">
        <Link to="/dashboard" className="flex flex-col items-center justify-center gap-0.5 text-light-on-surface-variant">
          <span className="material-symbols-outlined text-[20px]">
            dashboard
          </span>
          <span className="font-label text-label-sm">
            داشبورد
          </span>
        </Link>
        {" "}
        <Link to="/dashboard/courses" className="flex flex-col items-center justify-center gap-0.5 text-light-on-surface-variant">
          <span className="material-symbols-outlined text-[20px]">
            menu_book
          </span>
          <span className="font-label text-label-sm">
            دوره‌ها
          </span>
        </Link>
        {" "}
        <Link to="/dashboard/schedule" className="flex flex-col items-center justify-center gap-0.5 text-jade-deep">
          <span className="material-symbols-outlined text-[20px]">
            calendar_month
          </span>
          <span className="font-label text-label-sm">
            برنامه
          </span>
        </Link>
        {" "}
        <Link to="/dashboard/assignments" className="flex flex-col items-center justify-center gap-0.5 text-light-on-surface-variant">
          <span className="material-symbols-outlined text-[20px]">
            assignment
          </span>
          <span className="font-label text-label-sm">
            تکالیف
          </span>
        </Link>
        {" "}
        <Link to="/dashboard/messages" className="flex flex-col items-center justify-center gap-0.5 text-light-on-surface-variant">
          <span className="material-symbols-outlined text-[20px]">
            chat
          </span>
          <span className="font-label text-label-sm">
            پیام‌ها
          </span>
        </Link>
      </nav>
    </div>
  )
}
