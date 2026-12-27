import { Link } from 'react-router-dom'

export default function AssignmentsMobilePage() {
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-[884px] flex flex-col pb-20">
      <header className="h-16 bg-card-white border-b border-border-subtle px-gutter-md flex items-center justify-between sticky top-0 z-30">
        <span className="font-title text-title-md text-navy">
          تکالیف
        </span>
        {" "}
        <img src="https://lh3.googleusercontent.com/aida/ALJJyrC4fq6q-z93-MI3iioJ4jaEv2KUSZl0Kb2LWlR-1DD4xTds5-tg1mg6WCCJkWx8DQDfnqIhes3IErar_wn_IlQuGUbILOyRdF9dUcdWfWv5x5RpY1X1hdabt9TMxp73hjPc1XB7CD2pc62_Hq_oeNa9UXR63N8wwfnDXkaPfRCTH5fQSVx29nEqJLmQ_WhRmuH9x2WcysRW3FIUUtn3AMO_PRCeQO7OMZzz9izkPi58U4jDTXSP" alt="پارسا کریمی" className="w-8 h-8 rounded-full object-cover" />
      </header>
      <main className="flex-1 p-gutter-md flex flex-col gap-gutter-md">
        <div className="bg-navy text-light-on-primary rounded-md p-gutter-md flex items-center justify-between">
          <div>
            <h1 className="font-title text-title-md text-light-on-primary">
              ۲ تکلیف در انتظار
            </h1>
            <span className="font-label text-label-md text-pale-green tabular-nums">
              نزدیک‌ترین مهلت: ۲۵ آذر
            </span>
          </div>
          <span className="px-3 py-1 rounded-full bg-matte-gold text-navy font-label text-label-md">
            فوری
          </span>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto">
          <button type="button" className="px-3.5 py-2 rounded-full bg-navy text-light-on-primary font-label text-label-md shrink-0 tabular-nums">
            جدید (۲)
          </button>
          {" "}
          <button type="button" className="px-3.5 py-2 rounded-full bg-card-white border border-border-subtle text-navy font-label text-label-md shrink-0 tabular-nums">
            ارسال‌شده (۴)
          </button>
          {" "}
          <button type="button" className="px-3.5 py-2 rounded-full bg-card-white border border-border-subtle text-navy font-label text-label-md shrink-0 tabular-nums">
            نمره‌دار (۶)
          </button>
        </div>
        <div className="flex flex-col gap-gutter-sm">
          <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex flex-col gap-2">
            <span className="font-label text-label-md text-jade-deep">
              طراحی UI/UX
            </span>
            <h2 className="font-title text-title-md text-navy">
              تمرین ۳: توکن‌های رنگ در فیگما
            </h2>
            <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
              مهلت: ۲۵ آذر ۱۴۰۵
            </span>
            {" "}
            <Link to="/dashboard/assignments/detail" className="w-full py-2 rounded bg-jade-deep text-light-on-secondary text-center font-label text-label-md">
              ارسال تکلیف
            </Link>
          </div>
          <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex flex-col gap-2">
            <span className="font-label text-label-md text-jade-deep">
              توسعه React
            </span>
            <h2 className="font-title text-title-md text-navy">
              تمرین ۴: جدول فیلتردار
            </h2>
            <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
              مهلت: ۲۹ آذر ۱۴۰۵
            </span>
            {" "}
            <Link to="/dashboard/assignments/detail" className="w-full py-2 rounded bg-jade-deep text-light-on-secondary text-center font-label text-label-md">
              ارسال تکلیف
            </Link>
          </div>
        </div>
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
        <Link to="/dashboard/schedule" className="flex flex-col items-center justify-center gap-0.5 text-light-on-surface-variant">
          <span className="material-symbols-outlined text-[20px]">
            videocam
          </span>
          <span className="font-label text-label-sm">
            کلاس‌ها
          </span>
        </Link>
        {" "}
        <Link to="/dashboard/assignments" className="flex flex-col items-center justify-center gap-0.5 text-jade-deep">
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
