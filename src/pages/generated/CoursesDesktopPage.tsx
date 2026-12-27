import { Link, useNavigate } from 'react-router-dom'
import { runInline, useLegacyScript } from '../../lib/legacy'
import { AnnouncementBar, SiteFooter, SiteHeader } from '../../components/PublicChrome'

const SCRIPT = "function setGridState(state) {\n      document.getElementById('state-normal').hidden = state !== 'normal';\n      document.getElementById('state-skeleton').hidden = state !== 'skeleton';\n      document.getElementById('state-empty').hidden = state !== 'empty';\n      ['normal', 'skeleton', 'empty'].forEach(function (key) {\n        var btn = document.getElementById('btn-state-' + key);\n        if (key === state) {\n          btn.className = 'px-2.5 py-1 rounded font-label text-label-md bg-navy text-light-on-primary';\n        } else {\n          btn.className = 'px-2.5 py-1 rounded font-label text-label-md text-light-on-surface-variant hover:text-navy';\n        }\n      });\n    }"

export default function CoursesDesktopPage() {
  const navigate = useNavigate()
  useLegacyScript(SCRIPT)
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-screen flex flex-col">
      <AnnouncementBar />
      <SiteHeader />
      <main className="flex-1">
        <section className="bg-navy text-light-on-primary py-section-sm">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
            <nav aria-label="مسیر صفحه" className="flex items-center gap-gutter-sm text-pale-green">
              <Link to="/" data-design-text-token="label-md" className="font-label text-label-md hover:underline">
                خانه
              </Link>
              {" "}
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                chevron_left
              </span>
              {" "}
              <span data-design-text-token="label-md" className="font-label text-label-md text-matte-gold">
                دوره‌های تخصصی
              </span>
            </nav>
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <h1 data-design-text-token="display-lg" className="font-display text-display-lg text-light-on-primary">
                همه دوره‌های تخصصی
              </h1>
              <p data-design-text-token="body-lg" className="font-body text-body-lg text-pale-green">
                مهارت‌های کاربردی بازار کار را با پروژه‌های واقعی و راهنمایی اساتید مجرب بیاموزید.
              </p>
            </div>
            <div className="max-w-2xl w-full">
              <label data-component-id="input-field-icon" data-component-type="input-field" data-component-variant="with-icon" className="relative flex items-center w-full">
                <span className="sr-only font-label text-label-md" data-design-text-token="label-md">
                  جست‌وجوی زنده دوره‌ها
                </span>
                {" "}
                <span aria-hidden="true" className="absolute right-4 text-light-on-surface-variant inline-flex items-center">
                  <span className="material-symbols-outlined text-[22px]">
                    search
                  </span>
                </span>
                {" "}
                <input id="live-search" type="search" placeholder="جست‌وجو در میان ۱۲۴ دوره تخصصی (مثلاً: فیگما، پایتون، مدیریت محصول)..." className="w-full rounded-md border border-border-subtle bg-card-white pr-12 pl-4 py-4 text-body-lg text-text-primary placeholder:text-light-on-surface-variant focus:border-jade focus:ring-jade" />
              </label>
            </div>
          </div>
        </section>
        <section className="bg-warm-white border-b border-border-subtle py-gutter-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg">
            <div className="flex items-center gap-gutter-sm overflow-x-auto no-scrollbar pb-1" role="tablist" aria-label="دسته‌بندی دوره‌ها">
              <button data-component-id="chip-filter-selected" data-component-type="chip" data-component-variant="filter" aria-pressed="true" type="button" className="inline-flex items-center px-gutter-md py-2 rounded-full bg-navy text-light-on-primary whitespace-nowrap shrink-0">
                <span data-design-text-token="label-lg" className="font-label text-label-lg">
                  همه دوره‌ها (۱۲۴)
                </span>
              </button>
              {" "}
              <button data-component-id="chip-action" data-component-type="chip" data-component-variant="action" type="button" className="inline-flex items-center px-gutter-md py-2 rounded-full bg-card-white text-navy border border-border-subtle hover:border-jade transition-colors whitespace-nowrap shrink-0">
                <span data-design-text-token="label-lg" className="font-label text-label-lg">
                  طراحی محصول و UI/UX
                </span>
              </button>
              {" "}
              <button data-component-id="chip-action" data-component-type="chip" data-component-variant="action" type="button" className="inline-flex items-center px-gutter-md py-2 rounded-full bg-card-white text-navy border border-border-subtle hover:border-jade transition-colors whitespace-nowrap shrink-0">
                <span data-design-text-token="label-lg" className="font-label text-label-lg">
                  برنامه‌نویسی وب
                </span>
              </button>
              {" "}
              <button data-component-id="chip-action" data-component-type="chip" data-component-variant="action" type="button" className="inline-flex items-center px-gutter-md py-2 rounded-full bg-card-white text-navy border border-border-subtle hover:border-jade transition-colors whitespace-nowrap shrink-0">
                <span data-design-text-token="label-lg" className="font-label text-label-lg">
                  علم داده و پایتون
                </span>
              </button>
              {" "}
              <button data-component-id="chip-action" data-component-type="chip" data-component-variant="action" type="button" className="inline-flex items-center px-gutter-md py-2 rounded-full bg-card-white text-navy border border-border-subtle hover:border-jade transition-colors whitespace-nowrap shrink-0">
                <span data-design-text-token="label-lg" className="font-label text-label-lg">
                  هوش مصنوعی
                </span>
              </button>
              {" "}
              <button data-component-id="chip-action" data-component-type="chip" data-component-variant="action" type="button" className="inline-flex items-center px-gutter-md py-2 rounded-full bg-card-white text-navy border border-border-subtle hover:border-jade transition-colors whitespace-nowrap shrink-0">
                <span data-design-text-token="label-lg" className="font-label text-label-lg">
                  مدیریت محصول
                </span>
              </button>
              {" "}
              <button data-component-id="chip-action" data-component-type="chip" data-component-variant="action" type="button" className="inline-flex items-center px-gutter-md py-2 rounded-full bg-card-white text-navy border border-border-subtle hover:border-jade transition-colors whitespace-nowrap shrink-0">
                <span data-design-text-token="label-lg" className="font-label text-label-lg">
                  بازاریابی دیجیتال
                </span>
              </button>
            </div>
          </div>
        </section>
        <section id="courses-grid" className="bg-warm-white py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg grid grid-cols-12 gap-gutter-lg items-start">
            <aside className="col-span-3 bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-lg" aria-label="فیلترهای دوره">
              <div className="flex items-center justify-between pb-gutter-md border-b border-border-subtle">
                <h2 data-design-text-token="title-lg" className="font-title text-title-lg text-navy">
                  فیلترها
                </h2>
                <button type="button" className="font-label text-label-md text-jade-deep hover:underline">
                  پاک کردن همه
                </button>
              </div>
              <div className="flex flex-col gap-gutter-sm">
                <h3 data-design-text-token="label-lg" className="font-label text-label-lg text-navy">
                  دسته‌بندی
                </h3>
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="flex items-center gap-gutter-sm">
                    <input type="checkbox" defaultChecked className="rounded border-border-subtle text-jade-deep focus:ring-jade" />
                    {" "}
                    <span data-design-text-token="body-md" className="font-body text-body-md text-text-primary">
                      طراحی محصول
                    </span>
                  </span>
                  {" "}
                  <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                    ۲۸
                  </span>
                </label>
                {" "}
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="flex items-center gap-gutter-sm">
                    <input type="checkbox" className="rounded border-border-subtle text-jade-deep focus:ring-jade" />
                    {" "}
                    <span data-design-text-token="body-md" className="font-body text-body-md text-text-primary">
                      برنامه‌نویسی وب
                    </span>
                  </span>
                  {" "}
                  <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                    ۳۴
                  </span>
                </label>
                {" "}
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="flex items-center gap-gutter-sm">
                    <input type="checkbox" className="rounded border-border-subtle text-jade-deep focus:ring-jade" />
                    {" "}
                    <span data-design-text-token="body-md" className="font-body text-body-md text-text-primary">
                      هوش مصنوعی و داده
                    </span>
                  </span>
                  {" "}
                  <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                    ۲۲
                  </span>
                </label>
                {" "}
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="flex items-center gap-gutter-sm">
                    <input type="checkbox" className="rounded border-border-subtle text-jade-deep focus:ring-jade" />
                    {" "}
                    <span data-design-text-token="body-md" className="font-body text-body-md text-text-primary">
                      مدیریت و کسب‌وکار
                    </span>
                  </span>
                  {" "}
                  <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                    ۱۸
                  </span>
                </label>
              </div>
              <div className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-border-subtle">
                <h3 data-design-text-token="label-lg" className="font-label text-label-lg text-navy">
                  سطح دوره
                </h3>
                <label className="flex items-center gap-gutter-sm cursor-pointer">
                  <input type="checkbox" className="rounded border-border-subtle text-jade-deep focus:ring-jade" />
                  {" "}
                  <span data-design-text-token="body-md" className="font-body text-body-md text-text-primary">
                    مقدماتی
                  </span>
                </label>
                {" "}
                <label className="flex items-center gap-gutter-sm cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded border-border-subtle text-jade-deep focus:ring-jade" />
                  {" "}
                  <span data-design-text-token="body-md" className="font-body text-body-md text-text-primary">
                    متوسط و کاربردی
                  </span>
                </label>
                {" "}
                <label className="flex items-center gap-gutter-sm cursor-pointer">
                  <input type="checkbox" className="rounded border-border-subtle text-jade-deep focus:ring-jade" />
                  {" "}
                  <span data-design-text-token="body-md" className="font-body text-body-md text-text-primary">
                    پیشرفته و تخصصی
                  </span>
                </label>
              </div>
              <div className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-border-subtle">
                <h3 data-design-text-token="label-lg" className="font-label text-label-lg text-navy">
                  مدرس
                </h3>
                <select className="w-full rounded border border-border-subtle bg-warm-white px-3 py-2 text-body-md text-text-primary focus:border-jade focus:ring-jade">
                  <option>
                    همه اساتید
                  </option>
                  <option>
                    دکتر سارا محمدی
                  </option>
                  <option>
                    امیرحسین کریمی
                  </option>
                  <option>
                    مریم حسینی
                  </option>
                  <option>
                    کیانوش بهرامی
                  </option>
                </select>
              </div>
              <div className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-border-subtle">
                <h3 data-design-text-token="label-lg" className="font-label text-label-lg text-navy">
                  بازه قیمت
                </h3>
                <label className="flex items-center gap-gutter-sm cursor-pointer">
                  <input type="radio" name="price" className="border-border-subtle text-jade-deep focus:ring-jade" />
                  {" "}
                  <span data-design-text-token="body-md" className="font-body text-body-md text-text-primary">
                    رایگان
                  </span>
                </label>
                {" "}
                <label className="flex items-center gap-gutter-sm cursor-pointer">
                  <input type="radio" name="price" defaultChecked className="border-border-subtle text-jade-deep focus:ring-jade" />
                  {" "}
                  <span data-design-text-token="body-md" className="font-body text-body-md text-text-primary">
                    تا ۳ میلیون تومان
                  </span>
                </label>
                {" "}
                <label className="flex items-center gap-gutter-sm cursor-pointer">
                  <input type="radio" name="price" className="border-border-subtle text-jade-deep focus:ring-jade" />
                  {" "}
                  <span data-design-text-token="body-md" className="font-body text-body-md text-text-primary">
                    بالای ۳ میلیون تومان
                  </span>
                </label>
              </div>
              <div className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-border-subtle">
                <h3 data-design-text-token="label-lg" className="font-label text-label-lg text-navy">
                  تاریخ شروع (شمسی)
                </h3>
                <label className="flex items-center gap-gutter-sm cursor-pointer">
                  <input type="checkbox" className="rounded border-border-subtle text-jade-deep focus:ring-jade" />
                  {" "}
                  <span data-design-text-token="body-md" className="font-body text-body-md text-text-primary">
                    آذر ۱۴۰۵
                  </span>
                </label>
                {" "}
                <label className="flex items-center gap-gutter-sm cursor-pointer">
                  <input type="checkbox" className="rounded border-border-subtle text-jade-deep focus:ring-jade" />
                  {" "}
                  <span data-design-text-token="body-md" className="font-body text-body-md text-text-primary">
                    دی ۱۴۰۵
                  </span>
                </label>
                {" "}
                <label className="flex items-center gap-gutter-sm cursor-pointer">
                  <input type="checkbox" className="rounded border-border-subtle text-jade-deep focus:ring-jade" />
                  {" "}
                  <span data-design-text-token="body-md" className="font-body text-body-md text-text-primary">
                    بهمن ۱۴۰۵
                  </span>
                </label>
              </div>
            </aside>
            <div className="col-span-9 flex flex-col gap-gutter-lg">
              <div className="flex flex-wrap items-center justify-between gap-gutter-md bg-card-white border border-border-subtle rounded-md px-gutter-lg py-gutter-md">
                <div className="flex items-center gap-gutter-md">
                  <p data-design-text-token="title-md" className="font-title text-title-md text-navy tabular-nums">
                    نمایش ۶ از ۱۲۴ دوره
                  </p>
                  <span data-component-id="chip-input" data-component-type="chip" data-component-variant="input" className="inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full bg-pale-green text-navy border border-border-subtle">
                    <span data-design-text-token="label-md" className="font-label text-label-md">
                      متوسط
                    </span>
                    {" "}
                    <button type="button" aria-label="حذف فیلتر متوسط" className="text-light-on-surface-variant hover:text-navy inline-flex items-center">
                      <span className="material-symbols-outlined text-[16px]">
                        close
                      </span>
                    </button>
                  </span>
                </div>
                <div className="flex items-center gap-gutter-md">
                  <div className="inline-flex items-center rounded bg-warm-white p-1 border border-border-subtle" role="group" aria-label="نمایش وضعیت صفحه">
                    <button type="button" onClick={(e) => runInline("setGridState('normal')", e)} id="btn-state-normal" className="px-2.5 py-1 rounded font-label text-label-md bg-navy text-light-on-primary">
                      عادی
                    </button>
                    {" "}
                    <button type="button" onClick={(e) => runInline("setGridState('skeleton')", e)} id="btn-state-skeleton" className="px-2.5 py-1 rounded font-label text-label-md text-light-on-surface-variant hover:text-navy">
                      اسکلتون
                    </button>
                    {" "}
                    <button type="button" onClick={(e) => runInline("setGridState('empty')", e)} id="btn-state-empty" className="px-2.5 py-1 rounded font-label text-label-md text-light-on-surface-variant hover:text-navy">
                      بدون نتیجه
                    </button>
                  </div>
                  <label className="flex items-center gap-gutter-sm">
                    <span data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface-variant">
                      مرتب‌سازی:
                    </span>
                    {" "}
                    <select className="rounded border border-border-subtle bg-warm-white px-3 py-1.5 font-label text-label-lg text-navy focus:border-jade focus:ring-jade">
                      <option>
                        محبوب‌ترین
                      </option>
                      <option>
                        جدیدترین
                      </option>
                      <option>
                        کمترین قیمت
                      </option>
                      <option>
                        بیشترین امتیاز
                      </option>
                    </select>
                  </label>
                </div>
              </div>
              <div id="state-normal" className="grid grid-cols-3 gap-gutter-lg items-stretch">
                <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="group relative flex flex-col bg-card-white rounded-md border border-border-subtle overflow-hidden hover:border-jade transition-colors duration-state-change h-full">
                  <div className="relative h-44 bg-pale-green overflow-hidden">
                    <img src="https://lh3.googleusercontent.com/aida/ALJJyrDz7m5M-Jv7FdNhgNJOj_1x3x0wFTMu0Rbxi2CIEku53UlkceYl37tgRGe4GO5VferbsdxuI558YVoK3ZnP37ZW4mN1Tsqqz6uwdnBs8TVEbuNNDT69TDNoBLgG_Bg7pVQiVrI0_-nnwo-TNsPSAbcy71hKFZx5nVWxGKNFY-GYyGXpPrSiCr-LwNFY5UqeXlD77AgEznXMS2zriH9a50lflufl5pvypDLdQs96OH_ZviM4R00meA" alt="اصول طراحی رابط کاربری مدرن" className="w-full h-full object-cover" />
                    {" "}
                    <button type="button" aria-label="نشانک‌گذاری دوره" className="absolute top-3 left-3 w-9 h-9 rounded-full bg-card-white text-navy flex items-center justify-center border border-border-subtle hover:text-jade-deep">
                      <span className="material-symbols-outlined text-[18px]">
                        bookmark_border
                      </span>
                    </button>
                    {" "}
                    <div className="absolute inset-x-0 bottom-0 bg-navy/90 text-light-on-primary px-gutter-md py-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-state-change flex items-center justify-between">
                      <span data-design-text-token="label-md" className="font-label text-label-md">
                        پیش‌نمایش: ۱۶ ساعت ویدیو + پروژه
                      </span>
                      {" "}
                      <span className="material-symbols-outlined text-[18px]">
                        play_circle
                      </span>
                    </div>
                  </div>
                  <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1">
                    <div className="flex items-center justify-between">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-jade-deep bg-jade-tint px-2.5 py-0.5 rounded-full">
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
                    <h3 data-design-text-token="title-lg" className="font-title text-title-lg text-navy">
                      اصول طراحی رابط کاربری و دیزاین‌سیستم
                    </h3>
                    <div className="flex items-center justify-between text-light-on-surface-variant">
                      <span data-design-text-token="body-md" className="font-body text-body-md">
                        دکتر سارا محمدی
                      </span>
                      {" "}
                      <span data-design-text-token="label-md" className="font-label text-label-md tabular-nums">
                        ۲۴ جلسه
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-gutter-md border-t border-border-subtle mt-auto">
                      <span data-design-text-token="title-md" className="font-title text-title-md text-navy tabular-nums">
                        ۲,۴۵۰,۰۰۰ تومان
                      </span>
                      {" "}
                      <span data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                        شروع: ۱۸ آذر
                      </span>
                    </div>
                  </div>
                </article>
                <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="group relative flex flex-col bg-card-white rounded-md border border-border-subtle overflow-hidden hover:border-jade transition-colors duration-state-change h-full">
                  <div className="relative h-44 bg-pale-green overflow-hidden">
                    <img src="https://lh3.googleusercontent.com/aida/ALJJyrDOSd0CR1KpiE53qdpNUyps27wGejzz-rmfSyOZQ8Lj6gHfdG3M50cHylAF7_io-50k_GonSX5195GPcc4bp2xusEwCYzL7hkN-Lo7NFAR3-GMyd9t1zfsP8U0joIT4I0JsxrKugExhTYq-ug8d6YVfpBxwlSEH8a6b4S2IKDw2uOsNTd1skzRaPSvXkOMdIoJtSdQPI3_YlUMpR3e9oQxSUPHPr4e2rwS0yR-mLXfMNW4mIqfTgw" alt="معماری فرانت‌اند با ریکت و تایپ‌اسکریپت" className="w-full h-full object-cover" />
                    {" "}
                    <button type="button" aria-label="نشانک‌گذاری شده" className="absolute top-3 left-3 w-9 h-9 rounded-full bg-card-white text-jade-deep flex items-center justify-center border border-border-subtle">
                      <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                        bookmark
                      </span>
                    </button>
                    <div className="absolute inset-x-0 bottom-0 bg-navy/90 text-light-on-primary px-gutter-md py-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-state-change flex items-center justify-between">
                      <span data-design-text-token="label-md" className="font-label text-label-md">
                        پیش‌نمایش: ۲۸ ساعت + کدریویو
                      </span>
                      {" "}
                      <span className="material-symbols-outlined text-[18px]">
                        play_circle
                      </span>
                    </div>
                  </div>
                  <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1">
                    <div className="flex items-center justify-between">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-jade-deep bg-jade-tint px-2.5 py-0.5 rounded-full">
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
                    <h3 data-design-text-token="title-lg" className="font-title text-title-lg text-navy">
                      معماری فرانت‌اند با ریکت و تایپ‌اسکریپت
                    </h3>
                    <div className="flex items-center justify-between text-light-on-surface-variant">
                      <span data-design-text-token="body-md" className="font-body text-body-md">
                        امیرحسین کریمی
                      </span>
                      {" "}
                      <span data-design-text-token="label-md" className="font-label text-label-md tabular-nums">
                        ۳۲ جلسه
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-gutter-md border-t border-border-subtle mt-auto">
                      <span data-design-text-token="title-md" className="font-title text-title-md text-navy tabular-nums">
                        ۲,۹۰۰,۰۰۰ تومان
                      </span>
                      {" "}
                      <span data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                        شروع: ۲۵ آذر
                      </span>
                    </div>
                  </div>
                </article>
                <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="group relative flex flex-col bg-card-white rounded-md border border-border-subtle overflow-hidden hover:border-jade transition-colors duration-state-change h-full">
                  <div className="relative h-44 bg-pale-green overflow-hidden">
                    <img src="https://lh3.googleusercontent.com/aida/ALJJyrA2WE8upME4u8y7z4GvoULzc0O5as4SRbPpl9BOrMkqKICepiU9gH4uq9i-gSjh9BmeA6PCnvYGgFiozf33Svqi_DK3kN_hw_BeeUjRVzV0lQP255BqJ84z6zxyXEpK6NNPTIIx6WTseMB-mlphdnrYM9q52DOJmrjvHCVg0ikw3x7qBOmqAjPnIjCiI4jENGkzrs3xdKHreFMb_BDH3SMv-TYfd3I8IuiNgDlCjl3MDEVPwDrBZXPxq3JszIo" alt="تحلیل داده کاربردی با پایتون" className="w-full h-full object-cover" />
                    {" "}
                    <button type="button" aria-label="نشانک‌گذاری دوره" className="absolute top-3 left-3 w-9 h-9 rounded-full bg-card-white text-navy flex items-center justify-center border border-border-subtle hover:text-jade-deep">
                      <span className="material-symbols-outlined text-[18px]">
                        bookmark_border
                      </span>
                    </button>
                    <div className="absolute inset-x-0 bottom-0 bg-navy/90 text-light-on-primary px-gutter-md py-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-state-change flex items-center justify-between">
                      <span data-design-text-token="label-md" className="font-label text-label-md">
                        پیش‌نمایش: ۲۰ ساعت + دیتاست واقعی
                      </span>
                      {" "}
                      <span className="material-symbols-outlined text-[18px]">
                        play_circle
                      </span>
                    </div>
                  </div>
                  <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1">
                    <div className="flex items-center justify-between">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-jade-deep bg-jade-tint px-2.5 py-0.5 rounded-full">
                        علم داده
                      </span>
                      {" "}
                      <span className="inline-flex items-center gap-1 font-label text-label-md text-navy tabular-nums">
                        <span className="material-symbols-outlined text-[16px] text-matte-gold" style={{ fontVariationSettings: "'FILL' 1" }}>
                          star
                        </span>
                        {" "}
                        ۴.۷
                      </span>
                    </div>
                    <h3 data-design-text-token="title-lg" className="font-title text-title-lg text-navy">
                      تحلیل داده کاربردی با پایتون و پانداس
                    </h3>
                    <div className="flex items-center justify-between text-light-on-surface-variant">
                      <span data-design-text-token="body-md" className="font-body text-body-md">
                        کیانوش بهرامی
                      </span>
                      {" "}
                      <span data-design-text-token="label-md" className="font-label text-label-md tabular-nums">
                        ۲۰ جلسه
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-gutter-md border-t border-border-subtle mt-auto">
                      <span data-design-text-token="title-md" className="font-title text-title-md text-navy tabular-nums">
                        ۲,۱۵۰,۰۰۰ تومان
                      </span>
                      {" "}
                      <span data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                        شروع: ۲ دی
                      </span>
                    </div>
                  </div>
                </article>
                <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="group relative flex flex-col bg-card-white rounded-md border border-border-subtle overflow-hidden hover:border-jade transition-colors duration-state-change h-full">
                  <div className="relative h-44 bg-pale-green overflow-hidden">
                    <img src="https://lh3.googleusercontent.com/aida/ALJJyrCQsHpXOYlKvBQbRvaLONYY-oyKHDdFtwElyhQsMHV0n4o1ZtriWX9xKFyJcMMWmvKIICJDkTPVkeD4HWTXFzyO7CslG5IOVOU2XFjaQ1CtsItbwN9JWeeC6nNUoMLDuXe-UAwZRfQRS89ur74on5oAHCgH5hHYLmTlze5_Y__9zN3AviY0N9aoG9d4Bkkr8jSIq_Ecja5v9JziuEdsSQ14ka4VsLikhO7wS-65vxIjj74B0BwAjtfaJ-KoD-x_" alt="مدیریت محصول چابک و نقشه‌راه" className="w-full h-full object-cover" />
                    {" "}
                    <button type="button" aria-label="نشانک‌گذاری دوره" className="absolute top-3 left-3 w-9 h-9 rounded-full bg-card-white text-navy flex items-center justify-center border border-border-subtle hover:text-jade-deep">
                      <span className="material-symbols-outlined text-[18px]">
                        bookmark_border
                      </span>
                    </button>
                    <div className="absolute inset-x-0 bottom-0 bg-navy/90 text-light-on-primary px-gutter-md py-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-state-change flex items-center justify-between">
                      <span data-design-text-token="label-md" className="font-label text-label-md">
                        پیش‌نمایش: ۱۴ ساعت + مطالعه موردی
                      </span>
                      {" "}
                      <span className="material-symbols-outlined text-[18px]">
                        play_circle
                      </span>
                    </div>
                  </div>
                  <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1">
                    <div className="flex items-center justify-between">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-jade-deep bg-jade-tint px-2.5 py-0.5 rounded-full">
                        مدیریت محصول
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
                      مدیریت محصول از ایده تا رشد
                    </h3>
                    <div className="flex items-center justify-between text-light-on-surface-variant">
                      <span data-design-text-token="body-md" className="font-body text-body-md">
                        مریم حسینی
                      </span>
                      {" "}
                      <span data-design-text-token="label-md" className="font-label text-label-md tabular-nums">
                        ۱۸ جلسه
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-gutter-md border-t border-border-subtle mt-auto">
                      <span data-design-text-token="title-md" className="font-title text-title-md text-navy tabular-nums">
                        ۲,۶۰۰,۰۰۰ تومان
                      </span>
                      {" "}
                      <span data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                        شروع: ۱۰ دی
                      </span>
                    </div>
                  </div>
                </article>
                <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="group relative flex flex-col bg-card-white rounded-md border border-border-subtle overflow-hidden hover:border-jade transition-colors duration-state-change h-full">
                  <div className="relative h-44 bg-pale-green overflow-hidden">
                    <img src="https://lh3.googleusercontent.com/aida/ALJJyrD0eolmMmzObm8Fb4jQAGCw1xBQE3ARaQv9lbYYdCHY5rQXVEgi6Nw1NdrCuegCHhh6dzqMI-3iQr-K3A7_wvvYEJxphbGVzKmfBgCLGQOyrLQPQkf3MEkR-djKPLRE3-ms_woexF9SWXpWXMhNAoZwhT_Q7Dz__URRSBeSlli0jMZbR9X1BtxKnH_ICpaw6xmgQyZxaipJk9qD8it4IE9MNoo2ng2cF6fiwy02vMUKVBWKSUOmWxTtTbGelvHV8w" alt="مهندسی پرامپت و هوش مصنوعی کاربردی" className="w-full h-full object-cover" />
                    {" "}
                    <button type="button" aria-label="نشانک‌گذاری دوره" className="absolute top-3 left-3 w-9 h-9 rounded-full bg-card-white text-navy flex items-center justify-center border border-border-subtle hover:text-jade-deep">
                      <span className="material-symbols-outlined text-[18px]">
                        bookmark_border
                      </span>
                    </button>
                    <div className="absolute inset-x-0 bottom-0 bg-navy/90 text-light-on-primary px-gutter-md py-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-state-change flex items-center justify-between">
                      <span data-design-text-token="label-md" className="font-label text-label-md">
                        پیش‌نمایش: ۱۸ ساعت + ساخت دستیار
                      </span>
                      {" "}
                      <span className="material-symbols-outlined text-[18px]">
                        play_circle
                      </span>
                    </div>
                  </div>
                  <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1">
                    <div className="flex items-center justify-between">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-jade-deep bg-jade-tint px-2.5 py-0.5 rounded-full">
                        هوش مصنوعی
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
                      ساخت اپلیکیشن‌های هوشمند با LLM
                    </h3>
                    <div className="flex items-center justify-between text-light-on-surface-variant">
                      <span data-design-text-token="body-md" className="font-body text-body-md">
                        امیرحسین کریمی
                      </span>
                      {" "}
                      <span data-design-text-token="label-md" className="font-label text-label-md tabular-nums">
                        ۲۲ جلسه
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-gutter-md border-t border-border-subtle mt-auto">
                      <span data-design-text-token="title-md" className="font-title text-title-md text-navy tabular-nums">
                        ۲,۸۵۰,۰۰۰ تومان
                      </span>
                      {" "}
                      <span data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                        شروع: ۱۵ دی
                      </span>
                    </div>
                  </div>
                </article>
                <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="group relative flex flex-col bg-card-white rounded-md border border-border-subtle overflow-hidden hover:border-jade transition-colors duration-state-change h-full">
                  <div className="relative h-44 bg-pale-green overflow-hidden">
                    <img src="https://lh3.googleusercontent.com/aida/ALJJyrAc9roB5bQpu9pObrmT8hymD5M5BUeX8ZlangYs9VDIeGVu0MzxYwnKBXpwBF16gz1_Q_oioEmKdMRJe0cbgTTd8kHMuSi1Id20hw4SAB9z5isxe7OhGO6EoInoU8Huv62V7tgPh3rc5nPWQqg2zRI1h3hjfWjZzOxXOkEqz4y0AxliFEt6_k72xRLkeuhrOJjz2Tfhvsb8OivNf3K_K8KA0MyvDWfb9LdlhcmXTxzR2Yx-Qfd5tNCvMyJce5GjY16KaVY" alt="استراتژی محتوا و بازاریابی دیجیتال" className="w-full h-full object-cover" />
                    {" "}
                    <button type="button" aria-label="نشانک‌گذاری دوره" className="absolute top-3 left-3 w-9 h-9 rounded-full bg-card-white text-navy flex items-center justify-center border border-border-subtle hover:text-jade-deep">
                      <span className="material-symbols-outlined text-[18px]">
                        bookmark_border
                      </span>
                    </button>
                    <div className="absolute inset-x-0 bottom-0 bg-navy/90 text-light-on-primary px-gutter-md py-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-state-change flex items-center justify-between">
                      <span data-design-text-token="label-md" className="font-label text-label-md">
                        پیش‌نمایش: ۱۶ ساعت + کمپین واقعی
                      </span>
                      {" "}
                      <span className="material-symbols-outlined text-[18px]">
                        play_circle
                      </span>
                    </div>
                  </div>
                  <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1">
                    <div className="flex items-center justify-between">
                      <span data-design-text-token="label-md" className="font-label text-label-md text-jade-deep bg-jade-tint px-2.5 py-0.5 rounded-full">
                        بازاریابی دیجیتال
                      </span>
                      {" "}
                      <span className="inline-flex items-center gap-1 font-label text-label-md text-navy tabular-nums">
                        <span className="material-symbols-outlined text-[16px] text-matte-gold" style={{ fontVariationSettings: "'FILL' 1" }}>
                          star
                        </span>
                        {" "}
                        ۴.۶
                      </span>
                    </div>
                    <h3 data-design-text-token="title-lg" className="font-title text-title-lg text-navy">
                      استراتژی محتوا و رشد محصول دیجیتال
                    </h3>
                    <div className="flex items-center justify-between text-light-on-surface-variant">
                      <span data-design-text-token="body-md" className="font-body text-body-md">
                        مریم حسینی
                      </span>
                      {" "}
                      <span data-design-text-token="label-md" className="font-label text-label-md tabular-nums">
                        ۱۶ جلسه
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-gutter-md border-t border-border-subtle mt-auto">
                      <span data-design-text-token="title-md" className="font-title text-title-md text-jade-deep">
                        رایگان
                      </span>
                      {" "}
                      <span data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                        شروع: ۲۲ دی
                      </span>
                    </div>
                  </div>
                </article>
              </div>
              <div id="state-skeleton" hidden className="grid grid-cols-3 gap-gutter-lg" aria-busy="true" aria-label="در حال بارگذاری دوره‌ها">
                <div className="bg-card-white rounded-md border border-border-subtle overflow-hidden animate-pulse">
                  <div className="h-44 bg-pale-green"></div>
                  <div className="p-gutter-lg flex flex-col gap-gutter-md">
                    <div className="h-4 w-24 bg-pale-green rounded-full"></div>
                    <div className="h-6 w-full bg-pale-green rounded"></div>
                    <div className="h-4 w-1/2 bg-pale-green rounded"></div>
                    <div className="h-5 w-2/3 bg-pale-green rounded mt-2"></div>
                  </div>
                </div>
                <div className="bg-card-white rounded-md border border-border-subtle overflow-hidden animate-pulse">
                  <div className="h-44 bg-pale-green"></div>
                  <div className="p-gutter-lg flex flex-col gap-gutter-md">
                    <div className="h-4 w-24 bg-pale-green rounded-full"></div>
                    <div className="h-6 w-full bg-pale-green rounded"></div>
                    <div className="h-4 w-1/2 bg-pale-green rounded"></div>
                    <div className="h-5 w-2/3 bg-pale-green rounded mt-2"></div>
                  </div>
                </div>
                <div className="bg-card-white rounded-md border border-border-subtle overflow-hidden animate-pulse">
                  <div className="h-44 bg-pale-green"></div>
                  <div className="p-gutter-lg flex flex-col gap-gutter-md">
                    <div className="h-4 w-24 bg-pale-green rounded-full"></div>
                    <div className="h-6 w-full bg-pale-green rounded"></div>
                    <div className="h-4 w-1/2 bg-pale-green rounded"></div>
                    <div className="h-5 w-2/3 bg-pale-green rounded mt-2"></div>
                  </div>
                </div>
              </div>
              <div id="state-empty" hidden className="bg-card-white rounded-md border border-border-subtle p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
                <span className="w-16 h-16 rounded-full bg-pale-green text-navy flex items-center justify-center">
                  <span className="material-symbols-outlined text-[32px]">
                    search_off
                  </span>
                </span>
                <h3 data-design-text-token="headline-sm" className="font-headline text-headline-sm text-navy">
                  دوره‌ای با این فیلترها پیدا نشد
                </h3>
                <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant max-w-md">
                  عبارت جست‌وجو یا فیلترهای انتخاب‌شده را تغییر دهید تا دوره‌های مشابه نمایش داده شوند.
                </p>
                <button type="button" onClick={(e) => runInline("setGridState('normal')", e)} className="inline-flex items-center justify-center px-gutter-lg py-2.5 rounded bg-light-secondary text-light-on-secondary hover:bg-navy transition-colors">
                  <span data-design-text-token="label-lg" className="font-label text-label-lg">
                    پاک کردن همه فیلترها
                  </span>
                </button>
              </div>
              <nav aria-label="صفحه‌بندی دوره‌ها" className="flex items-center justify-center gap-gutter-sm pt-gutter-lg">
                <button type="button" className="inline-flex items-center gap-1 px-3 py-2 rounded bg-card-white border border-border-subtle text-navy hover:bg-pale-green font-label text-label-lg">
                  <span className="material-symbols-outlined text-[18px]">
                    chevron_right
                  </span>
                  {" "}
                  <span>
                    قبلی
                  </span>
                </button>
                {" "}
                <button type="button" aria-current="page" className="w-10 h-10 rounded bg-navy text-light-on-primary font-label text-label-lg tabular-nums">
                  ۱
                </button>
                {" "}
                <button type="button" className="w-10 h-10 rounded bg-card-white border border-border-subtle text-navy hover:bg-pale-green font-label text-label-lg tabular-nums">
                  ۲
                </button>
                {" "}
                <button type="button" className="w-10 h-10 rounded bg-card-white border border-border-subtle text-navy hover:bg-pale-green font-label text-label-lg tabular-nums">
                  ۳
                </button>
                {" "}
                <span className="px-2 text-light-on-surface-variant">
                  ...
                </span>
                {" "}
                <button type="button" className="w-10 h-10 rounded bg-card-white border border-border-subtle text-navy hover:bg-pale-green font-label text-label-lg tabular-nums">
                  ۱۴
                </button>
                {" "}
                <button type="button" className="inline-flex items-center gap-1 px-3 py-2 rounded bg-card-white border border-border-subtle text-navy hover:bg-pale-green font-label text-label-lg">
                  <span>
                    بعدی
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-[18px]">
                    chevron_left
                  </span>
                </button>
              </nav>
            </div>
          </div>
        </section>
        <section className="bg-pale-green py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg grid grid-cols-12 gap-gutter-xl items-center">
            <div className="col-span-7 flex flex-col gap-gutter-md items-start">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-tint text-navy font-label text-label-md">
                <span className="w-2 h-2 rounded-full bg-matte-gold"></span>
                {" "}
                مسیر یادگیری پیشنهادی
              </span>
              <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-navy">
                مسیر جامع طراحی محصول از صفر تا استخدام
              </h2>
              <p data-design-text-token="body-lg" className="font-body text-body-lg text-text-primary max-w-xl">
                با ۴ دوره پیوسته، پورتفولیوی حرفه‌ای بسازید و با پشتیبانی منتورهای ارشد آماده ورود به تیم‌های محصول شوید.
              </p>
              <Link to="/courses" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-secondary text-light-on-secondary hover:bg-navy transition-colors">
                <span data-design-text-token="label-lg" className="font-label text-label-lg">
                  مشاهده مسیر یادگیری
                </span>
                {" "}
                <span className="material-symbols-outlined text-[20px]">
                  arrow_back
                </span>
              </Link>
            </div>
            <div className="col-span-5 bg-card-white rounded-md border border-border-subtle p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between pb-gutter-md border-b border-border-subtle">
                <span data-design-text-token="title-md" className="font-title text-title-md text-navy">
                  سرفصل‌های مسیر
                </span>
                {" "}
                <span data-design-text-token="label-md" className="font-label text-label-md text-jade-deep tabular-nums">
                  ۹۶ ساعت آموزش
                </span>
              </div>
              <ul className="flex flex-col gap-gutter-sm">
                <li className="flex items-center justify-between py-1">
                  <span data-design-text-token="body-md" className="font-body text-body-md text-navy">
                    ۱. مبانی تفکر طراحی و پژوهش کاربر
                  </span>
                  {" "}
                  <span data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                    ۱۸ جلسه
                  </span>
                </li>
                <li className="flex items-center justify-between py-1">
                  <span data-design-text-token="body-md" className="font-body text-body-md text-navy">
                    ۲. طراحی رابط کاربری پیشرفته در فیگما
                  </span>
                  {" "}
                  <span data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                    ۲۴ جلسه
                  </span>
                </li>
                <li className="flex items-center justify-between py-1">
                  <span data-design-text-token="body-md" className="font-body text-body-md text-navy">
                    ۳. معماری دیزاین‌سیستم و توکن‌ها
                  </span>
                  {" "}
                  <span data-design-text-token="label-md" className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                    ۱۶ جلسه
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section id="consultation" className="bg-warm-white py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg">
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-xl flex items-center justify-between gap-gutter-xl">
              <div className="flex flex-col gap-gutter-sm max-w-xl">
                <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-navy">
                  در انتخاب دوره مناسب مطمئن نیستید؟
                </h2>
                <p data-design-text-token="body-lg" className="font-body text-body-lg text-light-on-surface-variant">
                  کارشناسان آموزشی ما بر اساس سطح و هدف شغلی شما، بهترین نقشه راه یادگیری را پیشنهاد می‌دهند.
                </p>
              </div>
              <button type="button" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded bg-navy text-light-on-primary hover:bg-jade-deep transition-colors shrink-0" onClick={() => navigate("/contact")}>
                <span className="material-symbols-outlined text-[20px]">
                  support_agent
                </span>
                {" "}
                <span data-design-text-token="label-lg" className="font-label text-label-lg">
                  درخواست مشاوره رایگان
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
