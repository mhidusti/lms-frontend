import { Link } from 'react-router-dom'
import DashboardSidebar from '../../components/DashboardSidebar'

export default function StudentDashboardDesktopPage() {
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
              داشبورد
            </span>
          </nav>
          <div className="flex items-center gap-gutter-md">
            <div className="relative w-72">
              <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute right-3 top-1/2 -translate-y-1/2">
                search
              </span>
              {" "}
              <input type="search" placeholder="جست‌وجو در دوره‌ها و تکالیف..." className="w-full pr-9 pl-3 py-2 rounded bg-warm-white border border-border-subtle font-body text-body-md" />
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
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrC4fq6q-z93-MI3iioJ4jaEv2KUSZl0Kb2LWlR-1DD4xTds5-tg1mg6WCCJkWx8DQDfnqIhes3IErar_wn_IlQuGUbILOyRdF9dUcdWfWv5x5RpY1X1hdabt9TMxp73hjPc1XB7CD2pc62_Hq_oeNa9UXR63N8wwfnDXkaPfRCTH5fQSVx29nEqJLmQ_WhRmuH9x2WcysRW3FIUUtn3AMO_PRCeQO7OMZzz9izkPi58U4jDTXSP" alt="پارسا کریمی" className="w-16 h-16 rounded-full object-cover border-2 border-matte-gold" />
              <div className="flex flex-col gap-1">
                <h1 className="font-headline text-headline-md text-light-on-primary">
                  سلام پارسا، وقت کلاس بعدی نزدیک است
                </h1>
                <p className="font-body text-body-md text-pale-green">
                  کلاس زنده «طراحی سیستم در فیگما» با دکتر سارا محمدی — تا شروع کلاس:
                  {" "}
                  <strong className="text-matte-gold tabular-nums">
                    ۱۴ دقیقه و ۲۰ ثانیه
                  </strong>
                </p>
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
          <section className="grid grid-cols-4 gap-gutter-lg">
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex items-center justify-between">
              <div>
                <span className="font-label text-label-md text-light-on-surface-variant">
                  دوره‌های فعال
                </span>
                <p className="font-headline text-headline-md text-navy tabular-nums mt-1">
                  ۴ دوره
                </p>
              </div>
              <span className="w-11 h-11 rounded-md bg-jade-tint text-jade-deep flex items-center justify-center">
                <span className="material-symbols-outlined text-[22px]">
                  menu_book
                </span>
              </span>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex items-center justify-between">
              <div>
                <span className="font-label text-label-md text-light-on-surface-variant">
                  کلاس‌های شرکت‌شده
                </span>
                <p className="font-headline text-headline-md text-navy tabular-nums mt-1">
                  ۲۸ جلسه
                </p>
              </div>
              <span className="w-11 h-11 rounded-md bg-pale-green text-navy flex items-center justify-center">
                <span className="material-symbols-outlined text-[22px]">
                  fact_check
                </span>
              </span>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex items-center justify-between">
              <div>
                <span className="font-label text-label-md text-light-on-surface-variant">
                  معدل کل نمرات
                </span>
                <p className="font-headline text-headline-md text-navy tabular-nums mt-1">
                  ۱۸.۶ از ۲۰
                </p>
              </div>
              <span className="w-11 h-11 rounded-md bg-gold-tint text-navy flex items-center justify-center">
                <span className="material-symbols-outlined text-[22px]">
                  grade
                </span>
              </span>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex items-center justify-between">
              <div>
                <span className="font-label text-label-md text-light-on-surface-variant">
                  میانگین پیشرفت
                </span>
                <p className="font-headline text-headline-md text-jade-deep tabular-nums mt-1">
                  ۷۴٪
                </p>
              </div>
              <span className="w-11 h-11 rounded-md bg-jade-tint text-jade-deep flex items-center justify-center">
                <span className="material-symbols-outlined text-[22px]">
                  trending_up
                </span>
              </span>
            </div>
          </section>
          <section className="grid grid-cols-12 gap-gutter-lg">
            <div className="col-span-6 bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <h2 className="font-title text-title-lg text-navy">
                  برنامه کلاس‌های امروز
                </h2>
                <Link to="/dashboard/schedule" className="font-label text-label-md text-jade-deep hover:underline">
                  تقویم کامل
                </Link>
              </div>
              <div className="flex flex-col gap-gutter-sm">
                <div className="p-gutter-md rounded-md bg-jade-tint border border-jade-deep flex items-center justify-between">
                  <div className="flex items-center gap-gutter-sm">
                    <span className="font-title text-title-md text-jade-deep tabular-nums">
                      ۱۶:۰۰
                    </span>
                    <div>
                      <p className="font-title text-title-md text-navy">
                        طراحی سیستم در فیگما
                      </p>
                      <p className="font-label text-label-md text-text-primary">
                        دکتر سارا محمدی • جلسه ۱۰
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-jade-deep text-light-on-secondary font-label text-label-md">
                    در شرف شروع
                  </span>
                </div>
                <div className="p-gutter-md rounded-md bg-warm-white border border-border-subtle flex items-center justify-between">
                  <div className="flex items-center gap-gutter-sm">
                    <span className="font-title text-title-md text-navy tabular-nums">
                      ۱۸:۳۰
                    </span>
                    <div>
                      <p className="font-title text-title-md text-navy">
                        معماری کامپوننت در ری‌اکت
                      </p>
                      <p className="font-label text-label-md text-light-on-surface-variant">
                        کیانوش راد • جلسه ۸
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-pale-green text-navy font-label text-label-md">
                    برنامه‌ریزی‌شده
                  </span>
                </div>
              </div>
            </div>
            <div className="col-span-6 bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <h2 className="font-title text-title-lg text-navy">
                  تکالیف و آزمون‌های پیش‌رو
                </h2>
                <Link to="/dashboard/announcements" className="font-label text-label-md text-jade-deep hover:underline">
                  مشاهده همه
                </Link>
              </div>
              <div className="flex flex-col gap-gutter-sm">
                <div className="p-gutter-md rounded-md bg-warm-white border border-border-subtle flex items-center justify-between">
                  <div>
                    <p className="font-title text-title-md text-navy">
                      تمرین ۳: توکن‌های رنگ در فیگما
                    </p>
                    <p className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                      مهلت تحویل: ۲۵ آذر ۱۴۰۵
                    </p>
                  </div>
                  <Link to="/dashboard/assignments/detail" className="px-3 py-1.5 rounded bg-navy text-light-on-primary font-label text-label-md">
                    ارسال تکلیف
                  </Link>
                </div>
                <div className="p-gutter-md rounded-md bg-warm-white border border-border-subtle flex items-center justify-between">
                  <div>
                    <p className="font-title text-title-md text-navy">
                      آزمون میان‌ترم طراحی تجربه کاربری
                    </p>
                    <p className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                      ۲۸ آذر ۱۴۰۵ • ۳۰ دقیقه
                    </p>
                  </div>
                  <Link to="/dashboard/exams/info" className="px-3 py-1.5 rounded bg-pale-green text-navy font-label text-label-md">
                    جزئیات آزمون
                  </Link>
                </div>
              </div>
            </div>
          </section>
          <section className="bg-pale-green rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-lg text-navy">
                ادامه یادگیری
              </h2>
              <Link to="/dashboard/courses" className="font-label text-label-md text-jade-deep hover:underline">
                همه دوره‌های من
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-gutter-lg">
              <article className="bg-card-white border border-border-subtle rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrDz7m5M-Jv7FdNhgNJOj_1x3x0wFTMu0Rbxi2CIEku53UlkceYl37tgRGe4GO5VferbsdxuI558YVoK3ZnP37ZW4mN1Tsqqz6uwdnBs8TVEbuNNDT69TDNoBLgG_Bg7pVQiVrI0_-nnwo-TNsPSAbcy71hKFZx5nVWxGKNFY-GYyGXpPrSiCr-LwNFY5UqeXlD77AgEznXMS2zriH9a50lflufl5pvypDLdQs96OH_ZviM4R00meA" alt="طراحی UI/UX" className="w-full h-36 object-cover rounded" />
                <h3 className="font-title text-title-md text-navy">
                  طراحی رابط و تجربه کاربری
                </h3>
                <div className="w-full h-2 rounded-full bg-pale-green overflow-hidden">
                  <div className="h-full bg-jade-deep w-4/5 rounded-full"></div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                    ۸۰٪ تکمیل‌شده
                  </span>
                  {" "}
                  <Link to="/dashboard/courses/overview" className="font-label text-label-lg text-jade-deep hover:underline">
                    ادامه
                  </Link>
                </div>
              </article>
              <article className="bg-card-white border border-border-subtle rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrDOSd0CR1KpiE53qdpNUyps27wGejzz-rmfSyOZQ8Lj6gHfdG3M50cHylAF7_io-50k_GonSX5195GPcc4bp2xusEwCYzL7hkN-Lo7NFAR3-GMyd9t1zfsP8U0joIT4I0JsxrKugExhTYq-ug8d6YVfpBxwlSEH8a6b4S2IKDw2uOsNTd1skzRaPSvXkOMdIoJtSdQPI3_YlUMpR3e9oQxSUPHPr4e2rwS0yR-mLXfMNW4mIqfTgw" alt="ری‌اکت" className="w-full h-36 object-cover rounded" />
                <h3 className="font-title text-title-md text-navy">
                  توسعه حرفه‌ای فرانت‌اند با React
                </h3>
                <div className="w-full h-2 rounded-full bg-pale-green overflow-hidden">
                  <div className="h-full bg-jade-deep w-3/5 rounded-full"></div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                    ۶۵٪ تکمیل‌شده
                  </span>
                  {" "}
                  <Link to="/dashboard/courses/overview" className="font-label text-label-lg text-jade-deep hover:underline">
                    ادامه
                  </Link>
                </div>
              </article>
              <article className="bg-card-white border border-border-subtle rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrA2WE8upME4u8y7z4GvoULzc0O5as4SRbPpl9BOrMkqKICepiU9gH4uq9i-gSjh9BmeA6PCnvYGgFiozf33Svqi_DK3kN_hw_BeeUjRVzV0lQP255BqJ84z6zxyXEpK6NNPTIIx6WTseMB-mlphdnrYM9q52DOJmrjvHCVg0ikw3x7qBOmqAjPnIjCiI4jENGkzrs3xdKHreFMb_BDH3SMv-TYfd3I8IuiNgDlCjl3MDEVPwDrBZXPxq3JszIo" alt="پایتون" className="w-full h-36 object-cover rounded" />
                <h3 className="font-title text-title-md text-navy">
                  پایتون و تحلیل داده کاربردی
                </h3>
                <div className="w-full h-2 rounded-full bg-pale-green overflow-hidden">
                  <div className="h-full bg-jade-deep w-1/2 rounded-full"></div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                    ۵۰٪ تکمیل‌شده
                  </span>
                  {" "}
                  <Link to="/dashboard/courses/overview" className="font-label text-label-lg text-jade-deep hover:underline">
                    ادامه
                  </Link>
                </div>
              </article>
            </div>
          </section>
          <section className="grid grid-cols-12 gap-gutter-lg">
            <div className="col-span-7 bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="font-title text-title-lg text-navy">
                نمودار مطالعه هفتگی (ساعت)
              </h2>
              <div className="h-44 flex items-end justify-between gap-gutter-md pt-gutter-md border-b border-border-subtle pb-2">
                <div className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-jade-tint rounded-t h-16"></div>
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    شنبه
                  </span>
                </div>
                <div className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-jade-deep rounded-t h-28"></div>
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    یک‌شنبه
                  </span>
                </div>
                <div className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-jade-tint rounded-t h-20"></div>
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    دوشنبه
                  </span>
                </div>
                <div className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-jade-deep rounded-t h-32"></div>
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    سه‌شنبه
                  </span>
                </div>
                <div className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-jade-tint rounded-t h-24"></div>
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    چهارشنبه
                  </span>
                </div>
                <div className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-jade-tint rounded-t h-12"></div>
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    پنج‌شنبه
                  </span>
                </div>
                <div className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-pale-green rounded-t h-8"></div>
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    جمعه
                  </span>
                </div>
              </div>
            </div>
            <div className="col-span-5 bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <h2 className="font-title text-title-lg text-navy">
                  تقویم آموزشی — آذر ۱۴۰۵
                </h2>
                <span className="font-label text-label-md text-jade-deep">
                  امروز: ۲۳ آذر
                </span>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center font-label text-label-md text-light-on-surface-variant">
                <span>
                  ش
                </span>
                <span>
                  ی
                </span>
                <span>
                  د
                </span>
                <span>
                  س
                </span>
                <span>
                  چ
                </span>
                <span>
                  پ
                </span>
                <span>
                  ج
                </span>
                {" "}
                <span className="py-1.5 text-navy tabular-nums">
                  ۱۷
                </span>
                <span className="py-1.5 text-navy tabular-nums">
                  ۱۸
                </span>
                <span className="py-1.5 text-navy tabular-nums">
                  ۱۹
                </span>
                <span className="py-1.5 text-navy tabular-nums">
                  ۲۰
                </span>
                <span className="py-1.5 text-navy tabular-nums">
                  ۲۱
                </span>
                <span className="py-1.5 text-navy tabular-nums">
                  ۲۲
                </span>
                <span className="py-1.5 rounded bg-jade-deep text-light-on-secondary tabular-nums">
                  ۲۳
                </span>
                {" "}
                <span className="py-1.5 text-navy tabular-nums">
                  ۲۴
                </span>
                <span className="py-1.5 rounded bg-gold-tint text-navy tabular-nums">
                  ۲۵
                </span>
                <span className="py-1.5 text-navy tabular-nums">
                  ۲۶
                </span>
                <span className="py-1.5 text-navy tabular-nums">
                  ۲۷
                </span>
                <span className="py-1.5 rounded bg-jade-tint text-jade-deep tabular-nums">
                  ۲۸
                </span>
                <span className="py-1.5 text-navy tabular-nums">
                  ۲۹
                </span>
                <span className="py-1.5 text-navy tabular-nums">
                  ۳۰
                </span>
              </div>
            </div>
          </section>
          <section className="grid grid-cols-3 gap-gutter-lg">
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
              <h2 className="font-title text-title-md text-navy">
                اطلاعیه‌های آموزشی
              </h2>
              <p className="font-body text-body-md text-text-primary bg-warm-white p-3 rounded">
                فایل تمرین جلسه ۱۰ دوره طراحی سیستم بارگذاری شد.
              </p>
              <p className="font-body text-body-md text-text-primary bg-warm-white p-3 rounded">
                برنامه امتحانات پایان ترم آذرماه منتشر گردید.
              </p>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
              <h2 className="font-title text-title-md text-navy">
                پیام‌های جدید
              </h2>
              <div className="p-3 rounded bg-warm-white">
                <p className="font-label text-label-lg text-navy">
                  دکتر سارا محمدی
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  نمره تمرین دوم شما ثبت شد.
                </p>
              </div>
              <div className="p-3 rounded bg-warm-white">
                <p className="font-label text-label-lg text-navy">
                  کیانوش راد
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  کلاس امشب رأس ساعت ۱۸:۳۰ برگزار می‌شود.
                </p>
              </div>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
              <h2 className="font-title text-title-md text-navy">
                فعالیت‌های اخیر
              </h2>
              <p className="font-body text-body-md text-text-primary">
                • مشاهده ویدیو جلسه ۹ طراحی UI/UX
              </p>
              <p className="font-body text-body-md text-text-primary">
                • ارسال تمرین دوم مبانی پایتون
              </p>
              <p className="font-body text-body-md text-text-primary">
                • دریافت نمره ۱۹ در آزمونک ۴
              </p>
            </div>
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
