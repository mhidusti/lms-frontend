import { Link } from 'react-router-dom'
import DashboardSidebar from '../../components/DashboardSidebar'

export default function ClassRecordingsDesktopPage() {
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
              کلاس‌ها
            </span>
            {" "}
            <span className="material-symbols-outlined text-[16px]">
              chevron_left
            </span>
            {" "}
            <span className="text-navy font-label text-label-lg">
              آرشیو ویدیوهای ضبط‌شده
            </span>
          </nav>
          <div className="flex items-center gap-2">
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrC4fq6q-z93-MI3iioJ4jaEv2KUSZl0Kb2LWlR-1DD4xTds5-tg1mg6WCCJkWx8DQDfnqIhes3IErar_wn_IlQuGUbILOyRdF9dUcdWfWv5x5RpY1X1hdabt9TMxp73hjPc1XB7CD2pc62_Hq_oeNa9UXR63N8wwfnDXkaPfRCTH5fQSVx29nEqJLmQ_WhRmuH9x2WcysRW3FIUUtn3AMO_PRCeQO7OMZzz9izkPi58U4jDTXSP" alt="پارسا کریمی" className="w-9 h-9 rounded-full object-cover" />
            {" "}
            <span className="font-label text-label-lg text-navy">
              پارسا کریمی
            </span>
          </div>
        </header>
        <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between gap-gutter-lg">
            <h1 className="font-headline text-headline-lg text-navy">
              ویدیوهای ضبط‌شده کلاس‌ها
            </h1>
            <div className="flex items-center gap-gutter-sm">
              <input type="search" placeholder="جست‌وجو در جلسات..." className="w-64 rounded bg-card-white border border-border-subtle px-3 py-2 font-body text-body-md" />
              {" "}
              <select className="rounded bg-card-white border border-border-subtle px-3 py-2 font-label text-label-md">
                <option>
                  همه دوره‌ها
                </option>
                <option>
                  طراحی رابط و تجربه کاربری
                </option>
                <option>
                  توسعه فرانت‌اند با React
                </option>
              </select>
            </div>
          </div>
          <section className="bg-navy text-light-on-primary rounded-lg p-gutter-lg grid grid-cols-12 gap-gutter-lg items-stretch">
            <div className="col-span-8 flex flex-col gap-gutter-sm">
              <div className="relative rounded-md overflow-hidden h-72 bg-navy/90 border border-light-on-primary/20">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrB5MsqHoysgaVh4QxBE2Hu2nuLFy98VMb_W7v6uUxjIw95cz97LHyGejaMy70ZdpMIl_RmEWIqJw2JXrqOaYgpW65T645ovmxKln1_rE4VvoAR6uaiu33HKBTAyTv92TlC_SKFZjfFlo7DrU3zd20lpW9_w_mwZU6hQgSr1hVRsqF0mM-xW7IACdNeNjYc5a-oX8-I8dl63XJ7W3uLNfF-rhFiwEz1KTkUYWeoyxsxoWLFMIzEVzf0Beu-JiA" alt="پخش جلسه ۹" className="w-full h-full object-cover opacity-80" />
                {" "}
                <button type="button" aria-label="پخش" className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-jade-deep text-light-on-secondary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[32px]">
                    play_arrow
                  </span>
                </button>
                <div className="absolute bottom-3 inset-x-4 flex items-center justify-between text-pale-green font-label text-label-md tabular-nums">
                  <span>
                    ۲۴:۱۰ / ۵۸:۳۰
                  </span>
                  {" "}
                  <span>
                    کیفیت ۷۲۰p
                  </span>
                </div>
              </div>
              <h2 className="font-title text-title-lg text-light-on-primary">
                جلسه ۹: طراحی سیستم و توکن‌های رنگ — دکتر سارا محمدی
              </h2>
            </div>
            <div className="col-span-4 bg-light-on-primary/10 rounded-md p-gutter-md flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-matte-gold">
                سرفصل‌های ویدیو (Chapters)
              </h3>
              <button type="button" className="text-right p-2.5 rounded bg-jade-deep text-light-on-secondary font-label text-label-md flex justify-between">
                <span>
                  ۱. مقدمه و مرور تمرین
                </span>
                <span className="tabular-nums">
                  ۰۰:۰۰
                </span>
              </button>
              {" "}
              <button type="button" className="text-right p-2.5 rounded bg-light-on-primary/10 text-pale-green font-label text-label-md flex justify-between">
                <span>
                  ۲. ساختار توکن‌های رنگ
                </span>
                <span className="tabular-nums">
                  ۱۲:۳۰
                </span>
              </button>
              {" "}
              <button type="button" className="text-right p-2.5 rounded bg-light-on-primary/10 text-pale-green font-label text-label-md flex justify-between">
                <span>
                  ۳. پیاده‌سازی در فیگما
                </span>
                <span className="tabular-nums">
                  ۲۴:۱۰
                </span>
              </button>
              {" "}
              <button type="button" className="text-right p-2.5 rounded bg-light-on-primary/10 text-pale-green font-label text-label-md flex justify-between">
                <span>
                  ۴. پرسش و پاسخ
                </span>
                <span className="tabular-nums">
                  ۴۶:۰۰
                </span>
              </button>
            </div>
          </section>
          <section className="grid grid-cols-3 gap-gutter-lg">
            <article className="bg-card-white border border-border-subtle rounded-lg overflow-hidden">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrDz7m5M-Jv7FdNhgNJOj_1x3x0wFTMu0Rbxi2CIEku53UlkceYl37tgRGe4GO5VferbsdxuI558YVoK3ZnP37ZW4mN1Tsqqz6uwdnBs8TVEbuNNDT69TDNoBLgG_Bg7pVQiVrI0_-nnwo-TNsPSAbcy71hKFZx5nVWxGKNFY-GYyGXpPrSiCr-LwNFY5UqeXlD77AgEznXMS2zriH9a50lflufl5pvypDLdQs96OH_ZviM4R00meA" alt="جلسه ۸" className="w-full h-36 object-cover" />
              <div className="p-gutter-md flex flex-col gap-1">
                <span className="font-label text-label-md text-jade-deep tabular-nums">
                  ۲۰ آذر ۱۴۰۵ • ۵۲ دقیقه
                </span>
                <h3 className="font-title text-title-md text-navy">
                  جلسه ۸: گرید ۱۲ ستونه و ریسپانسیو
                </h3>
                <Link to="/dashboard/recordings" className="mt-2 font-label text-label-lg text-jade-deep hover:underline">
                  پخش ویدیو
                </Link>
              </div>
            </article>
            <article className="bg-card-white border border-border-subtle rounded-lg overflow-hidden">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrDOSd0CR1KpiE53qdpNUyps27wGejzz-rmfSyOZQ8Lj6gHfdG3M50cHylAF7_io-50k_GonSX5195GPcc4bp2xusEwCYzL7hkN-Lo7NFAR3-GMyd9t1zfsP8U0joIT4I0JsxrKugExhTYq-ug8d6YVfpBxwlSEH8a6b4S2IKDw2uOsNTd1skzRaPSvXkOMdIoJtSdQPI3_YlUMpR3e9oQxSUPHPr4e2rwS0yR-mLXfMNW4mIqfTgw" alt="جلسه ۷" className="w-full h-36 object-cover" />
              <div className="p-gutter-md flex flex-col gap-1">
                <span className="font-label text-label-md text-jade-deep tabular-nums">
                  ۱۸ آذر ۱۴۰۵ • ۶۴ دقیقه
                </span>
                <h3 className="font-title text-title-md text-navy">
                  جلسه ۷: مدیریت State در React
                </h3>
                <Link to="/dashboard/recordings" className="mt-2 font-label text-label-lg text-jade-deep hover:underline">
                  پخش ویدیو
                </Link>
              </div>
            </article>
            <article className="bg-card-white border border-border-subtle rounded-lg overflow-hidden">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrA2WE8upME4u8y7z4GvoULzc0O5as4SRbPpl9BOrMkqKICepiU9gH4uq9i-gSjh9BmeA6PCnvYGgFiozf33Svqi_DK3kN_hw_BeeUjRVzV0lQP255BqJ84z6zxyXEpK6NNPTIIx6WTseMB-mlphdnrYM9q52DOJmrjvHCVg0ikw3x7qBOmqAjPnIjCiI4jENGkzrs3xdKHreFMb_BDH3SMv-TYfd3I8IuiNgDlCjl3MDEVPwDrBZXPxq3JszIo" alt="جلسه ۶" className="w-full h-36 object-cover" />
              <div className="p-gutter-md flex flex-col gap-1">
                <span className="font-label text-label-md text-jade-deep tabular-nums">
                  ۱۵ آذر ۱۴۰۵ • ۴۹ دقیقه
                </span>
                <h3 className="font-title text-title-md text-navy">
                  جلسه ۶: تحلیل داده با Pandas
                </h3>
                <Link to="/dashboard/recordings" className="mt-2 font-label text-label-lg text-jade-deep hover:underline">
                  پخش ویدیو
                </Link>
              </div>
            </article>
          </section>
          <nav className="flex items-center justify-center gap-2">
            <button type="button" className="w-9 h-9 rounded bg-navy text-light-on-primary font-label text-label-md tabular-nums">
              ۱
            </button>
            {" "}
            <button type="button" className="w-9 h-9 rounded bg-card-white border border-border-subtle text-navy font-label text-label-md tabular-nums">
              ۲
            </button>
            {" "}
            <button type="button" className="w-9 h-9 rounded bg-card-white border border-border-subtle text-navy font-label text-label-md tabular-nums">
              ۳
            </button>
          </nav>
        </main>
        <footer className="bg-card-white border-t border-border-subtle px-gutter-lg py-4 flex items-center justify-between text-light-on-surface-variant font-label text-label-md">
          <span>
            پشتیبانی • راهنما • قوانین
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
