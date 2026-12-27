import { Link } from 'react-router-dom'
import DashboardSidebar from '../../components/DashboardSidebar'

export default function AssignmentsDesktopPage() {
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-screen flex">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-20 bg-card-white border-b border-border-subtle px-gutter-lg flex items-center justify-between gap-gutter-lg sticky top-0 z-30">
          <nav className="flex items-center gap-2 font-label text-label-md text-light-on-surface-variant">
            <span>
              پنل دانش‌پذیر
            </span>
            {" "}
            <span className="material-symbols-outlined text-[16px]">
              chevron_left
            </span>
            {" "}
            <span className="text-navy font-label text-label-lg">
              تکالیف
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
        <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg">
          <section className="bg-navy text-light-on-primary rounded-lg p-gutter-lg flex items-center justify-between">
            <div>
              <h1 className="font-headline text-headline-lg text-light-on-primary">
                تکالیف و تمرین‌ها
              </h1>
              <p className="font-body text-body-md text-pale-green tabular-nums mt-1">
                ۲ تکلیف در انتظار ارسال • نزدیک‌ترین مهلت: ۲۵ آذر ۱۴۰۵
              </p>
            </div>
            <span className="px-4 py-2 rounded-full bg-matte-gold text-navy font-label text-label-lg tabular-nums">
              ۲ تکلیف فوری
            </span>
          </section>
          <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-md flex items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-2">
              <button type="button" className="px-4 py-2 rounded-full bg-navy text-light-on-primary font-label text-label-lg tabular-nums">
                جدید (۲)
              </button>
              {" "}
              <button type="button" className="px-4 py-2 rounded-full bg-warm-white text-navy font-label text-label-lg tabular-nums">
                ارسال‌شده (۴)
              </button>
              {" "}
              <button type="button" className="px-4 py-2 rounded-full bg-warm-white text-navy font-label text-label-lg tabular-nums">
                نمره‌داده‌شده (۶)
              </button>
              {" "}
              <button type="button" className="px-4 py-2 rounded-full bg-warm-white text-navy font-label text-label-lg tabular-nums">
                تاخیر (۰)
              </button>
            </div>
            <div className="flex items-center gap-2">
              <input type="search" placeholder="جست‌وجو در تکالیف..." className="w-56 rounded bg-warm-white border border-border-subtle px-3 py-2 font-body text-body-md" />
              {" "}
              <select className="rounded bg-warm-white border border-border-subtle px-3 py-2 font-label text-label-md">
                <option>
                  همه دوره‌ها
                </option>
              </select>
            </div>
          </div>
          <section className="flex flex-col gap-gutter-sm">
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex items-center justify-between">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-md text-jade-deep">
                  طراحی رابط و تجربه کاربری
                </span>
                <h2 className="font-title text-title-lg text-navy">
                  تمرین ۳: طراحی توکن‌های رنگ و تایپوگرافی در فیگما
                </h2>
                <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                  مهلت تحویل: ۲۵ آذر ۱۴۰۵ ساعت ۲۳:۵۹ • بارم: ۲۰ نمره
                </span>
              </div>
              <div className="flex items-center gap-gutter-md">
                <span className="px-3 py-1 rounded-full bg-gold-tint text-navy font-label text-label-md">
                  در انتظار ارسال
                </span>
                {" "}
                <Link to="/dashboard/assignments/detail" className="px-gutter-lg py-2.5 rounded bg-jade-deep text-light-on-secondary hover:bg-navy font-label text-label-lg">
                  مشاهده و ارسال
                </Link>
              </div>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex items-center justify-between">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-md text-jade-deep">
                  توسعه فرانت‌اند با React
                </span>
                <h2 className="font-title text-title-lg text-navy">
                  تمرین ۴: پیاده‌سازی جدول فیلتردار با هوک‌های سفارشی
                </h2>
                <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                  مهلت تحویل: ۲۹ آذر ۱۴۰۵ ساعت ۲۳:۵۹ • بارم: ۲۰ نمره
                </span>
              </div>
              <div className="flex items-center gap-gutter-md">
                <span className="px-3 py-1 rounded-full bg-gold-tint text-navy font-label text-label-md">
                  در انتظار ارسال
                </span>
                {" "}
                <Link to="/dashboard/assignments/detail" className="px-gutter-lg py-2.5 rounded bg-jade-deep text-light-on-secondary hover:bg-navy font-label text-label-lg">
                  مشاهده و ارسال
                </Link>
              </div>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex items-center justify-between">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-md text-jade-deep">
                  پایتون و تحلیل داده
                </span>
                <h2 className="font-title text-title-md text-navy">
                  تمرین ۲: پاک‌سازی داده‌های فروش با Pandas
                </h2>
                <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                  ارسال‌شده در ۲۰ آذر ۱۴۰۵
                </span>
              </div>
              <div className="flex items-center gap-gutter-md">
                <span className="px-3 py-1 rounded-full bg-jade-tint text-jade-deep font-label text-label-md tabular-nums">
                  نمره: ۱۹ از ۲۰
                </span>
                {" "}
                <Link to="/dashboard/grades" className="px-gutter-lg py-2.5 rounded bg-pale-green text-navy font-label text-label-lg">
                  مشاهده بازخورد
                </Link>
              </div>
            </div>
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
