import { Link } from 'react-router-dom'
import DashboardSidebar from '../../components/DashboardSidebar'

export default function CourseOverviewDesktopPage() {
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
            <span>
              دوره‌های من
            </span>
            {" "}
            <span className="material-symbols-outlined text-[16px]">
              chevron_left
            </span>
            {" "}
            <span className="text-navy font-label text-label-lg">
              طراحی رابط و تجربه کاربری
            </span>
          </nav>
          <div className="flex items-center gap-gutter-md">
            <button type="button" aria-label="اعلان‌ها" className="w-10 h-10 rounded-full border border-border-subtle text-navy flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">
                notifications
              </span>
            </button>
            <div className="flex items-center gap-2 pr-3 border-r border-border-subtle">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrC4fq6q-z93-MI3iioJ4jaEv2KUSZl0Kb2LWlR-1DD4xTds5-tg1mg6WCCJkWx8DQDfnqIhes3IErar_wn_IlQuGUbILOyRdF9dUcdWfWv5x5RpY1X1hdabt9TMxp73hjPc1XB7CD2pc62_Hq_oeNa9UXR63N8wwfnDXkaPfRCTH5fQSVx29nEqJLmQ_WhRmuH9x2WcysRW3FIUUtn3AMO_PRCeQO7OMZzz9izkPi58U4jDTXSP" alt="پارسا کریمی" className="w-9 h-9 rounded-full object-cover" />
              {" "}
              <span className="font-label text-label-lg text-navy">
                پارسا کریمی
              </span>
            </div>
          </div>
        </header>
        <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg">
          <section className="bg-navy text-light-on-primary rounded-lg p-gutter-xl flex items-center justify-between gap-gutter-xl">
            <div className="flex flex-col gap-gutter-sm flex-1">
              <span className="self-start px-3 py-1 rounded-full bg-matte-gold text-navy font-label text-label-md">
                طراحی محصول
              </span>
              <h1 className="font-headline text-headline-lg text-light-on-primary">
                طراحی رابط و تجربه کاربری جامع (UI/UX)
              </h1>
              <div className="flex items-center gap-gutter-md mt-2">
                <div className="w-72 h-2.5 rounded-full bg-light-on-primary/20 overflow-hidden">
                  <div className="h-full bg-matte-gold w-4/5 rounded-full"></div>
                </div>
                <span className="font-label text-label-lg text-pale-green tabular-nums">
                  ۸۰٪ تکمیل‌شده (۱۲ از ۱۵ جلسه)
                </span>
              </div>
            </div>
            <Link to="/dashboard/courses/overview" className="px-gutter-xl py-3.5 rounded bg-jade-deep text-light-on-secondary hover:bg-jade font-label text-label-lg shrink-0">
              ادامه جلسه ۱۳
            </Link>
          </section>
          <div className="flex items-center gap-gutter-sm border-b border-border-subtle pb-gutter-sm">
            <button type="button" className="px-4 py-2 rounded-full bg-navy text-light-on-primary font-label text-label-lg">
              جلسات دوره
            </button>
            {" "}
            <button type="button" className="px-4 py-2 rounded-full bg-card-white border border-border-subtle text-navy font-label text-label-lg">
              فایل‌ها و جزوه‌ها
            </button>
            {" "}
            <button type="button" className="px-4 py-2 rounded-full bg-card-white border border-border-subtle text-navy font-label text-label-lg">
              تکالیف
            </button>
            {" "}
            <button type="button" className="px-4 py-2 rounded-full bg-card-white border border-border-subtle text-navy font-label text-label-lg">
              اطلاعیه‌ها
            </button>
          </div>
          <div className="grid grid-cols-12 gap-gutter-lg items-start">
            <section className="col-span-8 bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="font-title text-title-lg text-navy">
                سرفصل‌ها و وضعیت جلسات
              </h2>
              <div className="flex flex-col gap-gutter-sm">
                <div className="p-gutter-md rounded-md bg-pale-green flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[20px] text-jade-deep">
                      check_circle
                    </span>
                    <div>
                      <p className="font-title text-title-md text-navy">
                        جلسه ۱۱: طراحی کامپوننت‌های تعاملی در فیگما
                      </p>
                      <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                        ۵۵ دقیقه • تکمیل‌شده
                      </span>
                    </div>
                  </div>
                  <Link to="/dashboard/recordings" className="font-label text-label-lg text-jade-deep hover:underline">
                    مشاهده مجدد
                  </Link>
                </div>
                <div className="p-gutter-md rounded-md bg-pale-green flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[20px] text-jade-deep">
                      check_circle
                    </span>
                    <div>
                      <p className="font-title text-title-md text-navy">
                        جلسه ۱۲: مستندسازی توکن‌های رنگ و تایپوگرافی
                      </p>
                      <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                        ۴۸ دقیقه • تکمیل‌شده
                      </span>
                    </div>
                  </div>
                  <Link to="/dashboard/recordings" className="font-label text-label-lg text-jade-deep hover:underline">
                    مشاهده مجدد
                  </Link>
                </div>
                <div className="p-gutter-md rounded-md bg-jade-tint border border-jade-deep flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[20px] text-jade-deep">
                      play_circle
                    </span>
                    <div>
                      <p className="font-title text-title-md text-navy">
                        جلسه ۱۳: تست کاربردپذیری و تحلیل بازخورد
                      </p>
                      <span className="font-label text-label-md text-jade-deep tabular-nums">
                        ۶۲ دقیقه • در حال یادگیری
                      </span>
                    </div>
                  </div>
                  <Link to="/class/live" className="px-4 py-2 rounded bg-jade-deep text-light-on-secondary font-label text-label-md">
                    شروع جلسه
                  </Link>
                </div>
                <div className="p-gutter-md rounded-md bg-warm-white border border-border-subtle flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[20px] text-light-on-surface-variant">
                      radio_button_unchecked
                    </span>
                    <div>
                      <p className="font-title text-title-md text-navy">
                        جلسه ۱۴: تحویل پروژه نهایی به تیم توسعه
                      </p>
                      <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                        ۵۰ دقیقه • باز نشده
                      </span>
                    </div>
                  </div>
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    ۲۷ آذر
                  </span>
                </div>
              </div>
            </section>
            <aside className="col-span-4 flex flex-col gap-gutter-lg">
              <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                <h2 className="font-title text-title-md text-navy">
                  مدرس دوره
                </h2>
                <div className="flex items-center gap-3">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrBMoXUvukUs7JCVPauNW1zpyXAV7OxSKnmBRXV7AZD2EcVB77kVaNrXVySKzm9goxTwdIbNxCLezMhSK9F3jL8qxNey6kateP2Uf07JxRknUypi1cD1e_iWL0L8IMvXc40VfDnXuYpoVo8TOqkltccCtwNqFY0BDqfCXmsdrAyX9VsyMufimYr3vZ1UpwOooC3Ug0UrG9nSoPElgsqhhiTM4-aJa8KQWz2dA3lJPGbCmY4aHW0s" alt="دکتر سارا محمدی" className="w-14 h-14 rounded-full object-cover" />
                  <div>
                    <p className="font-title text-title-md text-navy">
                      دکتر سارا محمدی
                    </p>
                    <span className="font-label text-label-md text-light-on-surface-variant">
                      مدیر طراحی محصول
                    </span>
                  </div>
                </div>
                <Link to="/contact" className="w-full py-2.5 rounded bg-pale-green text-navy text-center font-label text-label-lg">
                  ارسال پیام به مدرس
                </Link>
              </div>
              <div className="bg-navy text-light-on-primary rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
                <span className="font-label text-label-md text-matte-gold">
                  کلاس زنده بعدی
                </span>
                <h3 className="font-title text-title-md text-light-on-primary">
                  رفع اشکال پروژه نهایی
                </h3>
                <p className="font-body text-body-md text-pale-green tabular-nums">
                  چهارشنبه ۲۵ آذر • ساعت ۱۸:۰۰
                </p>
                <Link to="/login" className="mt-2 w-full py-2.5 rounded bg-jade-deep text-light-on-secondary text-center font-label text-label-lg">
                  ورود به اتاق انتظار
                </Link>
              </div>
            </aside>
          </div>
        </main>
        <footer className="bg-card-white border-t border-border-subtle px-gutter-lg py-4 flex items-center justify-between text-light-on-surface-variant font-label text-label-md">
          <span>
            پشتیبانی • راهنما • قوانین و مقررات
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
