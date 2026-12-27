import { Link } from 'react-router-dom'

export default function BlogMobilePage() {
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-[884px] flex flex-col">
      <div className="bg-jade-deep text-light-on-secondary py-2 px-gutter-md text-center">
        <p className="font-label text-label-md">
          ۲۰٪ تخفیف ثبت‌نام ترم زمستان ۱۴۰۵ تا ۲۵ آذر
        </p>
      </div>
      <header className="sticky top-0 z-40 bg-card-white border-b border-border-subtle">
        <div className="px-gutter-md h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-gutter-sm">
            <span className="w-9 h-9 rounded bg-navy text-light-on-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">
                school
              </span>
            </span>
            {" "}
            <span className="font-title text-title-md text-navy">
              آکادمی نوین
            </span>
          </Link>
          {" "}
          <button type="button" aria-label="منو" className="w-9 h-9 rounded border border-border-subtle text-navy flex items-center justify-center">
            <span className="material-symbols-outlined text-[20px]">
              menu
            </span>
          </button>
        </div>
      </header>
      <main className="flex-1">
        <section className="bg-navy text-light-on-primary py-gutter-xl px-gutter-md flex flex-col gap-gutter-md">
          <span className="self-start px-3 py-1 rounded-full bg-matte-gold text-navy font-label text-label-md">
            مقاله برگزیده
          </span>
          <h1 className="font-display text-display-lg-mobile text-light-on-primary">
            چگونه کلاس آنلاین تعاملی نرخ ماندگاری را دو برابر می‌کند؟
          </h1>
          <img src="https://lh3.googleusercontent.com/aida/ALJJyrB5MsqHoysgaVh4QxBE2Hu2nuLFy98VMb_W7v6uUxjIw95cz97LHyGejaMy70ZdpMIl_RmEWIqJw2JXrqOaYgpW65T645ovmxKln1_rE4VvoAR6uaiu33HKBTAyTv92TlC_SKFZjfFlo7DrU3zd20lpW9_w_mwZU6hQgSr1hVRsqF0mM-xW7IACdNeNjYc5a-oX8-I8dl63XJ7W3uLNfF-rhFiwEz1KTkUYWeoyxsxoWLFMIzEVzf0Beu-JiA" alt="کلاس آنلاین تعاملی" className="w-full h-44 object-cover rounded-md" />
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-pale-green tabular-nums">
              ۲۲ آذر ۱۴۰۵ • ۸ دقیقه
            </span>
            {" "}
            <Link to="/blog/article" className="px-gutter-md py-2 rounded bg-jade-deep text-light-on-secondary font-label text-label-lg">
              مطالعه مقاله
            </Link>
          </div>
        </section>
        <section className="bg-warm-white py-gutter-md px-gutter-md flex flex-col gap-gutter-sm border-b border-border-subtle">
          <div className="relative">
            <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute right-3 top-1/2 -translate-y-1/2">
              search
            </span>
            {" "}
            <input type="search" placeholder="جست‌وجو در مقالات..." className="w-full pr-9 pl-3 py-2.5 rounded bg-card-white border border-border-subtle font-body text-body-md" />
          </div>
          <div className="flex items-center gap-gutter-sm overflow-x-auto pb-1">
            <button type="button" className="px-3 py-1.5 rounded-full bg-navy text-light-on-primary font-label text-label-md shrink-0">
              همه
            </button>
            {" "}
            <button type="button" className="px-3 py-1.5 rounded-full bg-card-white border border-border-subtle text-text-primary font-label text-label-md shrink-0">
              طراحی محصول
            </button>
            {" "}
            <button type="button" className="px-3 py-1.5 rounded-full bg-card-white border border-border-subtle text-text-primary font-label text-label-md shrink-0">
              برنامه‌نویسی
            </button>
            {" "}
            <button type="button" className="px-3 py-1.5 rounded-full bg-card-white border border-border-subtle text-text-primary font-label text-label-md shrink-0">
              هوش مصنوعی
            </button>
          </div>
        </section>
        <section className="bg-pale-green py-section-sm px-gutter-md flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm text-navy">
            تازه‌ترین مقالات
          </h2>
          <article className="bg-card-white border border-border-subtle rounded-md overflow-hidden">
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrDz7m5M-Jv7FdNhgNJOj_1x3x0wFTMu0Rbxi2CIEku53UlkceYl37tgRGe4GO5VferbsdxuI558YVoK3ZnP37ZW4mN1Tsqqz6uwdnBs8TVEbuNNDT69TDNoBLgG_Bg7pVQiVrI0_-nnwo-TNsPSAbcy71hKFZx5nVWxGKNFY-GYyGXpPrSiCr-LwNFY5UqeXlD77AgEznXMS2zriH9a50lflufl5pvypDLdQs96OH_ZviM4R00meA" alt="دیزاین سیستم فارسی" className="w-full h-36 object-cover" />
            <div className="p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-jade-deep">
                طراحی محصول • ۱۸ آذر ۱۴۰۵
              </span>
              <h3 className="font-title text-title-md text-navy text-balance">
                ساخت دیزاین سیستم مقیاس‌پذیر برای محصولات فارسی
              </h3>
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                دکتر سارا محمدی • ۶ دقیقه
              </span>
            </div>
          </article>
          <article className="bg-card-white border border-border-subtle rounded-md overflow-hidden">
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrD0eolmMmzObm8Fb4jQAGCw1xBQE3ARaQv9lbYYdCHY5rQXVEgi6Nw1NdrCuegCHhh6dzqMI-3iQr-K3A7_wvvYEJxphbGVzKmfBgCLGQOyrLQPQkf3MEkR-djKPLRE3-ms_woexF9SWXpWXMhNAoZwhT_Q7Dz__URRSBeSlli0jMZbR9X1BtxKnH_ICpaw6xmgQyZxaipJk9qD8it4IE9MNoo2ng2cF6fiwy02vMUKVBWKSUOmWxTtTbGelvHV8w" alt="هوش مصنوعی در آموزش" className="w-full h-36 object-cover" />
            <div className="p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-jade-deep">
                هوش مصنوعی • ۱۵ آذر ۱۴۰۵
              </span>
              <h3 className="font-title text-title-md text-navy">
                کاربرد مدل‌های زبانی در ارزیابی تمرین‌های کدنویسی
              </h3>
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                امیرحسین کریمی • ۹ دقیقه
              </span>
            </div>
          </article>
          <div className="flex items-center justify-center gap-gutter-sm pt-gutter-xs">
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
          </div>
        </section>
        <section className="bg-warm-white py-section-sm px-gutter-md flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-sm text-navy">
            پربازدیدترین‌ها
          </h2>
          <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex flex-col gap-gutter-sm">
            <a href="#" className="flex items-center gap-gutter-sm pb-gutter-sm border-b border-border-subtle" onClick={(e) => e.preventDefault()}>
              <span className="w-6 h-6 rounded bg-pale-green text-navy font-label text-label-md flex items-center justify-center shrink-0 tabular-nums">
                ۱
              </span>
              {" "}
              <span className="font-body text-body-md text-navy">
                نقشه راه یادگیری پایتون و علم داده
              </span>
            </a>
            {" "}
            <a href="#" className="flex items-center gap-gutter-sm" onClick={(e) => e.preventDefault()}>
              <span className="w-6 h-6 rounded bg-pale-green text-navy font-label text-label-md flex items-center justify-center shrink-0 tabular-nums">
                ۲
              </span>
              {" "}
              <span className="font-body text-body-md text-navy">
                چک‌لیست راه‌اندازی مدرسه آنلاین
              </span>
            </a>
          </div>
        </section>
        <section className="bg-pale-green py-section-sm px-gutter-md">
          <div className="bg-navy text-light-on-primary rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
            <h2 className="font-title text-title-lg text-light-on-primary">
              عضویت در خبرنامه
            </h2>
            <p className="font-body text-body-md text-pale-green">
              دریافت خلاصه مقالات آموزشی در ایمیل شما.
            </p>
            <input type="email" placeholder="ایمیل شما..." className="w-full px-3 py-2.5 rounded bg-card-white text-text-primary font-body text-body-md" />
            {" "}
            <button type="button" className="w-full py-2.5 rounded bg-jade-deep text-light-on-secondary font-label text-label-lg">
              عضویت
            </button>
          </div>
        </section>
      </main>
      <footer className="bg-navy text-light-on-primary py-gutter-xl px-gutter-md flex flex-col gap-gutter-md">
        <span className="font-title text-title-md text-light-on-primary">
          آکادمی نوین
        </span>
        <p className="font-label text-label-md text-pale-green">
          © ۱۴۰۵ آکادمی نوین. تمامی حقوق محفوظ است.
        </p>
      </footer>
    </div>
  )
}
