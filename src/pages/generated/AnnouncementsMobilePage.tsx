import { Link } from 'react-router-dom'

export default function AnnouncementsMobilePage() {
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-[884px] flex flex-col pb-20">
      <header className="h-16 bg-card-white border-b border-border-subtle px-gutter-md flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded bg-navy text-light-on-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-[18px]">
              campaign
            </span>
          </span>
          {" "}
          <span className="font-title text-title-md text-navy">
            اطلاعیه‌ها
          </span>
        </div>
        <img src="https://lh3.googleusercontent.com/aida/ALJJyrC4fq6q-z93-MI3iioJ4jaEv2KUSZl0Kb2LWlR-1DD4xTds5-tg1mg6WCCJkWx8DQDfnqIhes3IErar_wn_IlQuGUbILOyRdF9dUcdWfWv5x5RpY1X1hdabt9TMxp73hjPc1XB7CD2pc62_Hq_oeNa9UXR63N8wwfnDXkaPfRCTH5fQSVx29nEqJLmQ_WhRmuH9x2WcysRW3FIUUtn3AMO_PRCeQO7OMZzz9izkPi58U4jDTXSP" alt="پارسا کریمی" className="w-8 h-8 rounded-full object-cover" />
      </header>
      <main className="flex-1 p-gutter-md flex flex-col gap-gutter-md">
        <section className="bg-navy text-light-on-primary rounded-md p-gutter-md flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="px-2 py-0.5 rounded-full bg-matte-gold text-navy font-label text-label-sm">
              سنجاق‌شده
            </span>
            {" "}
            <span className="font-label text-label-sm text-pale-green tabular-nums">
              ۲۲ آذر ۱۴۰۵
            </span>
          </div>
          <h1 className="font-title text-title-md text-light-on-primary">
            برنامه امتحانات پایان ترم پاییز منتشر شد
          </h1>
          <Link to="/dashboard/schedule" className="self-start px-3 py-1.5 rounded bg-jade-deep text-light-on-secondary font-label text-label-md">
            مشاهده برنامه
          </Link>
        </section>
        <div className="grid grid-cols-3 gap-1 bg-card-white p-1 rounded border border-border-subtle">
          <button type="button" className="py-1.5 rounded bg-jade-deep text-light-on-secondary font-label text-label-sm">
            همه
          </button>
          {" "}
          <button type="button" className="py-1.5 rounded font-label text-label-sm text-light-on-surface-variant">
            مدرس
          </button>
          {" "}
          <button type="button" className="py-1.5 rounded font-label text-label-sm text-light-on-surface-variant">
            آموزش
          </button>
        </div>
        <section className="flex flex-col gap-gutter-sm">
          <article className="bg-card-white border-2 border-jade-deep rounded-md p-gutter-md flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="px-2 py-0.5 rounded-full bg-jade-tint text-jade-deep font-label text-label-sm">
                مدرس • طراحی سیستم
              </span>
              {" "}
              <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                ۲۳ آذر
              </span>
            </div>
            <h2 className="font-title text-title-md text-navy">
              بارگذاری فایل تمرین جلسه ۱۰
            </h2>
            <p className="font-body text-body-md text-text-primary">
              فایل راهنمای توکن‌های رنگ آماده شده است. لطفاً پیش از کلاس امروز مرور کنید.
            </p>
            <a href="#" className="self-start px-3 py-1.5 rounded bg-pale-green text-navy font-label text-label-md" onClick={(e) => e.preventDefault()}>
              دانلود پیوست
            </a>
          </article>
          <article className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <span className="px-2 py-0.5 rounded-full bg-pale-green text-navy font-label text-label-sm">
                آموزش
              </span>
              {" "}
              <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                ۲۱ آذر
              </span>
            </div>
            <h2 className="font-title text-title-md text-navy">
              به‌روزرسانی سامانه کلاس زنده
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              نسخه جدید کلاس آنلاین با کیفیت صدای بهتر فعال شد.
            </p>
          </article>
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
        <Link to="/dashboard/assignments" className="flex flex-col items-center justify-center gap-0.5 text-light-on-surface-variant">
          <span className="material-symbols-outlined text-[20px]">
            assignment
          </span>
          <span className="font-label text-label-sm">
            تکالیف
          </span>
        </Link>
        {" "}
        <Link to="/dashboard/announcements" className="flex flex-col items-center justify-center gap-0.5 text-jade-deep">
          <span className="material-symbols-outlined text-[20px]">
            campaign
          </span>
          <span className="font-label text-label-sm">
            اطلاعیه‌ها
          </span>
        </Link>
      </nav>
    </div>
  )
}
