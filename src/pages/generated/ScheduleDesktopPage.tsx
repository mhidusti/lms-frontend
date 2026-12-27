import { Link } from 'react-router-dom'
import { useLegacyScript } from '../../lib/legacy'
import DashboardSidebar from '../../components/DashboardSidebar'

const SCRIPT = "const tabs = document.querySelectorAll('.sched-tab');\n    const views = { day: document.getElementById('view-day'), week: document.getElementById('view-week'), month: document.getElementById('view-month') };\n    tabs.forEach(t => {\n      t.addEventListener('click', () => {\n        tabs.forEach(b => b.className = 'sched-tab px-4 py-1.5 rounded font-label text-label-lg text-light-on-surface-variant');\n        t.className = 'sched-tab px-4 py-1.5 rounded bg-jade-deep text-light-on-secondary font-label text-label-lg';\n        Object.keys(views).forEach(k => views[k].hidden = (k !== t.dataset.view));\n      });\n    });"

export default function ScheduleDesktopPage() {
  useLegacyScript(SCRIPT)
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-screen flex">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-20 bg-card-white border-b border-border-subtle px-gutter-lg flex items-center justify-between gap-gutter-lg sticky top-0 z-30">
          <nav aria-label="مسیر صفحه" className="flex items-center gap-2 font-label text-label-md text-light-on-surface-variant">
            <span>
              پنل دانش‌پذیر
            </span>
            {" "}
            <span className="material-symbols-outlined text-[16px]">
              chevron_left
            </span>
            {" "}
            <span className="text-navy font-label text-label-lg">
              برنامه کلاسی
            </span>
          </nav>
          <div className="flex items-center gap-gutter-md">
            <div className="relative w-72">
              <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute right-3 top-1/2 -translate-y-1/2">
                search
              </span>
              {" "}
              <input type="search" placeholder="جست‌وجو در دوره‌ها و کلاس‌ها..." className="w-full pr-9 pl-3 py-2 rounded bg-warm-white border border-border-subtle font-body text-body-md" />
            </div>
            <button type="button" aria-label="اعلان‌ها" className="relative w-10 h-10 rounded-full border border-border-subtle text-navy hover:bg-pale-green flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">
                notifications
              </span>
              {" "}
              <span className="absolute -top-1 -left-1 w-5 h-5 rounded-full bg-matte-gold text-navy font-label text-label-sm flex items-center justify-center tabular-nums">
                ۳
              </span>
            </button>
            {" "}
            <button type="button" aria-label="پیام‌ها" className="relative w-10 h-10 rounded-full border border-border-subtle text-navy hover:bg-pale-green flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">
                mail
              </span>
              {" "}
              <span className="absolute -top-1 -left-1 w-5 h-5 rounded-full bg-jade-deep text-light-on-secondary font-label text-label-sm flex items-center justify-center tabular-nums">
                ۲
              </span>
            </button>
            <div className="flex items-center gap-gutter-sm pr-gutter-sm border-r border-border-subtle">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrC4fq6q-z93-MI3iioJ4jaEv2KUSZl0Kb2LWlR-1DD4xTds5-tg1mg6WCCJkWx8DQDfnqIhes3IErar_wn_IlQuGUbILOyRdF9dUcdWfWv5x5RpY1X1hdabt9TMxp73hjPc1XB7CD2pc62_Hq_oeNa9UXR63N8wwfnDXkaPfRCTH5fQSVx29nEqJLmQ_WhRmuH9x2WcysRW3FIUUtn3AMO_PRCeQO7OMZzz9izkPi58U4jDTXSP" alt="پارسا کریمی" className="w-9 h-9 rounded-full object-cover" />
              <div className="flex flex-col">
                <span className="font-label text-label-lg text-navy">
                  پارسا کریمی
                </span>
                {" "}
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  دانش‌پذیر
                </span>
              </div>
            </div>
          </div>
        </header>
        <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg">
          <section className="bg-navy text-light-on-primary rounded-lg p-gutter-lg flex items-center justify-between gap-gutter-lg">
            <div className="flex items-center gap-gutter-md">
              <span className="w-14 h-14 rounded-lg bg-light-on-primary/10 text-matte-gold flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[28px]">
                  schedule
                </span>
              </span>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-matte-gold text-navy font-label text-label-md">
                    کلاس بعدی
                  </span>
                  {" "}
                  <span className="font-label text-label-md text-pale-green tabular-nums">
                    امروز ۲۳ آذر • ساعت ۱۶:۰۰ تا ۱۷:۳۰
                  </span>
                </div>
                <h1 className="font-headline text-headline-sm text-light-on-primary">
                  طراحی سیستم در فیگما — جلسه ۱۰ با دکتر سارا محمدی
                </h1>
              </div>
            </div>
            <Link to="/class/join" className="px-gutter-lg py-3 rounded bg-jade-deep text-light-on-secondary hover:bg-jade font-label text-label-lg flex items-center gap-2 shrink-0">
              <span className="material-symbols-outlined text-[20px]">
                videocam
              </span>
              {" "}
              <span>
                ورود به کلاس
              </span>
            </Link>
          </section>
          <section className="bg-card-white border border-border-subtle rounded-lg p-gutter-md flex items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-2">
              <button type="button" aria-label="هفته قبل" className="w-9 h-9 rounded border border-border-subtle text-navy hover:bg-pale-green flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px]">
                  chevron_right
                </span>
              </button>
              {" "}
              <span className="font-title text-title-md text-navy px-2 tabular-nums">
                ۲۱ تا ۲۷ آذر ۱۴۰۵
              </span>
              {" "}
              <button type="button" aria-label="هفته بعد" className="w-9 h-9 rounded border border-border-subtle text-navy hover:bg-pale-green flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px]">
                  chevron_left
                </span>
              </button>
              {" "}
              <button type="button" className="px-3 py-1.5 rounded bg-pale-green text-navy font-label text-label-md mr-2">
                امروز
              </button>
            </div>
            <div className="flex items-center gap-1 bg-warm-white p-1 rounded border border-border-subtle" role="tablist" aria-label="تغییر نمای تقویم">
              <button type="button" data-view="day" className="sched-tab px-4 py-1.5 rounded font-label text-label-lg text-light-on-surface-variant">
                روز
              </button>
              {" "}
              <button type="button" data-view="week" className="sched-tab px-4 py-1.5 rounded bg-jade-deep text-light-on-secondary font-label text-label-lg">
                هفته
              </button>
              {" "}
              <button type="button" data-view="month" className="sched-tab px-4 py-1.5 rounded font-label text-label-lg text-light-on-surface-variant">
                ماه
              </button>
            </div>
            <div className="flex items-center gap-gutter-md font-label text-label-md">
              <span className="flex items-center gap-1.5 text-navy">
                <span className="w-2.5 h-2.5 rounded-full bg-jade-deep"></span>
                برنامه‌ریزی‌شده
              </span>
              {" "}
              <span className="flex items-center gap-1.5 text-navy">
                <span className="w-2.5 h-2.5 rounded-full bg-matte-gold"></span>
                تغییر زمان
              </span>
              {" "}
              <span className="flex items-center gap-1.5 text-navy">
                <span className="w-2.5 h-2.5 rounded-full bg-light-error"></span>
                لغو شده
              </span>
            </div>
          </section>
          <section className="grid grid-cols-12 gap-gutter-lg items-start">
            <div className="col-span-8 bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              <div id="view-week" className="grid grid-cols-6 gap-gutter-sm">
                <div className="flex flex-col gap-2">
                  <div className="text-center p-2 rounded bg-warm-white border border-border-subtle">
                    <span className="block font-label text-label-md text-light-on-surface-variant">
                      شنبه
                    </span>
                    {" "}
                    <span className="font-title text-title-md text-navy tabular-nums">
                      ۲۱ آذر
                    </span>
                  </div>
                  <button type="button" className="sched-item text-right p-2.5 rounded-md bg-pale-green border border-border-subtle hover:border-jade-deep flex flex-col gap-1">
                    <span className="font-label text-label-sm text-jade-deep tabular-nums">
                      ۱۰:۰۰ - ۱۱:۳۰
                    </span>
                    {" "}
                    <span className="font-label text-label-lg text-navy">
                      مبانی پایتون
                    </span>
                    {" "}
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      دکتر رضا علوی
                    </span>
                    {" "}
                    <span className="mt-1 self-start px-2 py-0.5 rounded-full bg-card-white text-jade-deep font-label text-label-sm">
                      برگزار شد
                    </span>
                  </button>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="text-center p-2 rounded bg-warm-white border border-border-subtle">
                    <span className="block font-label text-label-md text-light-on-surface-variant">
                      یک‌شنبه
                    </span>
                    {" "}
                    <span className="font-title text-title-md text-navy tabular-nums">
                      ۲۲ آذر
                    </span>
                  </div>
                  <button type="button" className="sched-item text-right p-2.5 rounded-md bg-gold-tint border border-matte-gold flex flex-col gap-1">
                    <span className="font-label text-label-sm text-navy tabular-nums">
                      ۱۷:۰۰ - ۱۸:۳۰
                    </span>
                    {" "}
                    <span className="font-label text-label-lg text-navy">
                      مدیریت محصول
                    </span>
                    {" "}
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      مریم کریمی
                    </span>
                    {" "}
                    <span className="mt-1 self-start px-2 py-0.5 rounded-full bg-matte-gold text-navy font-label text-label-sm">
                      تغییر زمان
                    </span>
                  </button>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="text-center p-2 rounded bg-jade-deep text-light-on-secondary">
                    <span className="block font-label text-label-md">
                      دوشنبه (امروز)
                    </span>
                    {" "}
                    <span className="font-title text-title-md tabular-nums">
                      ۲۳ آذر
                    </span>
                  </div>
                  <button type="button" className="sched-item text-right p-2.5 rounded-md bg-jade-tint border-2 border-jade-deep flex flex-col gap-1">
                    <span className="font-label text-label-sm text-jade-deep tabular-nums">
                      ۱۶:۰۰ - ۱۷:۳۰
                    </span>
                    {" "}
                    <span className="font-label text-label-lg text-navy">
                      طراحی سیستم در فیگما
                    </span>
                    {" "}
                    <span className="font-label text-label-sm text-text-primary">
                      دکتر سارا محمدی
                    </span>
                    {" "}
                    <span className="mt-1 self-start px-2 py-0.5 rounded-full bg-jade-deep text-light-on-secondary font-label text-label-sm">
                      در شرف شروع
                    </span>
                  </button>
                  {" "}
                  <button type="button" className="sched-item text-right p-2.5 rounded-md bg-warm-white border border-border-subtle hover:border-jade-deep flex flex-col gap-1">
                    <span className="font-label text-label-sm text-navy tabular-nums">
                      ۱۸:۳۰ - ۲۰:۰۰
                    </span>
                    {" "}
                    <span className="font-label text-label-lg text-navy">
                      معماری کامپوننت ری‌اکت
                    </span>
                    {" "}
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      کیانوش راد
                    </span>
                    {" "}
                    <span className="mt-1 self-start px-2 py-0.5 rounded-full bg-pale-green text-navy font-label text-label-sm">
                      برنامه‌ریزی‌شده
                    </span>
                  </button>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="text-center p-2 rounded bg-warm-white border border-border-subtle">
                    <span className="block font-label text-label-md text-light-on-surface-variant">
                      سه‌شنبه
                    </span>
                    {" "}
                    <span className="font-title text-title-md text-navy tabular-nums">
                      ۲۴ آذر
                    </span>
                  </div>
                  <button type="button" className="sched-item text-right p-2.5 rounded-md bg-warm-white border border-light-error/40 flex flex-col gap-1">
                    <span className="font-label text-label-sm text-light-error tabular-nums">
                      ۱۴:۰۰ - ۱۵:۳۰
                    </span>
                    {" "}
                    <span className="font-label text-label-lg text-navy">
                      تحلیل داده کاربردی
                    </span>
                    {" "}
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      دکتر رضا علوی
                    </span>
                    {" "}
                    <span className="mt-1 self-start px-2 py-0.5 rounded-full bg-light-error text-light-on-error font-label text-label-sm">
                      لغو شده
                    </span>
                  </button>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="text-center p-2 rounded bg-warm-white border border-border-subtle">
                    <span className="block font-label text-label-md text-light-on-surface-variant">
                      چهارشنبه
                    </span>
                    {" "}
                    <span className="font-title text-title-md text-navy tabular-nums">
                      ۲۵ آذر
                    </span>
                  </div>
                  <button type="button" className="sched-item text-right p-2.5 rounded-md bg-warm-white border border-border-subtle hover:border-jade-deep flex flex-col gap-1">
                    <span className="font-label text-label-sm text-navy tabular-nums">
                      ۱۶:۰۰ - ۱۷:۳۰
                    </span>
                    {" "}
                    <span className="font-label text-label-lg text-navy">
                      طراحی سیستم در فیگما
                    </span>
                    {" "}
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      دکتر سارا محمدی
                    </span>
                    {" "}
                    <span className="mt-1 self-start px-2 py-0.5 rounded-full bg-pale-green text-navy font-label text-label-sm">
                      برنامه‌ریزی‌شده
                    </span>
                  </button>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="text-center p-2 rounded bg-warm-white border border-border-subtle">
                    <span className="block font-label text-label-md text-light-on-surface-variant">
                      پنج‌شنبه
                    </span>
                    {" "}
                    <span className="font-title text-title-md text-navy tabular-nums">
                      ۲۶ آذر
                    </span>
                  </div>
                  <button type="button" className="sched-item text-right p-2.5 rounded-md bg-warm-white border border-border-subtle hover:border-jade-deep flex flex-col gap-1">
                    <span className="font-label text-label-sm text-navy tabular-nums">
                      ۱۱:۰۰ - ۱۲:۳۰
                    </span>
                    {" "}
                    <span className="font-label text-label-lg text-navy">
                      کارگاه رفع اشکال UI
                    </span>
                    {" "}
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      نرگس علوی
                    </span>
                    {" "}
                    <span className="mt-1 self-start px-2 py-0.5 rounded-full bg-pale-green text-navy font-label text-label-sm">
                      برنامه‌ریزی‌شده
                    </span>
                  </button>
                </div>
              </div>
              <div id="view-day" hidden className="flex flex-col gap-gutter-sm">
                <h2 className="font-title text-title-md text-navy">
                  برنامه روز دوشنبه ۲۳ آذر ۱۴۰۵
                </h2>
                <div className="p-gutter-md rounded-md bg-jade-tint border border-jade-deep flex items-center justify-between">
                  <div>
                    <p className="font-title text-title-md text-navy">
                      طراحی سیستم در فیگما — جلسه ۱۰
                    </p>
                    <p className="font-label text-label-md text-text-primary tabular-nums">
                      ۱۶:۰۰ تا ۱۷:۳۰ • دکتر سارا محمدی
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-jade-deep text-light-on-secondary font-label text-label-md">
                    در شرف شروع
                  </span>
                </div>
                <div className="p-gutter-md rounded-md bg-warm-white border border-border-subtle flex items-center justify-between">
                  <div>
                    <p className="font-title text-title-md text-navy">
                      معماری کامپوننت ری‌اکت — جلسه ۸
                    </p>
                    <p className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                      ۱۸:۳۰ تا ۲۰:۰۰ • کیانوش راد
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-pale-green text-navy font-label text-label-md">
                    برنامه‌ریزی‌شده
                  </span>
                </div>
              </div>
              <div id="view-month" hidden className="flex flex-col gap-gutter-sm">
                <h2 className="font-title text-title-md text-navy">
                  تقویم ماهانه — آذر ۱۴۰۵
                </h2>
                <div className="grid grid-cols-7 gap-2 text-center font-label text-label-md text-light-on-surface-variant">
                  <span>
                    شنبه
                  </span>
                  <span>
                    یک‌شنبه
                  </span>
                  <span>
                    دوشنبه
                  </span>
                  <span>
                    سه‌شنبه
                  </span>
                  <span>
                    چهارشنبه
                  </span>
                  <span>
                    پنج‌شنبه
                  </span>
                  <span>
                    جمعه
                  </span>
                  <div className="p-2 rounded bg-warm-white border border-border-subtle text-navy tabular-nums">
                    ۲۱
                    <span className="block text-label-sm text-jade-deep">
                      ۱ کلاس
                    </span>
                  </div>
                  <div className="p-2 rounded bg-gold-tint border border-matte-gold text-navy tabular-nums">
                    ۲۲
                    <span className="block text-label-sm text-navy">
                      تغییر زمان
                    </span>
                  </div>
                  <div className="p-2 rounded bg-jade-deep text-light-on-secondary tabular-nums">
                    ۲۳
                    <span className="block text-label-sm">
                      ۲ کلاس
                    </span>
                  </div>
                  <div className="p-2 rounded bg-warm-white border border-light-error/40 text-navy tabular-nums">
                    ۲۴
                    <span className="block text-label-sm text-light-error">
                      لغو شده
                    </span>
                  </div>
                  <div className="p-2 rounded bg-warm-white border border-border-subtle text-navy tabular-nums">
                    ۲۵
                    <span className="block text-label-sm text-jade-deep">
                      ۱ کلاس
                    </span>
                  </div>
                  <div className="p-2 rounded bg-warm-white border border-border-subtle text-navy tabular-nums">
                    ۲۶
                    <span className="block text-label-sm text-jade-deep">
                      ۱ کلاس
                    </span>
                  </div>
                  <div className="p-2 rounded bg-pale-green text-light-on-surface-variant tabular-nums">
                    ۲۷
                    <span className="block text-label-sm">
                      تعطیل
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <aside className="col-span-4 bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  جزئیات کلاس انتخاب‌شده
                </span>
                {" "}
                <span className="px-2.5 py-0.5 rounded-full bg-jade-deep text-light-on-secondary font-label text-label-md">
                  در شرف شروع
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-headline text-headline-sm text-navy">
                  طراحی سیستم در فیگما
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  جلسه ۱۰: معماری توکن‌های رنگ و تایپوگرافی
                </p>
              </div>
              <div className="flex items-center gap-gutter-sm p-3 rounded-md bg-pale-green">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrBMoXUvukUs7JCVPauNW1zpyXAV7OxSKnmBRXV7AZD2EcVB77kVaNrXVySKzm9goxTwdIbNxCLezMhSK9F3jL8qxNey6kateP2Uf07JxRknUypi1cD1e_iWL0L8IMvXc40VfDnXuYpoVo8TOqkltccCtwNqFY0BDqfCXmsdrAyX9VsyMufimYr3vZ1UpwOooC3Ug0UrG9nSoPElgsqhhiTM4-aJa8KQWz2dA3lJPGbCmY4aHW0s" alt="دکتر سارا محمدی" className="w-11 h-11 rounded-full object-cover" />
                <div>
                  <p className="font-label text-label-lg text-navy">
                    دکتر سارا محمدی
                  </p>
                  <p className="font-label text-label-md text-jade-deep">
                    مدرس طراحی محصول
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-2 font-body text-body-md">
                <div className="flex items-center justify-between py-2 border-b border-border-subtle">
                  <span className="text-light-on-surface-variant">
                    تاریخ برگزاری
                  </span>
                  {" "}
                  <span className="text-navy font-label text-label-lg tabular-nums">
                    دوشنبه ۲۳ آذر ۱۴۰۵
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border-subtle">
                  <span className="text-light-on-surface-variant">
                    ساعت
                  </span>
                  {" "}
                  <span className="text-navy font-label text-label-lg tabular-nums">
                    ۱۶:۰۰ تا ۱۷:۳۰
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border-subtle">
                  <span className="text-light-on-surface-variant">
                    بستر برگزاری
                  </span>
                  {" "}
                  <span className="text-navy font-label text-label-lg">
                    کلاس زنده آکادمی نوین
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-2 pt-2">
                <Link to="/class/join" className="w-full py-2.5 rounded bg-jade-deep text-light-on-secondary hover:bg-jade text-center font-label text-label-lg">
                  ورود به کلاس آنلاین
                </Link>
                {" "}
                <Link to="/dashboard/courses/overview" className="w-full py-2.5 rounded border border-border-subtle text-navy hover:bg-pale-green text-center font-label text-label-lg">
                  مشاهده سرفصل و فایل‌ها
                </Link>
              </div>
            </aside>
          </section>
        </main>
        <footer className="bg-card-white border-t border-border-subtle px-gutter-lg py-4 flex items-center justify-between text-light-on-surface-variant">
          <div className="flex items-center gap-gutter-lg font-label text-label-md">
            <Link to="/contact" className="hover:text-navy">
              پشتیبانی
            </Link>
            {" "}
            <a href="#" className="hover:text-navy" onClick={(e) => e.preventDefault()}>
              راهنما
            </a>
            {" "}
            <a href="#" className="hover:text-navy" onClick={(e) => e.preventDefault()}>
              قوانین و مقررات
            </a>
          </div>
          <span className="font-label text-label-md tabular-nums">
            نسخه ۲.۴.۰
          </span>
        </footer>
      </div>
    </div>
  )
}
