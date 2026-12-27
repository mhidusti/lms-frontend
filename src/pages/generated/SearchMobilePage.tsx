import { Link } from 'react-router-dom'

export default function SearchMobilePage() {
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
        <section className="bg-navy text-light-on-primary py-gutter-xl px-gutter-md flex flex-col gap-gutter-sm">
          <h1 className="font-headline text-headline-sm text-light-on-primary">
            جست‌وجو در آکادمی نوین
          </h1>
          <div className="bg-card-white rounded-md p-1.5 flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px] text-light-on-surface-variant mr-2">
              search
            </span>
            {" "}
            <input type="search" defaultValue="طراحی محصول" className="w-full border-0 focus:ring-0 font-body text-body-md text-navy bg-transparent py-1.5" />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pt-1">
            <span className="px-2.5 py-1 rounded-full bg-light-on-primary/15 text-pale-green font-label text-label-md shrink-0">
              دیزاین سیستم
            </span>
            {" "}
            <span className="px-2.5 py-1 rounded-full bg-light-on-primary/15 text-pale-green font-label text-label-md shrink-0">
              دکتر سارا محمدی
            </span>
          </div>
        </section>
        <section className="bg-warm-white py-section-sm px-gutter-md flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-sm overflow-x-auto">
            <button type="button" className="px-3.5 py-2 rounded-full bg-navy text-light-on-primary font-label text-label-md shrink-0 tabular-nums">
              دوره‌ها (۳)
            </button>
            {" "}
            <button type="button" className="px-3.5 py-2 rounded-full bg-card-white border border-border-subtle text-navy font-label text-label-md shrink-0 tabular-nums">
              اساتید (۲)
            </button>
            {" "}
            <button type="button" className="px-3.5 py-2 rounded-full bg-card-white border border-border-subtle text-navy font-label text-label-md shrink-0 tabular-nums">
              مقالات (۲)
            </button>
          </div>
          <div className="flex flex-col gap-gutter-sm">
            <article className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex gap-gutter-sm items-center">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrDz7m5M-Jv7FdNhgNJOj_1x3x0wFTMu0Rbxi2CIEku53UlkceYl37tgRGe4GO5VferbsdxuI558YVoK3ZnP37ZW4mN1Tsqqz6uwdnBs8TVEbuNNDT69TDNoBLgG_Bg7pVQiVrI0_-nnwo-TNsPSAbcy71hKFZx5nVWxGKNFY-GYyGXpPrSiCr-LwNFY5UqeXlD77AgEznXMS2zriH9a50lflufl5pvypDLdQs96OH_ZviM4R00meA" alt="طراحی رابط کاربری" className="w-20 h-20 rounded object-cover shrink-0" />
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-title-md text-navy">
                  طراحی رابط و تجربه کاربری (UI/UX)
                </h3>
                <span className="font-label text-label-md text-light-on-surface-variant">
                  دکتر سارا محمدی
                </span>
                {" "}
                <span className="font-label text-label-md text-jade-deep tabular-nums">
                  ۲,۴۵۰,۰۰۰ تومان
                </span>
              </div>
            </article>
            <article className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex gap-gutter-sm items-center">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrCQsHpXOYlKvBQbRvaLONYY-oyKHDdFtwElyhQsMHV0n4o1ZtriWX9xKFyJcMMWmvKIICJDkTPVkeD4HWTXFzyO7CslG5IOVOU2XFjaQ1CtsItbwN9JWeeC6nNUoMLDuXe-UAwZRfQRS89ur74on5oAHCgH5hHYLmTlze5_Y__9zN3AviY0N9aoG9d4Bkkr8jSIq_Ecja5v9JziuEdsSQ14ka4VsLikhO7wS-65vxIjj74B0BwAjtfaJ-KoD-x_" alt="مدیریت محصول" className="w-20 h-20 rounded object-cover shrink-0" />
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-title-md text-navy">
                  استراتژی مدیریت محصول
                </h3>
                <span className="font-label text-label-md text-light-on-surface-variant">
                  رضا مرادی
                </span>
                {" "}
                <span className="font-label text-label-md text-jade-deep tabular-nums">
                  ۱,۹۸۰,۰۰۰ تومان
                </span>
              </div>
            </article>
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
