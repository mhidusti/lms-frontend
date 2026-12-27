import { Link } from 'react-router-dom'

export default function AttendanceMobilePage() {
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-[884px] flex flex-col pb-20">
      <header className="h-16 bg-card-white border-b border-border-subtle px-gutter-md flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded bg-navy text-light-on-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-[18px]">
              fact_check
            </span>
          </span>
          {" "}
          <span className="font-title text-title-md text-navy">
            حضور و غیاب
          </span>
        </div>
        <img src="https://lh3.googleusercontent.com/aida/ALJJyrC4fq6q-z93-MI3iioJ4jaEv2KUSZl0Kb2LWlR-1DD4xTds5-tg1mg6WCCJkWx8DQDfnqIhes3IErar_wn_IlQuGUbILOyRdF9dUcdWfWv5x5RpY1X1hdabt9TMxp73hjPc1XB7CD2pc62_Hq_oeNa9UXR63N8wwfnDXkaPfRCTH5fQSVx29nEqJLmQ_WhRmuH9x2WcysRW3FIUUtn3AMO_PRCeQO7OMZzz9izkPi58U4jDTXSP" alt="پارسا کریمی" className="w-8 h-8 rounded-full object-cover" />
      </header>
      <main className="flex-1 p-gutter-md flex flex-col gap-gutter-md">
        <section className="grid grid-cols-2 gap-gutter-sm">
          <select aria-label="دوره" className="rounded bg-card-white border border-border-subtle px-2.5 py-2 font-label text-label-md text-navy">
            <option>
              همه دوره‌ها
            </option>
            <option>
              طراحی سیستم
            </option>
          </select>
          {" "}
          <select aria-label="ترم" className="rounded bg-card-white border border-border-subtle px-2.5 py-2 font-label text-label-md text-navy">
            <option>
              پاییز ۱۴۰۵
            </option>
            <option>
              تابستان ۱۴۰۵
            </option>
          </select>
        </section>
        <section className="grid grid-cols-2 gap-gutter-sm">
          <div className="bg-card-white border border-border-subtle rounded-md p-3">
            <span className="font-label text-label-md text-light-on-surface-variant">
              حاضر
            </span>
            <p className="font-title text-title-md text-jade-deep tabular-nums">
              ۲۸ جلسه
            </p>
          </div>
          <div className="bg-navy text-light-on-primary rounded-md p-3">
            <span className="font-label text-label-md text-pale-green">
              درصد حضور
            </span>
            <p className="font-title text-title-md text-matte-gold tabular-nums">
              ۹۴٪
            </p>
          </div>
          <div className="bg-card-white border border-border-subtle rounded-md p-3">
            <span className="font-label text-label-md text-light-on-surface-variant">
              با تاخیر
            </span>
            <p className="font-title text-title-md text-navy tabular-nums">
              ۳ جلسه
            </p>
          </div>
          <div className="bg-card-white border border-border-subtle rounded-md p-3">
            <span className="font-label text-label-md text-light-on-surface-variant">
              غایب
            </span>
            <p className="font-title text-title-md text-light-error tabular-nums">
              ۱ جلسه
            </p>
          </div>
        </section>
        <section className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex flex-col gap-gutter-sm">
          <h2 className="font-title text-title-md text-navy">
            روند حضور ماهانه
          </h2>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between font-label text-label-md">
              <span>
                آذر ۱۴۰۵
              </span>
              <span className="text-jade-deep tabular-nums">
                ۹۵٪
              </span>
            </div>
            <div className="w-full h-3 rounded-full bg-pale-green overflow-hidden flex">
              <div className="bg-jade-deep h-full" style={{ width: "88%" }}></div>
              <div className="bg-matte-gold h-full" style={{ width: "12%" }}></div>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between font-label text-label-md">
              <span>
                آبان ۱۴۰۵
              </span>
              <span className="text-jade-deep tabular-nums">
                ۹۲٪
              </span>
            </div>
            <div className="w-full h-3 rounded-full bg-pale-green overflow-hidden flex">
              <div className="bg-jade-deep h-full" style={{ width: "84%" }}></div>
              <div className="bg-matte-gold h-full" style={{ width: "8%" }}></div>
              <div className="bg-light-error h-full" style={{ width: "8%" }}></div>
            </div>
          </div>
        </section>
        <section className="flex flex-col gap-gutter-sm">
          <h2 className="font-title text-title-md text-navy">
            جلسات اخیر
          </h2>
          <div className="bg-card-white border border-border-subtle rounded-md p-3 flex items-center justify-between">
            <div>
              <p className="font-label text-label-lg text-navy">
                مبانی پایتون — جلسه ۹
              </p>
              <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                ۲۱ آذر • ورود ۱۰:۰۲
              </span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-jade-tint text-jade-deep font-label text-label-sm">
              حاضر
            </span>
          </div>
          <div className="bg-card-white border border-border-subtle rounded-md p-3 flex items-center justify-between">
            <div>
              <p className="font-label text-label-lg text-navy">
                طراحی سیستم — جلسه ۹
              </p>
              <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                ۱۹ آذر • ورود ۱۶:۱۴
              </span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-gold-tint text-navy font-label text-label-sm">
              تاخیر
            </span>
          </div>
          <div className="bg-card-white border border-border-subtle rounded-md p-3 flex items-center justify-between">
            <div>
              <p className="font-label text-label-lg text-navy">
                مدیریت محصول — جلسه ۶
              </p>
              <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                ۱۵ آذر • —
              </span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-light-error text-light-on-error font-label text-label-sm">
              غایب
            </span>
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
            calendar_month
          </span>
          <span className="font-label text-label-sm">
            برنامه
          </span>
        </Link>
        {" "}
        <Link to="/class/join" className="flex flex-col items-center justify-center gap-0.5 text-jade-deep">
          <span className="material-symbols-outlined text-[20px]">
            fact_check
          </span>
          <span className="font-label text-label-sm">
            حضور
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
