import { Link, useNavigate } from 'react-router-dom'
import { AnnouncementBar, SiteFooter, SiteHeader } from '../../components/PublicChrome'

export default function ProductDesignCategoryDesktopPage() {
  const navigate = useNavigate()
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-screen flex flex-col">
      <AnnouncementBar />
      <SiteHeader />
      <main className="flex-1">
        <section className="bg-navy text-light-on-primary py-section-sm">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-md">
            <nav aria-label="مسیر صفحه" className="flex items-center gap-gutter-sm text-pale-green">
              <Link to="/" data-design-text-token="label-md" className="font-label text-label-md hover:underline">
                خانه
              </Link>
              {" "}
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                chevron_left
              </span>
              {" "}
              <Link to="/courses" data-design-text-token="label-md" className="font-label text-label-md hover:underline">
                دسته‌بندی‌ها
              </Link>
              {" "}
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                chevron_left
              </span>
              {" "}
              <span data-design-text-token="label-md" className="font-label text-label-md text-matte-gold">
                طراحی محصول و تجربه کاربری
              </span>
            </nav>
            <div className="flex items-end justify-between gap-gutter-xl">
              <div className="flex flex-col gap-gutter-sm max-w-2xl">
                <h1 data-design-text-token="display-lg" className="font-display text-display-lg text-light-on-primary">
                  طراحی محصول و تجربه کاربری
                </h1>
                <p data-design-text-token="body-lg" className="font-body text-body-lg text-pale-green">
                  از اصول تفکر طراحی و پژوهش کاربر تا ساخت دیزاین‌سیستم‌های مقیاس‌پذیر با فیگما و تحویل به تیم فنی.
                </p>
              </div>
              <div className="flex items-center gap-gutter-md shrink-0 bg-light-on-primary/10 border border-light-on-primary/20 rounded-md px-gutter-lg py-gutter-md">
                <div className="flex flex-col">
                  <span data-design-text-token="headline-md" className="font-headline text-headline-md text-light-on-primary tabular-nums">
                    ۲۸ دوره
                  </span>
                  {" "}
                  <span data-design-text-token="label-md" className="font-label text-label-md text-pale-green tabular-nums">
                    ۱۲ مدرس فعال • ۴ مسیر
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-warm-white py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex items-center justify-between">
              <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-navy">
                زیرشاخه‌های طراحی محصول
              </h2>
              <a href="#all-category-courses" data-design-text-token="label-lg" className="font-label text-label-lg text-jade-deep hover:underline">
                مشاهده همه دوره‌ها
              </a>
            </div>
            <div className="grid grid-cols-4 gap-gutter-lg">
              <a href="#all-category-courses" data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive" className="flex items-center gap-gutter-md bg-card-white rounded-md border border-border-subtle p-gutter-lg hover:border-jade transition-colors">
                <div className="w-12 h-12 rounded bg-pale-green text-jade-deep flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">
                    design_services
                  </span>
                </div>
                <div className="flex flex-col">
                  <h3 data-design-text-token="title-md" className="font-title text-title-md text-navy">
                    طراحی رابط کاربری
                  </h3>
                  <p data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                    ۱۰ دوره تخصصی
                  </p>
                </div>
              </a>
              {" "}
              <a href="#all-category-courses" data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive" className="flex items-center gap-gutter-md bg-card-white rounded-md border border-border-subtle p-gutter-lg hover:border-jade transition-colors">
                <div className="w-12 h-12 rounded bg-pale-green text-jade-deep flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">
                    person_search
                  </span>
                </div>
                <div className="flex flex-col">
                  <h3 data-design-text-token="title-md" className="font-title text-title-md text-navy">
                    پژوهش تجربه کاربری
                  </h3>
                  <p data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                    ۷ دوره تخصصی
                  </p>
                </div>
              </a>
              {" "}
              <a href="#all-category-courses" data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive" className="flex items-center gap-gutter-md bg-card-white rounded-md border border-border-subtle p-gutter-lg hover:border-jade transition-colors">
                <div className="w-12 h-12 rounded bg-pale-green text-jade-deep flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">
                    widgets
                  </span>
                </div>
                <div className="flex flex-col">
                  <h3 data-design-text-token="title-md" className="font-title text-title-md text-navy">
                    دیزاین‌سیستم
                  </h3>
                  <p data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                    ۵ دوره تخصصی
                  </p>
                </div>
              </a>
              {" "}
              <a href="#all-category-courses" data-component-id="card-interactive" data-component-type="card" data-component-variant="interactive" className="flex items-center gap-gutter-md bg-card-white rounded-md border border-border-subtle p-gutter-lg hover:border-jade transition-colors">
                <div className="w-12 h-12 rounded bg-pale-green text-jade-deep flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">
                    animation
                  </span>
                </div>
                <div className="flex flex-col">
                  <h3 data-design-text-token="title-md" className="font-title text-title-md text-navy">
                    نمونه‌سازی تعاملی
                  </h3>
                  <p data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                    ۶ دوره تخصصی
                  </p>
                </div>
              </a>
            </div>
          </div>
        </section>
        <section className="bg-pale-green py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-gutter-xs">
                <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-navy">
                  دوره‌های پرطرفدار طراحی محصول
                </h2>
                <p data-design-text-token="body-md" className="font-body text-body-md text-text-primary">
                  محبوب‌ترین دوره‌ها از نگاه دانشجویان این شاخه در ترم جاری
                </p>
              </div>
              <a href="#all-category-courses" className="inline-flex items-center gap-1 px-gutter-md py-2 rounded bg-card-white border border-border-subtle text-navy hover:border-jade font-label text-label-lg">
                <span>
                  مشاهده همه
                </span>
                {" "}
                <span className="material-symbols-outlined text-[18px]">
                  arrow_back
                </span>
              </a>
            </div>
            <div className="grid grid-cols-3 gap-gutter-lg items-stretch">
              <article className="flex flex-col bg-card-white rounded-md border border-border-subtle overflow-hidden h-full">
                <div className="relative h-44 bg-pale-green">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrDz7m5M-Jv7FdNhgNJOj_1x3x0wFTMu0Rbxi2CIEku53UlkceYl37tgRGe4GO5VferbsdxuI558YVoK3ZnP37ZW4mN1Tsqqz6uwdnBs8TVEbuNNDT69TDNoBLgG_Bg7pVQiVrI0_-nnwo-TNsPSAbcy71hKFZx5nVWxGKNFY-GYyGXpPrSiCr-LwNFY5UqeXlD77AgEznXMS2zriH9a50lflufl5pvypDLdQs96OH_ZviM4R00meA" alt="اصول طراحی رابط کاربری و دیزاین‌سیستم" className="w-full h-full object-cover" />
                  {" "}
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-gold-tint text-navy font-label text-label-md">
                    پرفروش‌ترین
                  </span>
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-md text-jade-deep bg-jade-tint px-2.5 py-0.5 rounded-full">
                      دیزاین‌سیستم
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
                  <h3 data-design-text-token="title-lg" className="font-title text-title-lg text-navy">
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
                  <div className="flex items-center justify-between pt-gutter-md border-t border-border-subtle mt-auto">
                    <span className="font-title text-title-md text-navy tabular-nums">
                      ۲,۴۵۰,۰۰۰ تومان
                    </span>
                    {" "}
                    <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                      ۱۸ آذر
                    </span>
                  </div>
                </div>
              </article>
              <article className="flex flex-col bg-card-white rounded-md border border-border-subtle overflow-hidden h-full">
                <div className="relative h-44 bg-pale-green">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrCQsHpXOYlKvBQbRvaLONYY-oyKHDdFtwElyhQsMHV0n4o1ZtriWX9xKFyJcMMWmvKIICJDkTPVkeD4HWTXFzyO7CslG5IOVOU2XFjaQ1CtsItbwN9JWeeC6nNUoMLDuXe-UAwZRfQRS89ur74on5oAHCgH5hHYLmTlze5_Y__9zN3AviY0N9aoG9d4Bkkr8jSIq_Ecja5v9JziuEdsSQ14ka4VsLikhO7wS-65vxIjj74B0BwAjtfaJ-KoD-x_" alt="پژوهش کاربر و معماری اطلاعات" className="w-full h-full object-cover" />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-md text-jade-deep bg-jade-tint px-2.5 py-0.5 rounded-full">
                      پژوهش UX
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
                  <h3 data-design-text-token="title-lg" className="font-title text-title-lg text-navy">
                    پژوهش تجربه کاربری و تست کاربردپذیری
                  </h3>
                  <div className="flex items-center justify-between text-light-on-surface-variant">
                    <span className="font-body text-body-md">
                      مریم حسینی
                    </span>
                    {" "}
                    <span className="font-label text-label-md tabular-nums">
                      ۱۸ جلسه
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-gutter-md border-t border-border-subtle mt-auto">
                    <span className="font-title text-title-md text-navy tabular-nums">
                      ۱,۹۸۰,۰۰۰ تومان
                    </span>
                    {" "}
                    <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                      ۲۴ آذر
                    </span>
                  </div>
                </div>
              </article>
              <article className="flex flex-col bg-card-white rounded-md border border-border-subtle overflow-hidden h-full">
                <div className="relative h-44 bg-pale-green">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrAc9roB5bQpu9pObrmT8hymD5M5BUeX8ZlangYs9VDIeGVu0MzxYwnKBXpwBF16gz1_Q_oioEmKdMRJe0cbgTTd8kHMuSi1Id20hw4SAB9z5isxe7OhGO6EoInoU8Huv62V7tgPh3rc5nPWQqg2zRI1h3hjfWjZzOxXOkEqz4y0AxliFEt6_k72xRLkeuhrOJjz2Tfhvsb8OivNf3K_K8KA0MyvDWfb9LdlhcmXTxzR2Yx-Qfd5tNCvMyJce5GjY16KaVY" alt="نمونه‌سازی پیشرفته در فیگما" className="w-full h-full object-cover" />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-md text-jade-deep bg-jade-tint px-2.5 py-0.5 rounded-full">
                      فیگما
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
                  <h3 data-design-text-token="title-lg" className="font-title text-title-lg text-navy">
                    نمونه‌سازی تعاملی و متغیرها در فیگما
                  </h3>
                  <div className="flex items-center justify-between text-light-on-surface-variant">
                    <span className="font-body text-body-md">
                      دکتر سارا محمدی
                    </span>
                    {" "}
                    <span className="font-label text-label-md tabular-nums">
                      ۱۶ جلسه
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-gutter-md border-t border-border-subtle mt-auto">
                    <span className="font-title text-title-md text-navy tabular-nums">
                      ۱,۷۵۰,۰۰۰ تومان
                    </span>
                    {" "}
                    <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                      ۲ دی
                    </span>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section id="all-category-courses" className="bg-warm-white py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-navy">
                همه دوره‌های طراحی محصول (۲۸)
              </h2>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <select aria-label="فیلتر سطح" className="rounded border border-border-subtle bg-card-white px-3 py-2 font-label text-label-lg text-navy focus:border-jade focus:ring-jade">
                  <option>
                    همه سطوح
                  </option>
                  <option>
                    مقدماتی
                  </option>
                  <option>
                    متوسط
                  </option>
                  <option>
                    پیشرفته
                  </option>
                </select>
                {" "}
                <select aria-label="فیلتر مدرس" className="rounded border border-border-subtle bg-card-white px-3 py-2 font-label text-label-lg text-navy focus:border-jade focus:ring-jade">
                  <option>
                    همه اساتید
                  </option>
                  <option>
                    دکتر سارا محمدی
                  </option>
                  <option>
                    مریم حسینی
                  </option>
                  <option>
                    امیرحسین کریمی
                  </option>
                </select>
                {" "}
                <select aria-label="مرتب‌سازی" className="rounded border border-border-subtle bg-card-white px-3 py-2 font-label text-label-lg text-navy focus:border-jade focus:ring-jade">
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
            </div>
            <div className="grid grid-cols-3 gap-gutter-lg items-stretch">
              <article className="flex flex-col bg-card-white rounded-md border border-border-subtle overflow-hidden h-full">
                <div className="h-40 bg-pale-green">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrDz7m5M-Jv7FdNhgNJOj_1x3x0wFTMu0Rbxi2CIEku53UlkceYl37tgRGe4GO5VferbsdxuI558YVoK3ZnP37ZW4mN1Tsqqz6uwdnBs8TVEbuNNDT69TDNoBLgG_Bg7pVQiVrI0_-nnwo-TNsPSAbcy71hKFZx5nVWxGKNFY-GYyGXpPrSiCr-LwNFY5UqeXlD77AgEznXMS2zriH9a50lflufl5pvypDLdQs96OH_ZviM4R00meA" alt="مبانی طراحی تجربه کاربری" className="w-full h-full object-cover" />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                  <span className="font-label text-label-md text-jade-deep self-start">
                    مقدماتی
                  </span>
                  <h3 data-design-text-token="title-md" className="font-title text-title-md text-navy">
                    مبانی طراحی تجربه کاربری برای تازه‌کارها
                  </h3>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    دکتر سارا محمدی • ۱۴ جلسه
                  </span>
                  <div className="flex items-center justify-between pt-gutter-sm border-t border-border-subtle mt-auto">
                    <span className="font-title text-title-md text-navy tabular-nums">
                      ۱,۴۵۰,۰۰۰ تومان
                    </span>
                    {" "}
                    <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                      ۱۸ آذر
                    </span>
                  </div>
                </div>
              </article>
              <article className="flex flex-col bg-card-white rounded-md border border-border-subtle overflow-hidden h-full">
                <div className="h-40 bg-pale-green">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrCQsHpXOYlKvBQbRvaLONYY-oyKHDdFtwElyhQsMHV0n4o1ZtriWX9xKFyJcMMWmvKIICJDkTPVkeD4HWTXFzyO7CslG5IOVOU2XFjaQ1CtsItbwN9JWeeC6nNUoMLDuXe-UAwZRfQRS89ur74on5oAHCgH5hHYLmTlze5_Y__9zN3AviY0N9aoG9d4Bkkr8jSIq_Ecja5v9JziuEdsSQ14ka4VsLikhO7wS-65vxIjj74B0BwAjtfaJ-KoD-x_" alt="معماری اطلاعات" className="w-full h-full object-cover" />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                  <span className="font-label text-label-md text-jade-deep self-start">
                    متوسط
                  </span>
                  <h3 data-design-text-token="title-md" className="font-title text-title-md text-navy">
                    معماری اطلاعات و طراحی جریان کاربر
                  </h3>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    مریم حسینی • ۱۶ جلسه
                  </span>
                  <div className="flex items-center justify-between pt-gutter-sm border-t border-border-subtle mt-auto">
                    <span className="font-title text-title-md text-navy tabular-nums">
                      ۱,۸۵۰,۰۰۰ تومان
                    </span>
                    {" "}
                    <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                      ۲۵ آذر
                    </span>
                  </div>
                </div>
              </article>
              <article className="flex flex-col bg-card-white rounded-md border border-border-subtle overflow-hidden h-full">
                <div className="h-40 bg-pale-green">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrDOSd0CR1KpiE53qdpNUyps27wGejzz-rmfSyOZQ8Lj6gHfdG3M50cHylAF7_io-50k_GonSX5195GPcc4bp2xusEwCYzL7hkN-Lo7NFAR3-GMyd9t1zfsP8U0joIT4I0JsxrKugExhTYq-ug8d6YVfpBxwlSEH8a6b4S2IKDw2uOsNTd1skzRaPSvXkOMdIoJtSdQPI3_YlUMpR3e9oQxSUPHPr4e2rwS0yR-mLXfMNW4mIqfTgw" alt="همکاری طراح و توسعه‌دهنده" className="w-full h-full object-cover" />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                  <span className="font-label text-label-md text-jade-deep self-start">
                    پیشرفته
                  </span>
                  <h3 data-design-text-token="title-md" className="font-title text-title-md text-navy">
                    دیزاین‌سیستم و تحویل به تیم فرانت‌اند
                  </h3>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    امیرحسین کریمی • ۲۰ جلسه
                  </span>
                  <div className="flex items-center justify-between pt-gutter-sm border-t border-border-subtle mt-auto">
                    <span className="font-title text-title-md text-navy tabular-nums">
                      ۲,۳۰۰,۰۰۰ تومان
                    </span>
                    {" "}
                    <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                      ۵ دی
                    </span>
                  </div>
                </div>
              </article>
            </div>
            <nav aria-label="صفحه‌بندی دسته‌بندی" className="flex items-center justify-center gap-gutter-sm pt-gutter-md">
              <button type="button" className="px-3 py-2 rounded bg-card-white border border-border-subtle text-navy font-label text-label-lg">
                قبلی
              </button>
              {" "}
              <button type="button" aria-current="page" className="w-10 h-10 rounded bg-navy text-light-on-primary font-label text-label-lg tabular-nums">
                ۱
              </button>
              {" "}
              <button type="button" className="w-10 h-10 rounded bg-card-white border border-border-subtle text-navy font-label text-label-lg tabular-nums">
                ۲
              </button>
              {" "}
              <button type="button" className="w-10 h-10 rounded bg-card-white border border-border-subtle text-navy font-label text-label-lg tabular-nums">
                ۳
              </button>
              {" "}
              <button type="button" className="px-3 py-2 rounded bg-card-white border border-border-subtle text-navy font-label text-label-lg">
                بعدی
              </button>
            </nav>
          </div>
        </section>
        <section className="bg-pale-green py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex items-center justify-between">
              <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-navy">
                اساتید برجسته طراحی محصول
              </h2>
              <Link to="/teachers" data-design-text-token="label-lg" className="font-label text-label-lg text-jade-deep hover:underline">
                معرفی همه اساتید
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-gutter-lg">
              <article className="bg-card-white rounded-md border border-border-subtle p-gutter-lg flex items-center gap-gutter-md">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrBMoXUvukUs7JCVPauNW1zpyXAV7OxSKnmBRXV7AZD2EcVB77kVaNrXVySKzm9goxTwdIbNxCLezMhSK9F3jL8qxNey6kateP2Uf07JxRknUypi1cD1e_iWL0L8IMvXc40VfDnXuYpoVo8TOqkltccCtwNqFY0BDqfCXmsdrAyX9VsyMufimYr3vZ1UpwOooC3Ug0UrG9nSoPElgsqhhiTM4-aJa8KQWz2dA3lJPGbCmY4aHW0s" alt="دکتر سارا محمدی" className="w-20 h-20 rounded-full object-cover shrink-0 border border-border-subtle" />
                <div className="flex flex-col gap-1">
                  <h3 data-design-text-token="title-md" className="font-title text-title-md text-navy">
                    دکتر سارا محمدی
                  </h3>
                  <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant">
                    سرپرست طراحی محصول
                  </p>
                  <span data-design-text-token="label-md" className="font-label text-label-md text-jade-deep tabular-nums">
                    ۹ دوره • ۱۲ سال تجربه
                  </span>
                </div>
              </article>
              <article className="bg-card-white rounded-md border border-border-subtle p-gutter-lg flex items-center gap-gutter-md">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrAEc85XfWOBhPgFNyJBqczlioMeL5hCEvrVmmEMkPh6FfHYDIfDUT8IHw6NcLDvSCzgsA4fWQb_QdnmTTsGBYd7P0xqQP_smQTTSwIMlfsy4yIhqPafKQwTM2mpd0AJgj8eYi-ldEZp0Lzj7VLabKWhLmzqFeFUdYCqMT8muJeSjhIuXuQAbtvfj50fAqFWIJGG8v0E0-_gOANDV7P1An1ibv_236chqDioB49hY-6YvASE4W6t2llZ" alt="مریم حسینی" className="w-20 h-20 rounded-full object-cover shrink-0 border border-border-subtle" />
                <div className="flex flex-col gap-1">
                  <h3 data-design-text-token="title-md" className="font-title text-title-md text-navy">
                    مریم حسینی
                  </h3>
                  <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant">
                    پژوهشگر ارشد تجربه کاربری
                  </p>
                  <span data-design-text-token="label-md" className="font-label text-label-md text-jade-deep tabular-nums">
                    ۶ دوره • ۸ سال تجربه
                  </span>
                </div>
              </article>
              <article className="bg-card-white rounded-md border border-border-subtle p-gutter-lg flex items-center gap-gutter-md">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrC4fq6q-z93-MI3iioJ4jaEv2KUSZl0Kb2LWlR-1DD4xTds5-tg1mg6WCCJkWx8DQDfnqIhes3IErar_wn_IlQuGUbILOyRdF9dUcdWfWv5x5RpY1X1hdabt9TMxp73hjPc1XB7CD2pc62_Hq_oeNa9UXR63N8wwfnDXkaPfRCTH5fQSVx29nEqJLmQ_WhRmuH9x2WcysRW3FIUUtn3AMO_PRCeQO7OMZzz9izkPi58U4jDTXSP" alt="امیرحسین کریمی" className="w-20 h-20 rounded-full object-cover shrink-0 border border-border-subtle" />
                <div className="flex flex-col gap-1">
                  <h3 data-design-text-token="title-md" className="font-title text-title-md text-navy">
                    امیرحسین کریمی
                  </h3>
                  <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant">
                    معمار دیزاین‌سیستم
                  </p>
                  <span data-design-text-token="label-md" className="font-label text-label-md text-jade-deep tabular-nums">
                    ۵ دوره • ۱۰ سال تجربه
                  </span>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section id="category-cta" className="bg-warm-white py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg">
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-xl flex items-center justify-between gap-gutter-xl">
              <div className="flex flex-col gap-gutter-sm max-w-xl">
                <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-navy">
                  آماده شروع یادگیری طراحی محصول هستید؟
                </h2>
                <p data-design-text-token="body-lg" className="font-body text-body-lg text-light-on-surface-variant">
                  یک جلسه مشاوره رایگان رزرو کنید تا با توجه به پیش‌زمینه شما بهترین نقطه شروع را مشخص کنیم.
                </p>
              </div>
              <button type="button" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded bg-light-secondary text-light-on-secondary hover:bg-navy transition-colors shrink-0" onClick={() => navigate("/contact")}>
                <span data-design-text-token="label-lg" className="font-label text-label-lg">
                  رزرو مشاوره رایگان
                </span>
              </button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
