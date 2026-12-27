import { Link } from 'react-router-dom'
import { useLegacyScript } from '../../lib/legacy'
import DashboardSidebar from '../../components/DashboardSidebar'

const SCRIPT = "const annTabs = document.querySelectorAll('.ann-tab');\n    annTabs.forEach(t => {\n      t.addEventListener('click', () => {\n        annTabs.forEach(b => b.className = 'ann-tab px-4 py-2 rounded font-label text-label-lg text-light-on-surface-variant');\n        t.className = 'ann-tab px-4 py-2 rounded bg-jade-deep text-light-on-secondary font-label text-label-lg';\n      });\n    });"

export default function AnnouncementsDesktopPage() {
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
              اطلاعیه‌ها
            </span>
          </nav>
          <div className="flex items-center gap-gutter-md">
            <div className="relative w-72">
              <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute right-3 top-1/2 -translate-y-1/2">
                search
              </span>
              {" "}
              <input type="search" placeholder="جست‌وجو در اطلاعیه‌ها..." className="w-full pr-9 pl-3 py-2 rounded bg-warm-white border border-border-subtle font-body text-body-md" />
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
            <div className="flex items-start gap-gutter-md">
              <span className="w-12 h-12 rounded-lg bg-light-on-primary/10 text-matte-gold flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[24px]">
                  push_pin
                </span>
              </span>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-matte-gold text-navy font-label text-label-sm">
                    سنجاق‌شده • آموزش
                  </span>
                  {" "}
                  <span className="font-label text-label-md text-pale-green tabular-nums">
                    ۲۲ آذر ۱۴۰۵
                  </span>
                </div>
                <h1 className="font-headline text-headline-sm text-light-on-primary">
                  برنامه زمان‌بندی امتحانات پایان ترم پاییز ۱۴۰۵ منتشر شد
                </h1>
                <p className="font-body text-body-md text-pale-green">
                  تمام آزمون‌های پایانی از ۵ تا ۱۸ دی‌ماه به‌صورت برخط در سامانه برگزار می‌شوند.
                </p>
              </div>
            </div>
            <Link to="/dashboard/schedule" className="px-4 py-2.5 rounded bg-jade-deep text-light-on-secondary hover:bg-jade font-label text-label-lg shrink-0">
              مشاهده برنامه
            </Link>
          </section>
          <section className="flex items-center justify-between">
            <div className="flex items-center gap-2 bg-card-white p-1.5 rounded-md border border-border-subtle" role="tablist">
              <button type="button" data-ann="all" className="ann-tab px-4 py-2 rounded bg-jade-deep text-light-on-secondary font-label text-label-lg">
                همه اطلاعیه‌ها
              </button>
              {" "}
              <button type="button" data-ann="teacher" className="ann-tab px-4 py-2 rounded font-label text-label-lg text-light-on-surface-variant">
                اطلاعیه‌های مدرس
              </button>
              {" "}
              <button type="button" data-ann="admin" className="ann-tab px-4 py-2 rounded font-label text-label-lg text-light-on-surface-variant">
                اطلاعیه‌های آموزش
              </button>
            </div>
            <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
              ۴ اطلاعیه خوانده‌نشده
            </span>
          </section>
          <section className="grid grid-cols-12 gap-gutter-lg items-start">
            <div className="col-span-5 bg-card-white border border-border-subtle rounded-lg divide-y divide-border-subtle overflow-hidden">
              <button type="button" className="w-full text-right p-gutter-md bg-jade-tint/60 flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded-full bg-jade-deep text-light-on-secondary font-label text-label-sm">
                    مدرس • طراحی سیستم
                  </span>
                  {" "}
                  <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                    ۲۳ آذر ۱۴۰۵
                  </span>
                </div>
                <h2 className="font-title text-title-md text-navy">
                  بارگذاری فایل تمرین جلسه ۱۰ و راهنمای توکن‌ها
                </h2>
                <p className="font-body text-body-md text-text-primary line-clamp-2">
                  دانش‌پذیران گرامی، لطفاً پیش از جلسه امروز فایل راهنما را مطالعه فرمایید.
                </p>
              </button>
              {" "}
              <button type="button" className="w-full text-right p-gutter-md hover:bg-warm-white flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded-full bg-pale-green text-navy font-label text-label-sm">
                    آموزش
                  </span>
                  {" "}
                  <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                    ۲۱ آذر ۱۴۰۵
                  </span>
                </div>
                <h2 className="font-title text-title-md text-navy">
                  به‌روزرسانی سامانه کلاس زنده و بهبود کیفیت صدا
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2">
                  نسخه جدید کلاس آنلاین با پشتیبانی از پهنای باند کمتر فعال شد.
                </p>
              </button>
              {" "}
              <button type="button" className="w-full text-right p-gutter-md hover:bg-warm-white flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded-full bg-gold-tint text-navy font-label text-label-sm">
                    مدرس • مدیریت محصول
                  </span>
                  {" "}
                  <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                    ۱۹ آذر ۱۴۰۵
                  </span>
                </div>
                <h2 className="font-title text-title-md text-navy">
                  تغییر زمان جلسه یک‌شنبه ۲۲ آذر به ساعت ۱۷:۰۰
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2">
                  کلاس مدیریت محصول این هفته با یک ساعت تاخیر برگزار می‌شود.
                </p>
              </button>
            </div>
            <article className="col-span-7 bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between pb-gutter-md border-b border-border-subtle">
                <div className="flex items-center gap-gutter-sm">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrBMoXUvukUs7JCVPauNW1zpyXAV7OxSKnmBRXV7AZD2EcVB77kVaNrXVySKzm9goxTwdIbNxCLezMhSK9F3jL8qxNey6kateP2Uf07JxRknUypi1cD1e_iWL0L8IMvXc40VfDnXuYpoVo8TOqkltccCtwNqFY0BDqfCXmsdrAyX9VsyMufimYr3vZ1UpwOooC3Ug0UrG9nSoPElgsqhhiTM4-aJa8KQWz2dA3lJPGbCmY4aHW0s" alt="دکتر سارا محمدی" className="w-11 h-11 rounded-full object-cover" />
                  <div>
                    <h2 className="font-title text-title-md text-navy">
                      دکتر سارا محمدی
                    </h2>
                    <span className="font-label text-label-md text-jade-deep">
                      مدرس دوره طراحی سیستم در فیگما
                    </span>
                  </div>
                </div>
                <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                  ۲۳ آذر ۱۴۰۵ • ساعت ۱۰:۱۵
                </span>
              </div>
              <h3 className="font-headline text-headline-sm text-navy">
                بارگذاری فایل تمرین جلسه ۱۰ و راهنمای توکن‌ها
              </h3>
              <div className="font-body text-body-lg text-text-primary flex flex-col gap-3">
                <p>
                  دانش‌پذیران گرامی، سلام.
                </p>
                <p>
                  فایل راهنمای معماری توکن‌های رنگ و تایپوگرافی برای تمرین سوم در بخش منابع دوره بارگذاری شده است. لطفاً پیش از شروع کلاس امروز (ساعت ۱۶:۰۰)، ساختار نام‌گذاری متغیرها را بررسی کنید تا در کارگاه عملی روی پیاده‌سازی آن تمرکز کنیم.
                </p>
                <p>
                  مهلت نهایی ارسال این تمرین تا روز پنج‌شنبه ۲۵ آذر ساعت ۲۳:۵۹ است.
                </p>
              </div>
              <div className="bg-pale-green rounded-md p-gutter-md flex items-center justify-between">
                <div className="flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-[22px] text-jade-deep">
                    description
                  </span>
                  <div>
                    <p className="font-label text-label-lg text-navy">
                      DesignTokens_Guide_v2.pdf
                    </p>
                    <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                      ۲.۴ مگابایت
                    </span>
                  </div>
                </div>
                <a href="#" className="px-4 py-2 rounded bg-jade-deep text-light-on-secondary font-label text-label-md" onClick={(e) => e.preventDefault()}>
                  دانلود پیوست
                </a>
              </div>
            </article>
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
