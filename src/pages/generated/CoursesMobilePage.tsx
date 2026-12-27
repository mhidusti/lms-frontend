import { Link, useNavigate } from 'react-router-dom'
import { runInline, useLegacyScript } from '../../lib/legacy'

const SCRIPT = "function toggleMobileFilters(show) {\n      document.getElementById('mobile-filters-sheet').hidden = !show;\n    }"

export default function CoursesMobilePage() {
  const navigate = useNavigate()
  useLegacyScript(SCRIPT)
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-[884px] flex flex-col">
      <div className="bg-jade-deep text-light-on-secondary py-2 px-gutter-md text-center">
        <p data-design-text-token="label-md" className="font-label text-label-md">
          ۲۰٪ تخفیف ثبت‌نام ترم زمستان ۱۴۰۵ تا ۲۵ آذر
        </p>
      </div>
      <header className="sticky top-0 z-40 bg-card-white border-b border-border-subtle">
        <div className="px-gutter-md h-16 flex items-center justify-between gap-gutter-sm">
          <Link to="/" className="flex items-center gap-gutter-sm">
            <span className="w-9 h-9 rounded bg-navy text-light-on-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">
                school
              </span>
            </span>
            {" "}
            <span data-design-text-token="title-md" className="font-title text-title-md text-navy">
              آکادمی نوین
            </span>
          </Link>
          <div className="flex items-center gap-gutter-sm">
            <button type="button" aria-label="ورود" className="px-3 py-1.5 rounded bg-navy text-light-on-primary font-label text-label-md">
              ورود
            </button>
            {" "}
            <button type="button" aria-label="منوی اصلی" className="w-9 h-9 rounded border border-border-subtle text-navy flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">
                menu
              </span>
            </button>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="bg-navy text-light-on-primary py-gutter-xl px-gutter-md flex flex-col gap-gutter-md">
          <nav aria-label="مسیر صفحه" className="flex items-center gap-1.5 text-pale-green">
            <Link to="/" data-design-text-token="label-md" className="font-label text-label-md">
              خانه
            </Link>
            {" "}
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              chevron_left
            </span>
            {" "}
            <span data-design-text-token="label-md" className="font-label text-label-md text-matte-gold">
              دوره‌ها
            </span>
          </nav>
          <div className="flex flex-col gap-gutter-xs">
            <h1 data-design-text-token="display-lg-mobile" className="font-display text-display-lg-mobile text-light-on-primary">
              همه دوره‌های تخصصی
            </h1>
            <p data-design-text-token="body-md" className="font-body text-body-md text-pale-green">
              یادگیری مهارت‌های کاربردی با پروژه‌های واقعی و راهنمایی اساتید.
            </p>
          </div>
          <label className="relative flex items-center w-full">
            <span className="sr-only">
              جست‌وجوی دوره
            </span>
            {" "}
            <span aria-hidden="true" className="absolute right-3.5 text-light-on-surface-variant inline-flex items-center">
              <span className="material-symbols-outlined text-[20px]">
                search
              </span>
            </span>
            {" "}
            <input type="search" placeholder="جست‌وجو در ۱۲۴ دوره..." className="w-full rounded-md border border-border-subtle bg-card-white pr-10 pl-3 py-3 text-body-md text-text-primary placeholder:text-light-on-surface-variant focus:border-jade focus:ring-jade" />
          </label>
        </section>
        <section className="bg-warm-white border-b border-border-subtle py-gutter-md px-gutter-md">
          <div className="flex items-center gap-gutter-sm overflow-x-auto no-scrollbar">
            <button type="button" aria-pressed="true" className="px-gutter-md py-2 rounded-full bg-navy text-light-on-primary font-label text-label-md whitespace-nowrap shrink-0">
              همه دوره‌ها
            </button>
            {" "}
            <button type="button" className="px-gutter-md py-2 rounded-full bg-card-white text-navy border border-border-subtle font-label text-label-md whitespace-nowrap shrink-0">
              طراحی محصول
            </button>
            {" "}
            <button type="button" className="px-gutter-md py-2 rounded-full bg-card-white text-navy border border-border-subtle font-label text-label-md whitespace-nowrap shrink-0">
              برنامه‌نویسی وب
            </button>
            {" "}
            <button type="button" className="px-gutter-md py-2 rounded-full bg-card-white text-navy border border-border-subtle font-label text-label-md whitespace-nowrap shrink-0">
              هوش مصنوعی
            </button>
            {" "}
            <button type="button" className="px-gutter-md py-2 rounded-full bg-card-white text-navy border border-border-subtle font-label text-label-md whitespace-nowrap shrink-0">
              علم داده
            </button>
          </div>
        </section>
        <section className="bg-warm-white py-gutter-xl px-gutter-md flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between gap-gutter-sm">
            <p data-design-text-token="label-lg" className="font-label text-label-lg text-navy tabular-nums">
              ۱۲۴ دوره فعال
            </p>
            <button type="button" onClick={(e) => runInline("toggleMobileFilters(true)", e)} className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-navy text-light-on-primary font-label text-label-md">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                tune
              </span>
              {" "}
              <span>
                فیلتر و مرتب‌سازی
              </span>
            </button>
          </div>
          <div className="flex flex-col gap-gutter-md">
            <article className="flex flex-col bg-card-white rounded-md border border-border-subtle overflow-hidden">
              <div className="relative h-44 bg-pale-green">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrDz7m5M-Jv7FdNhgNJOj_1x3x0wFTMu0Rbxi2CIEku53UlkceYl37tgRGe4GO5VferbsdxuI558YVoK3ZnP37ZW4mN1Tsqqz6uwdnBs8TVEbuNNDT69TDNoBLgG_Bg7pVQiVrI0_-nnwo-TNsPSAbcy71hKFZx5nVWxGKNFY-GYyGXpPrSiCr-LwNFY5UqeXlD77AgEznXMS2zriH9a50lflufl5pvypDLdQs96OH_ZviM4R00meA" alt="اصول طراحی رابط کاربری مدرن" className="w-full h-full object-cover" />
                {" "}
                <button type="button" aria-label="نشانک‌گذاری" className="absolute top-3 left-3 w-9 h-9 rounded-full bg-card-white text-navy flex items-center justify-center border border-border-subtle">
                  <span className="material-symbols-outlined text-[18px]">
                    bookmark_border
                  </span>
                </button>
              </div>
              <div className="p-gutter-md flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-md text-jade-deep bg-jade-tint px-2.5 py-0.5 rounded-full">
                    طراحی محصول
                  </span>
                  {" "}
                  <span className="inline-flex items-center gap-1 font-label text-label-md text-navy tabular-nums">
                    <span className="material-symbols-outlined text-[16px] text-matte-gold" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                    {" "}
                    ۴.۹
                  </span>
                </div>
                <h3 data-design-text-token="title-md" className="font-title text-title-md text-navy">
                  اصول طراحی رابط کاربری و دیزاین‌سیستم
                </h3>
                <div className="flex items-center justify-between text-light-on-surface-variant">
                  <span className="font-body text-body-md">
                    دکتر سارا محمدی
                  </span>
                  {" "}
                  <span className="font-label text-label-md tabular-nums">
                    ۲۴ جلسه
                  </span>
                </div>
                <div className="flex items-center justify-between pt-gutter-sm border-t border-border-subtle">
                  <span className="font-title text-title-md text-navy tabular-nums">
                    ۲,۴۵۰,۰۰۰ تومان
                  </span>
                  {" "}
                  <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                    شروع: ۱۸ آذر
                  </span>
                </div>
              </div>
            </article>
            <article className="flex flex-col bg-card-white rounded-md border border-border-subtle overflow-hidden">
              <div className="relative h-44 bg-pale-green">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrDOSd0CR1KpiE53qdpNUyps27wGejzz-rmfSyOZQ8Lj6gHfdG3M50cHylAF7_io-50k_GonSX5195GPcc4bp2xusEwCYzL7hkN-Lo7NFAR3-GMyd9t1zfsP8U0joIT4I0JsxrKugExhTYq-ug8d6YVfpBxwlSEH8a6b4S2IKDw2uOsNTd1skzRaPSvXkOMdIoJtSdQPI3_YlUMpR3e9oQxSUPHPr4e2rwS0yR-mLXfMNW4mIqfTgw" alt="معماری فرانت‌اند با ریکت" className="w-full h-full object-cover" />
                {" "}
                <button type="button" aria-label="نشانک‌گذاری شده" className="absolute top-3 left-3 w-9 h-9 rounded-full bg-card-white text-jade-deep flex items-center justify-center border border-border-subtle">
                  <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    bookmark
                  </span>
                </button>
              </div>
              <div className="p-gutter-md flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-md text-jade-deep bg-jade-tint px-2.5 py-0.5 rounded-full">
                    برنامه‌نویسی وب
                  </span>
                  {" "}
                  <span className="inline-flex items-center gap-1 font-label text-label-md text-navy tabular-nums">
                    <span className="material-symbols-outlined text-[16px] text-matte-gold" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                    {" "}
                    ۴.۸
                  </span>
                </div>
                <h3 data-design-text-token="title-md" className="font-title text-title-md text-navy">
                  معماری فرانت‌اند با ریکت و تایپ‌اسکریپت
                </h3>
                <div className="flex items-center justify-between text-light-on-surface-variant">
                  <span className="font-body text-body-md">
                    امیرحسین کریمی
                  </span>
                  {" "}
                  <span className="font-label text-label-md tabular-nums">
                    ۳۲ جلسه
                  </span>
                </div>
                <div className="flex items-center justify-between pt-gutter-sm border-t border-border-subtle">
                  <span className="font-title text-title-md text-navy tabular-nums">
                    ۲,۹۰۰,۰۰۰ تومان
                  </span>
                  {" "}
                  <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                    شروع: ۲۵ آذر
                  </span>
                </div>
              </div>
            </article>
          </div>
          <nav aria-label="صفحه‌بندی" className="flex items-center justify-center gap-gutter-xs pt-gutter-sm">
            <button type="button" className="w-9 h-9 rounded bg-card-white border border-border-subtle text-navy flex items-center justify-center" aria-label="صفحه قبلی">
              <span className="material-symbols-outlined text-[18px]">
                chevron_right
              </span>
            </button>
            {" "}
            <button type="button" aria-current="page" className="w-9 h-9 rounded bg-navy text-light-on-primary font-label text-label-md tabular-nums">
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
            {" "}
            <button type="button" className="w-9 h-9 rounded bg-card-white border border-border-subtle text-navy flex items-center justify-center" aria-label="صفحه بعدی">
              <span className="material-symbols-outlined text-[18px]">
                chevron_left
              </span>
            </button>
          </nav>
        </section>
        <section className="bg-pale-green py-section-sm px-gutter-md flex flex-col gap-gutter-md">
          <span className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-gold-tint text-navy font-label text-label-md">
            <span className="w-2 h-2 rounded-full bg-matte-gold"></span>
            {" "}
            مسیر پیشنهادی
          </span>
          <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-navy">
            مسیر جامع طراحی محصول از صفر تا استخدام
          </h2>
          <p data-design-text-token="body-md" className="font-body text-body-md text-text-primary">
            ۴ دوره پیوسته و ۹۶ ساعت آموزش پروژه‌محور با پشتیبانی منتور.
          </p>
          <Link to="/courses" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg">
            مشاهده مسیر یادگیری
          </Link>
        </section>
        <section className="bg-warm-white py-section-sm px-gutter-md">
          <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-md">
            <h2 data-design-text-token="headline-sm" className="font-headline text-headline-sm text-navy">
              در انتخاب دوره مناسب مطمئن نیستید؟
            </h2>
            <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant">
              با کارشناسان آموزشی ما مشورت کنید تا بهترین مسیر را انتخاب کنید.
            </p>
            <button type="button" className="w-full py-3 rounded bg-navy text-light-on-primary font-label text-label-lg" onClick={() => navigate("/contact")}>
              درخواست مشاوره رایگان
            </button>
          </div>
        </section>
      </main>
      <footer className="bg-navy text-light-on-primary py-gutter-xl px-gutter-md flex flex-col gap-gutter-lg">
        <div className="flex items-center gap-gutter-sm">
          <span className="w-8 h-8 rounded bg-jade-deep text-light-on-secondary flex items-center justify-center">
            <span className="material-symbols-outlined text-[18px]">
              school
            </span>
          </span>
          {" "}
          <span data-design-text-token="title-md" className="font-title text-title-md text-light-on-primary">
            آکادمی نوین
          </span>
        </div>
        <div className="grid grid-cols-2 gap-gutter-md text-pale-green font-body text-body-md">
          <Link to="/courses">
            دوره‌های تخصصی
          </Link>
          {" "}
          <Link to="/courses">
            دسته‌بندی‌ها
          </Link>
          {" "}
          <Link to="/teachers">
            اساتید آکادمی
          </Link>
          {" "}
          <Link to="/contact">
            پشتیبانی و تماس
          </Link>
        </div>
        <p className="font-label text-label-md text-pale-green pt-gutter-md border-t border-light-on-primary/15">
          © ۱۴۰۵ آکادمی نوین
        </p>
      </footer>
      <div id="mobile-filters-sheet" hidden className="fixed inset-0 z-50 bg-navy/50 flex items-end">
        <div className="w-full bg-card-white rounded-t-xl p-gutter-lg flex flex-col gap-gutter-md max-h-[751px] overflow-y-auto">
          <div className="flex items-center justify-between pb-gutter-sm border-b border-border-subtle">
            <h2 className="font-title text-title-lg text-navy">
              فیلتر و مرتب‌سازی
            </h2>
            <button type="button" onClick={(e) => runInline("toggleMobileFilters(false)", e)} aria-label="بستن فیلترها" className="w-9 h-9 rounded-full bg-warm-white text-navy flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">
                close
              </span>
            </button>
          </div>
          <div className="flex flex-col gap-gutter-sm">
            <label className="font-label text-label-lg text-navy">
              مرتب‌سازی بر اساس
            </label>
            {" "}
            <select className="w-full rounded border border-border-subtle bg-warm-white px-3 py-2.5 text-body-md text-navy">
              <option>
                محبوب‌ترین
              </option>
              <option>
                جدیدترین
              </option>
              <option>
                کمترین قیمت
              </option>
            </select>
          </div>
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-lg text-navy">
              سطح دوره
            </span>
            <div className="flex flex-wrap gap-2">
              <button type="button" className="px-3 py-1.5 rounded-full bg-navy text-light-on-primary font-label text-label-md">
                مقدماتی
              </button>
              {" "}
              <button type="button" className="px-3 py-1.5 rounded-full bg-warm-white border border-border-subtle text-navy font-label text-label-md">
                متوسط
              </button>
              {" "}
              <button type="button" className="px-3 py-1.5 rounded-full bg-warm-white border border-border-subtle text-navy font-label text-label-md">
                پیشرفته
              </button>
            </div>
          </div>
          <div className="flex gap-gutter-sm pt-gutter-md border-t border-border-subtle">
            <button type="button" onClick={(e) => runInline("toggleMobileFilters(false)", e)} className="flex-1 py-3 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg">
              اعمال فیلترها
            </button>
            {" "}
            <button type="button" onClick={(e) => runInline("toggleMobileFilters(false)", e)} className="px-gutter-lg py-3 rounded bg-warm-white border border-border-subtle text-navy font-label text-label-lg">
              پاک کردن
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
