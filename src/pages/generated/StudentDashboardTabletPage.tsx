import { Link } from 'react-router-dom'

export default function StudentDashboardTabletPage() {
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-screen flex">
      <aside className="w-16 shrink-0 bg-card-white border-l border-border-subtle flex flex-col items-center py-gutter-md gap-gutter-md sticky top-0 min-h-screen">
        <a href="#" aria-label="آکادمی نوین" className="w-10 h-10 rounded bg-navy text-light-on-primary flex items-center justify-center" onClick={(e) => e.preventDefault()}>
          <span className="material-symbols-outlined text-[20px]">
            school
          </span>
        </a>
        <nav className="flex flex-col gap-2" aria-label="منوی تبلت">
          <a href="#" title="داشبورد" className="w-10 h-10 rounded bg-jade-tint text-jade-deep flex items-center justify-center" onClick={(e) => e.preventDefault()}>
            <span className="material-symbols-outlined text-[20px]">
              dashboard
            </span>
          </a>
          {" "}
          <a href="#" title="دوره‌ها" className="w-10 h-10 rounded text-light-on-surface-variant hover:bg-pale-green flex items-center justify-center" onClick={(e) => e.preventDefault()}>
            <span className="material-symbols-outlined text-[20px]">
              menu_book
            </span>
          </a>
          {" "}
          <a href="#" title="کلاس‌ها" className="w-10 h-10 rounded text-light-on-surface-variant hover:bg-pale-green flex items-center justify-center" onClick={(e) => e.preventDefault()}>
            <span className="material-symbols-outlined text-[20px]">
              videocam
            </span>
          </a>
          {" "}
          <a href="#" title="تکالیف" className="w-10 h-10 rounded text-light-on-surface-variant hover:bg-pale-green flex items-center justify-center" onClick={(e) => e.preventDefault()}>
            <span className="material-symbols-outlined text-[20px]">
              assignment
            </span>
          </a>
          {" "}
          <a href="#" title="آزمون‌ها" className="w-10 h-10 rounded text-light-on-surface-variant hover:bg-pale-green flex items-center justify-center" onClick={(e) => e.preventDefault()}>
            <span className="material-symbols-outlined text-[20px]">
              quiz
            </span>
          </a>
          {" "}
          <a href="#" title="نمرات" className="w-10 h-10 rounded text-light-on-surface-variant hover:bg-pale-green flex items-center justify-center" onClick={(e) => e.preventDefault()}>
            <span className="material-symbols-outlined text-[20px]">
              grade
            </span>
          </a>
          {" "}
          <a href="#" title="برنامه" className="w-10 h-10 rounded text-light-on-surface-variant hover:bg-pale-green flex items-center justify-center" onClick={(e) => e.preventDefault()}>
            <span className="material-symbols-outlined text-[20px]">
              calendar_month
            </span>
          </a>
          {" "}
          <a href="#" title="پیام‌ها" className="w-10 h-10 rounded text-light-on-surface-variant hover:bg-pale-green flex items-center justify-center" onClick={(e) => e.preventDefault()}>
            <span className="material-symbols-outlined text-[20px]">
              chat
            </span>
          </a>
          {" "}
          <a href="#" title="تنظیمات" className="w-10 h-10 rounded text-light-on-surface-variant hover:bg-pale-green flex items-center justify-center" onClick={(e) => e.preventDefault()}>
            <span className="material-symbols-outlined text-[20px]">
              settings
            </span>
          </a>
        </nav>
      </aside>
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-card-white border-b border-border-subtle px-gutter-md flex items-center justify-between">
          <span className="font-title text-title-md text-navy">
            داشبورد دانش‌پذیر
          </span>
          <div className="flex items-center gap-gutter-sm">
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
          <section className="bg-navy text-light-on-primary rounded-lg p-gutter-md flex items-center justify-between gap-gutter-md">
            <div>
              <h1 className="font-title text-title-lg text-light-on-primary">
                سلام پارسا، کلاس طراحی سیستم تا ۱۴ دقیقه دیگر
              </h1>
              <p className="font-label text-label-md text-pale-green">
                دکتر سارا محمدی • جلسه ۱۰
              </p>
            </div>
            <Link to="/class/join" className="px-gutter-md py-2.5 rounded bg-jade-deep text-light-on-secondary font-label text-label-lg shrink-0">
              ورود به کلاس
            </Link>
          </section>
          <section className="grid grid-cols-2 gap-gutter-md">
            <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md">
              <span className="font-label text-label-md text-light-on-surface-variant">
                دوره‌های فعال
              </span>
              <p className="font-title text-title-lg text-navy tabular-nums">
                ۴ دوره
              </p>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md">
              <span className="font-label text-label-md text-light-on-surface-variant">
                معدل کل
              </span>
              <p className="font-title text-title-lg text-navy tabular-nums">
                ۱۸.۶ از ۲۰
              </p>
            </div>
          </section>
          <section className="bg-card-white border border-border-subtle rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
            <h2 className="font-title text-title-md text-navy">
              برنامه کلاس‌های امروز
            </h2>
            <div className="p-3 rounded bg-jade-tint border border-jade-deep flex items-center justify-between">
              <span className="font-title text-title-md text-navy">
                ۱۶:۰۰ — طراحی سیستم در فیگما
              </span>
              {" "}
              <span className="font-label text-label-md text-jade-deep">
                در شرف شروع
              </span>
            </div>
            <div className="p-3 rounded bg-warm-white border border-border-subtle flex items-center justify-between">
              <span className="font-title text-title-md text-navy">
                ۱۸:۳۰ — معماری کامپوننت در ری‌اکت
              </span>
              {" "}
              <span className="font-label text-label-md text-light-on-surface-variant">
                برنامه‌ریزی‌شده
              </span>
            </div>
          </section>
          <section className="bg-pale-green rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
            <h2 className="font-title text-title-md text-navy">
              ادامه یادگیری
            </h2>
            <div className="grid grid-cols-2 gap-gutter-md">
              <div className="bg-card-white border border-border-subtle rounded-md p-3 flex flex-col gap-2">
                <h3 className="font-title text-title-md text-navy">
                  طراحی رابط و تجربه کاربری
                </h3>
                <div className="w-full h-2 rounded-full bg-pale-green">
                  <div className="h-full bg-jade-deep w-4/5 rounded-full"></div>
                </div>
                <span className="font-label text-label-md text-jade-deep tabular-nums">
                  ۸۰٪ تکمیل‌شده
                </span>
              </div>
              <div className="bg-card-white border border-border-subtle rounded-md p-3 flex flex-col gap-2">
                <h3 className="font-title text-title-md text-navy">
                  توسعه فرانت‌اند با React
                </h3>
                <div className="w-full h-2 rounded-full bg-pale-green">
                  <div className="h-full bg-jade-deep w-3/5 rounded-full"></div>
                </div>
                <span className="font-label text-label-md text-jade-deep tabular-nums">
                  ۶۵٪ تکمیل‌شده
                </span>
              </div>
            </div>
          </section>
        </main>
        <footer className="bg-card-white border-t border-border-subtle px-gutter-md py-3 flex items-center justify-between text-light-on-surface-variant font-label text-label-md">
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
