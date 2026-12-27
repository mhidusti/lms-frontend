import { Link } from 'react-router-dom'

export default function CourseOverviewMobilePage() {
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-[884px] flex flex-col pb-20">
      <header className="h-16 bg-card-white border-b border-border-subtle px-gutter-md flex items-center justify-between sticky top-0 z-30">
        <span className="font-title text-title-md text-navy">
          نمای کلی دوره
        </span>
        {" "}
        <img src="https://lh3.googleusercontent.com/aida/ALJJyrC4fq6q-z93-MI3iioJ4jaEv2KUSZl0Kb2LWlR-1DD4xTds5-tg1mg6WCCJkWx8DQDfnqIhes3IErar_wn_IlQuGUbILOyRdF9dUcdWfWv5x5RpY1X1hdabt9TMxp73hjPc1XB7CD2pc62_Hq_oeNa9UXR63N8wwfnDXkaPfRCTH5fQSVx29nEqJLmQ_WhRmuH9x2WcysRW3FIUUtn3AMO_PRCeQO7OMZzz9izkPi58U4jDTXSP" alt="پارسا کریمی" className="w-8 h-8 rounded-full object-cover" />
      </header>
      <main className="flex-1 p-gutter-md flex flex-col gap-gutter-md">
        <section className="bg-navy text-light-on-primary rounded-md p-gutter-md flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-matte-gold">
            طراحی محصول
          </span>
          <h1 className="font-title text-title-lg text-light-on-primary">
            طراحی رابط و تجربه کاربری
          </h1>
          <div className="w-full h-2 rounded-full bg-light-on-primary/20">
            <div className="h-full bg-matte-gold w-4/5 rounded-full"></div>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-pale-green tabular-nums">
              ۸۰٪ تکمیل‌شده
            </span>
            <Link to="/dashboard/courses/overview" className="px-4 py-2 rounded bg-jade-deep text-light-on-secondary font-label text-label-md">
              ادامه جلسه ۱۳
            </Link>
          </div>
        </section>
        <div className="flex items-center gap-2 overflow-x-auto">
          <button type="button" className="px-3.5 py-2 rounded-full bg-navy text-light-on-primary font-label text-label-md shrink-0">
            جلسات
          </button>
          {" "}
          <button type="button" className="px-3.5 py-2 rounded-full bg-card-white border border-border-subtle text-navy font-label text-label-md shrink-0">
            فایل‌ها
          </button>
          {" "}
          <button type="button" className="px-3.5 py-2 rounded-full bg-card-white border border-border-subtle text-navy font-label text-label-md shrink-0">
            تکالیف
          </button>
          {" "}
          <button type="button" className="px-3.5 py-2 rounded-full bg-card-white border border-border-subtle text-navy font-label text-label-md shrink-0">
            اطلاعیه‌ها
          </button>
        </div>
        <section className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex flex-col gap-gutter-sm">
          <h2 className="font-title text-title-md text-navy">
            سرفصل‌ها
          </h2>
          <div className="p-3 rounded bg-pale-green flex items-center justify-between">
            <span className="font-body text-body-md text-navy">
              ۱۱. کامپوننت‌های تعاملی
            </span>
            <span className="material-symbols-outlined text-[18px] text-jade-deep">
              check_circle
            </span>
          </div>
          <div className="p-3 rounded bg-jade-tint border border-jade-deep flex items-center justify-between">
            <span className="font-body text-body-md text-navy">
              ۱۳. تست کاربردپذیری
            </span>
            <Link to="/class/join" className="font-label text-label-md text-jade-deep">
              شروع
            </Link>
          </div>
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
        <Link to="/dashboard/courses" className="flex flex-col items-center justify-center gap-0.5 text-jade-deep">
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
