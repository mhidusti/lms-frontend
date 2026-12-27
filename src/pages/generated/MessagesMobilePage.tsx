import { Link } from 'react-router-dom'

export default function MessagesMobilePage() {
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-[884px] flex flex-col pb-20">
      <header className="h-16 bg-card-white border-b border-border-subtle px-gutter-md flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded bg-navy text-light-on-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-[18px]">
              chat
            </span>
          </span>
          {" "}
          <span className="font-title text-title-md text-navy">
            پیام‌ها
          </span>
        </div>
        <img src="https://lh3.googleusercontent.com/aida/ALJJyrC4fq6q-z93-MI3iioJ4jaEv2KUSZl0Kb2LWlR-1DD4xTds5-tg1mg6WCCJkWx8DQDfnqIhes3IErar_wn_IlQuGUbILOyRdF9dUcdWfWv5x5RpY1X1hdabt9TMxp73hjPc1XB7CD2pc62_Hq_oeNa9UXR63N8wwfnDXkaPfRCTH5fQSVx29nEqJLmQ_WhRmuH9x2WcysRW3FIUUtn3AMO_PRCeQO7OMZzz9izkPi58U4jDTXSP" alt="پارسا کریمی" className="w-8 h-8 rounded-full object-cover" />
      </header>
      <main className="flex-1 p-gutter-md flex flex-col gap-gutter-md">
        <div className="flex flex-col gap-2">
          <input type="search" placeholder="جست‌وجو در گفتگوها..." className="w-full rounded bg-card-white border border-border-subtle px-3 py-2 font-body text-body-md" />
          <div className="grid grid-cols-2 gap-1 bg-card-white p-1 rounded border border-border-subtle">
            <button type="button" className="py-1.5 rounded bg-jade-deep text-light-on-secondary font-label text-label-md">
              خصوصی
            </button>
            {" "}
            <button type="button" className="py-1.5 rounded font-label text-label-md text-light-on-surface-variant">
              گروهی
            </button>
          </div>
        </div>
        <section className="bg-card-white border border-border-subtle rounded-md divide-y divide-border-subtle">
          <div className="p-3 bg-jade-tint/60 flex items-center gap-3">
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrBMoXUvukUs7JCVPauNW1zpyXAV7OxSKnmBRXV7AZD2EcVB77kVaNrXVySKzm9goxTwdIbNxCLezMhSK9F3jL8qxNey6kateP2Uf07JxRknUypi1cD1e_iWL0L8IMvXc40VfDnXuYpoVo8TOqkltccCtwNqFY0BDqfCXmsdrAyX9VsyMufimYr3vZ1UpwOooC3Ug0UrG9nSoPElgsqhhiTM4-aJa8KQWz2dA3lJPGbCmY4aHW0s" alt="دکتر سارا محمدی" className="w-10 h-10 rounded-full object-cover" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-lg text-navy">
                  دکتر سارا محمدی
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                  ۱۴:۲۰
                </span>
              </div>
              <p className="font-body text-body-md text-text-primary truncate">
                فایل راهنمای توکن‌ها آماده شد.
              </p>
            </div>
            <span className="w-5 h-5 rounded-full bg-jade-deep text-light-on-secondary font-label text-label-sm flex items-center justify-center tabular-nums">
              ۱
            </span>
          </div>
          <div className="p-3 flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-navy text-light-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[18px]">
                groups
              </span>
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-lg text-navy">
                  گروه طراحی سیستم
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                  ۱۲:۰۵
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant truncate">
                مهسا: سوال درباره حالت تاریک...
              </p>
            </div>
            <span className="w-5 h-5 rounded-full bg-matte-gold text-navy font-label text-label-sm flex items-center justify-center tabular-nums">
              ۲
            </span>
          </div>
        </section>
        <section className="bg-card-white border border-border-subtle rounded-md p-3 flex flex-col gap-3">
          <div className="flex items-center justify-between pb-2 border-b border-border-subtle">
            <span className="font-title text-title-md text-navy">
              دکتر سارا محمدی
            </span>
            {" "}
            <span className="font-label text-label-sm text-jade-deep">
              آنلاین
            </span>
          </div>
          <div className="bg-warm-white rounded p-2.5 flex flex-col gap-1.5">
            <p className="font-body text-body-md text-text-primary">
              فایل راهنمای توکن‌های رنگ برای تمرین سوم آماده شد.
            </p>
            <div className="bg-pale-green rounded p-2 flex items-center justify-between">
              <span className="font-label text-label-sm text-navy">
                DesignTokens_v2.pdf
              </span>
              {" "}
              <a href="#" className="font-label text-label-sm text-jade-deep" onClick={(e) => e.preventDefault()}>
                دریافت
              </a>
            </div>
          </div>
          <div className="bg-navy text-light-on-primary rounded p-2.5 self-end max-w-[85%]">
            <p className="font-body text-body-md">
              ممنون استاد، تا ساعت ۱۶ ارسال می‌کنم.
            </p>
          </div>
          <div className="flex items-center gap-2 pt-2 border-t border-border-subtle">
            <button type="button" aria-label="پیوست" className="w-9 h-9 rounded border border-border-subtle text-navy flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[18px]">
                attach_file
              </span>
            </button>
            {" "}
            <input type="text" placeholder="پیام بنویسید..." className="flex-1 min-w-0 rounded bg-warm-white border border-border-subtle px-2.5 py-1.5 font-body text-body-md" />
            {" "}
            <button type="button" aria-label="ارسال" className="w-9 h-9 rounded bg-jade-deep text-light-on-secondary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[18px]">
                send
              </span>
            </button>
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
        <Link to="/dashboard/assignments" className="flex flex-col items-center justify-center gap-0.5 text-light-on-surface-variant">
          <span className="material-symbols-outlined text-[20px]">
            assignment
          </span>
          <span className="font-label text-label-sm">
            تکالیف
          </span>
        </Link>
        {" "}
        <Link to="/dashboard/messages" className="flex flex-col items-center justify-center gap-0.5 text-jade-deep">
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
