import { Link } from 'react-router-dom'

export default function MyCoursesMobilePage() {
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-[884px] flex flex-col pb-20">
      <header className="h-16 bg-card-white border-b border-border-subtle px-gutter-md flex items-center justify-between sticky top-0 z-30">
        <span className="font-title text-title-md text-navy">
          دوره‌های من
        </span>
        {" "}
        <img src="https://lh3.googleusercontent.com/aida/ALJJyrC4fq6q-z93-MI3iioJ4jaEv2KUSZl0Kb2LWlR-1DD4xTds5-tg1mg6WCCJkWx8DQDfnqIhes3IErar_wn_IlQuGUbILOyRdF9dUcdWfWv5x5RpY1X1hdabt9TMxp73hjPc1XB7CD2pc62_Hq_oeNa9UXR63N8wwfnDXkaPfRCTH5fQSVx29nEqJLmQ_WhRmuH9x2WcysRW3FIUUtn3AMO_PRCeQO7OMZzz9izkPi58U4jDTXSP" alt="پارسا کریمی" className="w-8 h-8 rounded-full object-cover" />
      </header>
      <main className="flex-1 p-gutter-md flex flex-col gap-gutter-md">
        <input type="search" placeholder="جست‌وجو در دوره‌های من..." className="w-full rounded bg-card-white border border-border-subtle px-3 py-2.5 font-body text-body-md" />
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button type="button" className="px-3.5 py-2 rounded-full bg-navy text-light-on-primary font-label text-label-md shrink-0 tabular-nums">
            فعال (۴)
          </button>
          {" "}
          <button type="button" className="px-3.5 py-2 rounded-full bg-card-white border border-border-subtle text-navy font-label text-label-md shrink-0 tabular-nums">
            تکمیل‌شده (۲)
          </button>
          {" "}
          <button type="button" className="px-3.5 py-2 rounded-full bg-card-white border border-border-subtle text-navy font-label text-label-md shrink-0 tabular-nums">
            پیش‌رو (۱)
          </button>
          {" "}
          <button type="button" className="px-3.5 py-2 rounded-full bg-card-white border border-border-subtle text-navy font-label text-label-md shrink-0 tabular-nums">
            علاقه‌مندی‌ها (۳)
          </button>
        </div>
        <div className="flex flex-col gap-gutter-sm">
          <article className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex flex-col gap-gutter-sm">
            <div className="flex gap-3 items-center">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrDz7m5M-Jv7FdNhgNJOj_1x3x0wFTMu0Rbxi2CIEku53UlkceYl37tgRGe4GO5VferbsdxuI558YVoK3ZnP37ZW4mN1Tsqqz6uwdnBs8TVEbuNNDT69TDNoBLgG_Bg7pVQiVrI0_-nnwo-TNsPSAbcy71hKFZx5nVWxGKNFY-GYyGXpPrSiCr-LwNFY5UqeXlD77AgEznXMS2zriH9a50lflufl5pvypDLdQs96OH_ZviM4R00meA" alt="UI/UX" className="w-16 h-16 rounded object-cover shrink-0" />
              <div>
                <h2 className="font-title text-title-md text-navy">
                  طراحی رابط و تجربه کاربری
                </h2>
                <span className="font-label text-label-md text-light-on-surface-variant">
                  دکتر سارا محمدی
                </span>
              </div>
            </div>
            <div className="w-full h-2 rounded-full bg-pale-green">
              <div className="h-full bg-jade-deep w-4/5 rounded-full"></div>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-jade-deep tabular-nums">
                ۸۰٪
              </span>
              <Link to="/dashboard/courses/overview" className="px-4 py-2 rounded bg-jade-deep text-light-on-secondary font-label text-label-md">
                ادامه یادگیری
              </Link>
            </div>
          </article>
          <article className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex flex-col gap-gutter-sm">
            <div className="flex gap-3 items-center">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrDOSd0CR1KpiE53qdpNUyps27wGejzz-rmfSyOZQ8Lj6gHfdG3M50cHylAF7_io-50k_GonSX5195GPcc4bp2xusEwCYzL7hkN-Lo7NFAR3-GMyd9t1zfsP8U0joIT4I0JsxrKugExhTYq-ug8d6YVfpBxwlSEH8a6b4S2IKDw2uOsNTd1skzRaPSvXkOMdIoJtSdQPI3_YlUMpR3e9oQxSUPHPr4e2rwS0yR-mLXfMNW4mIqfTgw" alt="React" className="w-16 h-16 rounded object-cover shrink-0" />
              <div>
                <h2 className="font-title text-title-md text-navy">
                  توسعه فرانت‌اند با React
                </h2>
                <span className="font-label text-label-md text-light-on-surface-variant">
                  کیانوش راد
                </span>
              </div>
            </div>
            <div className="w-full h-2 rounded-full bg-pale-green">
              <div className="h-full bg-jade-deep w-3/5 rounded-full"></div>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-jade-deep tabular-nums">
                ۶۵٪
              </span>
              <Link to="/dashboard/courses/overview" className="px-4 py-2 rounded bg-jade-deep text-light-on-secondary font-label text-label-md">
                ادامه یادگیری
              </Link>
            </div>
          </article>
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
