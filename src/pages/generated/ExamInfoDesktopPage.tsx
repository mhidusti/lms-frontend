import { Link } from 'react-router-dom'
import DashboardSidebar from '../../components/DashboardSidebar'

export default function ExamInfoDesktopPage() {
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-screen flex">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-20 bg-card-white border-b border-border-subtle px-gutter-lg flex items-center justify-between gap-gutter-lg sticky top-0 z-30">
          <nav className="flex items-center gap-2 font-label text-label-md text-light-on-surface-variant">
            <span>
              آزمون‌ها
            </span>
            {" "}
            <span className="material-symbols-outlined text-[16px]">
              chevron_left
            </span>
            {" "}
            <span className="text-navy font-label text-label-lg">
              اطلاعات آزمون
            </span>
          </nav>
          <div className="flex items-center gap-2">
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrC4fq6q-z93-MI3iioJ4jaEv2KUSZl0Kb2LWlR-1DD4xTds5-tg1mg6WCCJkWx8DQDfnqIhes3IErar_wn_IlQuGUbILOyRdF9dUcdWfWv5x5RpY1X1hdabt9TMxp73hjPc1XB7CD2pc62_Hq_oeNa9UXR63N8wwfnDXkaPfRCTH5fQSVx29nEqJLmQ_WhRmuH9x2WcysRW3FIUUtn3AMO_PRCeQO7OMZzz9izkPi58U4jDTXSP" alt="پارسا کریمی" className="w-9 h-9 rounded-full object-cover" />
            {" "}
            <span className="font-label text-label-lg text-navy">
              پارسا کریمی
            </span>
          </div>
        </header>
        <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg max-w-4xl">
          <section className="bg-navy text-light-on-primary rounded-lg p-gutter-xl flex flex-col gap-2">
            <span className="font-label text-label-md text-matte-gold">
              دوره: طراحی رابط و تجربه کاربری جامع
            </span>
            <h1 className="font-headline text-headline-lg text-light-on-primary">
              آزمون میان‌ترم طراحی تجربه کاربری
            </h1>
          </section>
          <section className="grid grid-cols-4 gap-gutter-md">
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-md">
              <span className="font-label text-label-md text-light-on-surface-variant">
                شروع بازه
              </span>
              <p className="font-title text-title-md text-navy tabular-nums mt-1">
                ۲۳ آذر • ۰۸:۰۰
              </p>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-md">
              <span className="font-label text-label-md text-light-on-surface-variant">
                پایان بازه
              </span>
              <p className="font-title text-title-md text-navy tabular-nums mt-1">
                ۲۸ آذر • ۲۳:۵۹
              </p>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-md">
              <span className="font-label text-label-md text-light-on-surface-variant">
                مدت آزمون
              </span>
              <p className="font-title text-title-md text-navy tabular-nums mt-1">
                ۳۰ دقیقه
              </p>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-md">
              <span className="font-label text-label-md text-light-on-surface-variant">
                تعداد سوالات
              </span>
              <p className="font-title text-title-md text-navy tabular-nums mt-1">
                ۲۰ سوال
              </p>
            </div>
          </section>
          <section className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
            <h2 className="font-title text-title-lg text-navy">
              قوانین و راهنمای آزمون
            </h2>
            <ul className="flex flex-col gap-2 font-body text-body-md text-text-primary">
              <li>
                • پس از زدن دکمه شروع، شمارش معکوس ۳۰ دقیقه‌ای آغاز می‌شود و امکان توقف وجود ندارد.
              </li>
              <li>
                • پاسخ‌های شما به‌صورت خودکار هر ۱۰ ثانیه ذخیره می‌شوند.
              </li>
              <li>
                • این آزمون شامل سوالات چهارگزینه‌ای، چندانتخابی، صحیح/غلط و تشریحی کوتاه است.
              </li>
            </ul>
          </section>
          <section className="bg-pale-green rounded-lg p-gutter-lg flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-jade-deep text-light-on-secondary flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]">
                  verified
                </span>
              </span>
              <div>
                <p className="font-title text-title-md text-navy">
                  بررسی مرورگر و اتصال: آماده
                </p>
                <span className="font-label text-label-md text-light-on-surface-variant">
                  ذخیره خودکار فعال • اتصال پایدار
                </span>
              </div>
            </div>
            <Link to="/exam/take" className="px-gutter-xl py-3 rounded bg-jade-deep text-light-on-secondary hover:bg-navy font-label text-label-lg">
              شروع آزمون
            </Link>
          </section>
        </main>
        <footer className="bg-card-white border-t border-border-subtle px-gutter-lg py-4 flex items-center justify-between text-light-on-surface-variant font-label text-label-md">
          <span>
            پشتیبانی • راهنما • قوانین
          </span>
          {" "}
          <span className="tabular-nums">
            نسخه ۲.۴.۰
          </span>
        </footer>
      </div>
    </div>
  )
}
