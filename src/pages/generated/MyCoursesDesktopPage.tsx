import { Link } from 'react-router-dom'
import DashboardSidebar from '../../components/DashboardSidebar'

export default function MyCoursesDesktopPage() {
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
            <span className="text-navy font-label text-label-lg">
              دوره‌های من
            </span>
          </nav>
          <div className="flex items-center gap-gutter-md">
            <button type="button" aria-label="اعلان‌ها" className="w-10 h-10 rounded-full border border-border-subtle text-navy flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">
                notifications
              </span>
            </button>
            {" "}
            <button type="button" aria-label="پیام‌ها" className="w-10 h-10 rounded-full border border-border-subtle text-navy flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">
                mail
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
          <div className="flex items-center justify-between gap-gutter-lg">
            <div>
              <h1 className="font-headline text-headline-lg text-navy">
                دوره‌های من
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                ۶ دوره ثبت‌نام‌شده در حال یادگیری
              </p>
            </div>
            <div className="relative w-80">
              <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute right-3 top-1/2 -translate-y-1/2">
                search
              </span>
              {" "}
              <input type="search" placeholder="جست‌وجو در دوره‌های من..." className="w-full pr-9 pl-3 py-2.5 rounded bg-card-white border border-border-subtle font-body text-body-md" />
            </div>
          </div>
          <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-md flex items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <button type="button" className="px-4 py-2 rounded-full bg-navy text-light-on-primary font-label text-label-lg tabular-nums">
                در حال یادگیری (۴)
              </button>
              {" "}
              <button type="button" className="px-4 py-2 rounded-full bg-warm-white text-navy hover:bg-pale-green font-label text-label-lg tabular-nums">
                تکمیل‌شده (۲)
              </button>
              {" "}
              <button type="button" className="px-4 py-2 rounded-full bg-warm-white text-navy hover:bg-pale-green font-label text-label-lg tabular-nums">
                پیش‌رو (۱)
              </button>
              {" "}
              <button type="button" className="px-4 py-2 rounded-full bg-warm-white text-navy hover:bg-pale-green font-label text-label-lg tabular-nums">
                علاقه‌مندی‌ها (۳)
              </button>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <select className="rounded bg-warm-white border border-border-subtle font-label text-label-md py-2 px-3">
                <option>
                  همه دسته‌ها
                </option>
                <option>
                  طراحی محصول
                </option>
                <option>
                  برنامه‌نویسی
                </option>
              </select>
              {" "}
              <select className="rounded bg-warm-white border border-border-subtle font-label text-label-md py-2 px-3">
                <option>
                  آخرین مشاهده
                </option>
                <option>
                  بیشترین پیشرفت
                </option>
              </select>
            </div>
          </div>
          <section className="grid grid-cols-3 gap-gutter-lg">
            <article className="bg-card-white border border-border-subtle rounded-lg overflow-hidden flex flex-col">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrDz7m5M-Jv7FdNhgNJOj_1x3x0wFTMu0Rbxi2CIEku53UlkceYl37tgRGe4GO5VferbsdxuI558YVoK3ZnP37ZW4mN1Tsqqz6uwdnBs8TVEbuNNDT69TDNoBLgG_Bg7pVQiVrI0_-nnwo-TNsPSAbcy71hKFZx5nVWxGKNFY-GYyGXpPrSiCr-LwNFY5UqeXlD77AgEznXMS2zriH9a50lflufl5pvypDLdQs96OH_ZviM4R00meA" alt="طراحی UI/UX" className="w-full h-40 object-cover" />
              <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1 justify-between">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-jade-deep">
                    طراحی محصول
                  </span>
                  <h2 className="font-title text-title-lg text-navy">
                    طراحی رابط و تجربه کاربری جامع
                  </h2>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    دکتر سارا محمدی
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex justify-between font-label text-label-md">
                    <span className="text-light-on-surface-variant">
                      پیشرفت
                    </span>
                    <span className="text-navy tabular-nums">
                      ۸۰٪
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-pale-green">
                    <div className="h-full bg-jade-deep w-4/5 rounded-full"></div>
                  </div>
                  <Link to="/dashboard/courses/overview" className="w-full py-2.5 rounded bg-jade-deep text-light-on-secondary text-center font-label text-label-lg hover:bg-navy">
                    ادامه یادگیری
                  </Link>
                </div>
              </div>
            </article>
            <article className="bg-card-white border border-border-subtle rounded-lg overflow-hidden flex flex-col">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrDOSd0CR1KpiE53qdpNUyps27wGejzz-rmfSyOZQ8Lj6gHfdG3M50cHylAF7_io-50k_GonSX5195GPcc4bp2xusEwCYzL7hkN-Lo7NFAR3-GMyd9t1zfsP8U0joIT4I0JsxrKugExhTYq-ug8d6YVfpBxwlSEH8a6b4S2IKDw2uOsNTd1skzRaPSvXkOMdIoJtSdQPI3_YlUMpR3e9oQxSUPHPr4e2rwS0yR-mLXfMNW4mIqfTgw" alt="ری‌اکت" className="w-full h-40 object-cover" />
              <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1 justify-between">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-jade-deep">
                    برنامه‌نویسی
                  </span>
                  <h2 className="font-title text-title-lg text-navy">
                    توسعه حرفه‌ای فرانت‌اند با React
                  </h2>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    کیانوش راد
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex justify-between font-label text-label-md">
                    <span className="text-light-on-surface-variant">
                      پیشرفت
                    </span>
                    <span className="text-navy tabular-nums">
                      ۶۵٪
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-pale-green">
                    <div className="h-full bg-jade-deep w-3/5 rounded-full"></div>
                  </div>
                  <Link to="/dashboard/courses/overview" className="w-full py-2.5 rounded bg-jade-deep text-light-on-secondary text-center font-label text-label-lg hover:bg-navy">
                    ادامه یادگیری
                  </Link>
                </div>
              </div>
            </article>
            <article className="bg-card-white border border-border-subtle rounded-lg overflow-hidden flex flex-col">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrA2WE8upME4u8y7z4GvoULzc0O5as4SRbPpl9BOrMkqKICepiU9gH4uq9i-gSjh9BmeA6PCnvYGgFiozf33Svqi_DK3kN_hw_BeeUjRVzV0lQP255BqJ84z6zxyXEpK6NNPTIIx6WTseMB-mlphdnrYM9q52DOJmrjvHCVg0ikw3x7qBOmqAjPnIjCiI4jENGkzrs3xdKHreFMb_BDH3SMv-TYfd3I8IuiNgDlCjl3MDEVPwDrBZXPxq3JszIo" alt="پایتون" className="w-full h-40 object-cover" />
              <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1 justify-between">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-jade-deep">
                    علم داده
                  </span>
                  <h2 className="font-title text-title-lg text-navy">
                    پایتون و تحلیل داده کاربردی
                  </h2>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    امیرحسین کریمی
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex justify-between font-label text-label-md">
                    <span className="text-light-on-surface-variant">
                      پیشرفت
                    </span>
                    <span className="text-navy tabular-nums">
                      ۵۰٪
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-pale-green">
                    <div className="h-full bg-jade-deep w-1/2 rounded-full"></div>
                  </div>
                  <Link to="/dashboard/courses/overview" className="w-full py-2.5 rounded bg-jade-deep text-light-on-secondary text-center font-label text-label-lg hover:bg-navy">
                    ادامه یادگیری
                  </Link>
                </div>
              </div>
            </article>
          </section>
          <section className="bg-pale-green rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-title text-title-lg text-navy">
              دوره‌های پیشنهادی برای شما
            </h2>
            <div className="grid grid-cols-2 gap-gutter-lg">
              <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-md flex items-center gap-gutter-md">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrD0eolmMmzObm8Fb4jQAGCw1xBQE3ARaQv9lbYYdCHY5rQXVEgi6Nw1NdrCuegCHhh6dzqMI-3iQr-K3A7_wvvYEJxphbGVzKmfBgCLGQOyrLQPQkf3MEkR-djKPLRE3-ms_woexF9SWXpWXMhNAoZwhT_Q7Dz__URRSBeSlli0jMZbR9X1BtxKnH_ICpaw6xmgQyZxaipJk9qD8it4IE9MNoo2ng2cF6fiwy02vMUKVBWKSUOmWxTtTbGelvHV8w" alt="هوش مصنوعی" className="w-24 h-24 rounded object-cover shrink-0" />
                <div className="flex-1 flex flex-col gap-1">
                  <h3 className="font-title text-title-md text-navy">
                    مهندسی پرامپت و هوش مصنوعی
                  </h3>
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    امیرحسین کریمی • ۲۴ ساعت
                  </span>
                  {" "}
                  <Link to="/courses/product-design" className="self-start mt-1 font-label text-label-lg text-jade-deep hover:underline">
                    مشاهده دوره
                  </Link>
                </div>
              </div>
              <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-md flex items-center gap-gutter-md">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrCQsHpXOYlKvBQbRvaLONYY-oyKHDdFtwElyhQsMHV0n4o1ZtriWX9xKFyJcMMWmvKIICJDkTPVkeD4HWTXFzyO7CslG5IOVOU2XFjaQ1CtsItbwN9JWeeC6nNUoMLDuXe-UAwZRfQRS89ur74on5oAHCgH5hHYLmTlze5_Y__9zN3AviY0N9aoG9d4Bkkr8jSIq_Ecja5v9JziuEdsSQ14ka4VsLikhO7wS-65vxIjj74B0BwAjtfaJ-KoD-x_" alt="مدیریت محصول" className="w-24 h-24 rounded object-cover shrink-0" />
                <div className="flex-1 flex flex-col gap-1">
                  <h3 className="font-title text-title-md text-navy">
                    استراتژی و نقشه راه مدیریت محصول
                  </h3>
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    رضا مرادی • ۲۰ ساعت
                  </span>
                  {" "}
                  <Link to="/courses/product-design" className="self-start mt-1 font-label text-label-lg text-jade-deep hover:underline">
                    مشاهده دوره
                  </Link>
                </div>
              </div>
            </div>
          </section>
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
