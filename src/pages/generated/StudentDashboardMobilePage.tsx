import { Link } from 'react-router-dom'

export default function StudentDashboardMobilePage() {
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-[884px] flex flex-col pb-20">
      <header className="h-16 bg-card-white border-b border-border-subtle px-gutter-md flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded bg-navy text-light-on-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-[18px]">
              school
            </span>
          </span>
          {" "}
          <span className="font-title text-title-md text-navy">
            داشبورد من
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
          <h1 className="font-title text-title-md text-light-on-primary">
            سلام پارسا، کلاس بعدی: طراحی سیستم
          </h1>
          <p className="font-label text-label-md text-matte-gold tabular-nums">
            شروع تا ۱۴ دقیقه دیگر
          </p>
          <Link to="/class/join" className="w-full py-2.5 rounded bg-jade-deep text-light-on-secondary text-center font-label text-label-lg">
            ورود به کلاس
          </Link>
        </section>
        <section className="grid grid-cols-2 gap-gutter-sm">
          <div className="bg-card-white border border-border-subtle rounded-md p-3">
            <span className="font-label text-label-md text-light-on-surface-variant">
              دوره‌های فعال
            </span>
            <p className="font-title text-title-md text-navy tabular-nums">
              ۴ دوره
            </p>
          </div>
          <div className="bg-card-white border border-border-subtle rounded-md p-3">
            <span className="font-label text-label-md text-light-on-surface-variant">
              معدل کل
            </span>
            <p className="font-title text-title-md text-navy tabular-nums">
              ۱۸.۶
            </p>
          </div>
          <div className="bg-card-white border border-border-subtle rounded-md p-3">
            <span className="font-label text-label-md text-light-on-surface-variant">
              حضور در کلاس
            </span>
            <p className="font-title text-title-md text-navy tabular-nums">
              ۲۸ جلسه
            </p>
          </div>
          <div className="bg-card-white border border-border-subtle rounded-md p-3">
            <span className="font-label text-label-md text-light-on-surface-variant">
              پیشرفت
            </span>
            <p className="font-title text-title-md text-jade-deep tabular-nums">
              ۷۴٪
            </p>
          </div>
        </section>
        <section className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex flex-col gap-gutter-sm">
          <h2 className="font-title text-title-md text-navy">
            کلاس‌ها و تکالیف امروز
          </h2>
          <div className="p-3 rounded bg-jade-tint border border-jade-deep flex items-center justify-between">
            <span className="font-body text-body-md text-navy">
              طراحی سیستم در فیگما
            </span>
            {" "}
            <span className="font-label text-label-md text-jade-deep tabular-nums">
              ۱۶:۰۰
            </span>
          </div>
          <div className="p-3 rounded bg-warm-white border border-border-subtle flex items-center justify-between">
            <span className="font-body text-body-md text-navy">
              تمرین ۳: توکن‌های رنگ
            </span>
            {" "}
            <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
              ۲۵ آذر
            </span>
          </div>
        </section>
        <section className="bg-pale-green rounded-md p-gutter-md flex flex-col gap-gutter-sm">
          <h2 className="font-title text-title-md text-navy">
            ادامه یادگیری
          </h2>
          <div className="bg-card-white border border-border-subtle rounded-md p-3 flex flex-col gap-2">
            <span className="font-title text-title-md text-navy">
              طراحی رابط و تجربه کاربری
            </span>
            <div className="w-full h-2 rounded-full bg-pale-green">
              <div className="h-full bg-jade-deep w-4/5 rounded-full"></div>
            </div>
            <span className="font-label text-label-md text-jade-deep tabular-nums">
              ۸۰٪ تکمیل‌شده
            </span>
          </div>
        </section>
      </main>
      <nav aria-label="ناوبری پایین موبایل" className="fixed bottom-0 inset-x-0 h-16 bg-card-white border-t border-border-subtle grid grid-cols-5 items-center z-40">
        <Link to="/dashboard" className="flex flex-col items-center justify-center gap-0.5 text-jade-deep">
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
        <Link to="/dashboard/schedule" className="flex flex-col items-center justify-center gap-0.5 text-light-on-surface-variant">
          <span className="material-symbols-outlined text-[20px]">
            videocam
          </span>
          <span className="font-label text-label-sm">
            کلاس‌ها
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
        <Link to="/dashboard/exams" className="flex flex-col items-center justify-center gap-0.5 text-light-on-surface-variant">
          <span className="material-symbols-outlined text-[20px]">
            quiz
          </span>
          <span className="font-label text-label-sm">
            آزمون‌ها
          </span>
        </Link>
      </nav>
    </div>
  )
}
