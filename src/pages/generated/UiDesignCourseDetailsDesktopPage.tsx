import { Link } from 'react-router-dom'
import { runInline, useLegacyScript } from '../../lib/legacy'
import { AnnouncementBar, SiteFooter, SiteHeader } from '../../components/PublicChrome'

const SCRIPT = "function toggleAccordion(id) {\n      var el = document.getElementById(id);\n      el.hidden = !el.hidden;\n    }\n    function setReviewState(state) {\n      document.getElementById('rev-sample').hidden = state !== 'sample';\n      document.getElementById('rev-empty').hidden = state !== 'empty';\n      document.getElementById('btn-rev-sample').className = state === 'sample'\n        ? 'px-3 py-1 rounded font-label text-label-md bg-navy text-light-on-primary'\n        : 'px-3 py-1 rounded font-label text-label-md text-light-on-surface-variant';\n      document.getElementById('btn-rev-empty').className = state === 'empty'\n        ? 'px-3 py-1 rounded font-label text-label-md bg-navy text-light-on-primary'\n        : 'px-3 py-1 rounded font-label text-label-md text-light-on-surface-variant';\n    }"

export default function UiDesignCourseDetailsDesktopPage() {
  useLegacyScript(SCRIPT)
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-screen flex flex-col">
      <AnnouncementBar />
      <SiteHeader />
      <main className="flex-1">
        <section className="bg-navy text-light-on-primary py-section-sm">
          <div className="max-w-[1200px] mx-auto px-gutter-lg grid grid-cols-12 gap-gutter-xl items-center">
            <div className="col-span-7 flex flex-col gap-gutter-md">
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
                  دوره‌ها
                </Link>
                {" "}
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  chevron_left
                </span>
                {" "}
                <a href="#" data-design-text-token="label-md" className="font-label text-label-md hover:underline" onClick={(e) => e.preventDefault()}>
                  طراحی محصول
                </a>
                {" "}
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  chevron_left
                </span>
                {" "}
                <span data-design-text-token="label-md" className="font-label text-label-md text-matte-gold">
                  طراحی رابط کاربری و دیزاین‌سیستم
                </span>
              </nav>
              <h1 data-design-text-token="display-lg" className="font-display text-display-lg text-light-on-primary">
                اصول طراحی رابط کاربری و دیزاین‌سیستم
              </h1>
              <p data-design-text-token="body-lg" className="font-body text-body-lg text-pale-green">
                از مبانی سلسله‌مراتب بصری و تایپوگرافی فارسی تا ساخت یک دیزاین‌سیستم کامل با توکن‌ها و کامپوننت‌های مقیاس‌پذیر در فیگما.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-lg pt-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrBMoXUvukUs7JCVPauNW1zpyXAV7OxSKnmBRXV7AZD2EcVB77kVaNrXVySKzm9goxTwdIbNxCLezMhSK9F3jL8qxNey6kateP2Uf07JxRknUypi1cD1e_iWL0L8IMvXc40VfDnXuYpoVo8TOqkltccCtwNqFY0BDqfCXmsdrAyX9VsyMufimYr3vZ1UpwOooC3Ug0UrG9nSoPElgsqhhiTM4-aJa8KQWz2dA3lJPGbCmY4aHW0s" alt="دکتر سارا محمدی" className="w-9 h-9 rounded-full object-cover border border-light-on-primary/30" />
                  <div className="flex flex-col">
                    <span className="font-label text-label-md text-pale-green">
                      مدرس دوره
                    </span>
                    {" "}
                    <span className="font-label text-label-lg text-light-on-primary">
                      دکتر سارا محمدی
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-gutter-xs text-pale-green">
                  <span className="material-symbols-outlined text-[20px] text-matte-gold">
                    signal_cellular_alt
                  </span>
                  {" "}
                  <span className="font-label text-label-lg text-light-on-primary">
                    سطح: متوسط و کاربردی
                  </span>
                </div>
                <div className="flex items-center gap-gutter-xs text-pale-green">
                  <span className="material-symbols-outlined text-[20px] text-matte-gold">
                    schedule
                  </span>
                  {" "}
                  <span className="font-label text-label-lg text-light-on-primary tabular-nums">
                    ۲۴ جلسه • ۳۶ ساعت
                  </span>
                </div>
              </div>
            </div>
            <div className="col-span-5">
              <div className="relative rounded-md overflow-hidden border border-light-on-primary/20 bg-navy">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrDz7m5M-Jv7FdNhgNJOj_1x3x0wFTMu0Rbxi2CIEku53UlkceYl37tgRGe4GO5VferbsdxuI558YVoK3ZnP37ZW4mN1Tsqqz6uwdnBs8TVEbuNNDT69TDNoBLgG_Bg7pVQiVrI0_-nnwo-TNsPSAbcy71hKFZx5nVWxGKNFY-GYyGXpPrSiCr-LwNFY5UqeXlD77AgEznXMS2zriH9a50lflufl5pvypDLdQs96OH_ZviM4R00meA" alt="ویدیوی معرفی دوره اصول طراحی رابط کاربری" className="w-full h-64 object-cover" />
                <div className="absolute inset-0 bg-navy/45 flex flex-col items-center justify-center gap-gutter-sm">
                  <button type="button" aria-label="پخش ویدیوی معرفی" className="w-16 h-16 rounded-full bg-card-white text-navy hover:bg-pale-green flex items-center justify-center transition-colors">
                    <span className="material-symbols-outlined text-[32px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      play_arrow
                    </span>
                  </button>
                  {" "}
                  <span className="px-3 py-1 rounded-full bg-navy/85 text-light-on-primary font-label text-label-md tabular-nums">
                    پیش‌نمایش معرفی دوره (۰۳:۴۵)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="sticky top-20 z-30 bg-card-white border-b border-border-subtle">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex items-center gap-gutter-xl" role="tablist" aria-label="بخش‌های دوره">
            <a href="#sec-intro" className="py-4 border-b-2 border-jade-deep font-label text-label-lg text-jade-deep">
              معرفی
            </a>
            {" "}
            <a href="#sec-syllabus" className="py-4 border-b-2 border-transparent font-label text-label-lg text-light-on-surface-variant hover:text-navy">
              سرفصل‌ها
            </a>
            {" "}
            <a href="#sec-teacher" className="py-4 border-b-2 border-transparent font-label text-label-lg text-light-on-surface-variant hover:text-navy">
              مدرس
            </a>
            {" "}
            <a href="#sec-reviews" className="py-4 border-b-2 border-transparent font-label text-label-lg text-light-on-surface-variant hover:text-navy">
              نظرات (۱۲۸)
            </a>
          </div>
        </div>
        <section id="sec-intro" className="bg-warm-white py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg grid grid-cols-12 gap-gutter-xl items-start">
            <div className="col-span-8 flex flex-col gap-gutter-xl">
              <div className="bg-card-white border border-border-subtle rounded-md p-gutter-xl flex flex-col gap-gutter-md">
                <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-navy">
                  در این دوره چه مهارت‌هایی می‌آموزید؟
                </h2>
                <div className="grid grid-cols-2 gap-gutter-md">
                  <div className="flex items-start gap-gutter-sm">
                    <span className="material-symbols-outlined text-[20px] text-jade-deep shrink-0 mt-0.5">
                      check_circle
                    </span>
                    {" "}
                    <span data-design-text-token="body-md" className="font-body text-body-md text-text-primary">
                      اصول چیدمان، شبکه ۱۲ ستونه و تایپوگرافی استاندارد فارسی
                    </span>
                  </div>
                  <div className="flex items-start gap-gutter-sm">
                    <span className="material-symbols-outlined text-[20px] text-jade-deep shrink-0 mt-0.5">
                      check_circle
                    </span>
                    {" "}
                    <span data-design-text-token="body-md" className="font-body text-body-md text-text-primary">
                      ساخت توکن‌های رنگ، فاصله و متن با Variables در فیگما
                    </span>
                  </div>
                  <div className="flex items-start gap-gutter-sm">
                    <span className="material-symbols-outlined text-[20px] text-jade-deep shrink-0 mt-0.5">
                      check_circle
                    </span>
                    {" "}
                    <span data-design-text-token="body-md" className="font-body text-body-md text-text-primary">
                      طراحی کیت کامپوننت‌های مقیاس‌پذیر با Auto Layout
                    </span>
                  </div>
                  <div className="flex items-start gap-gutter-sm">
                    <span className="material-symbols-outlined text-[20px] text-jade-deep shrink-0 mt-0.5">
                      check_circle
                    </span>
                    {" "}
                    <span data-design-text-token="body-md" className="font-body text-body-md text-text-primary">
                      مستندسازی و تحویل حرفه‌ای طراحی به تیم برنامه‌نویسی
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-gutter-md">
                <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-navy">
                  توضیحات تکمیلی دوره
                </h2>
                <p data-design-text-token="body-lg" className="font-body text-body-lg text-text-primary">
                  این دوره برای طراحانی تدوین شده است که می‌خواهند از طراحی صفحات پراکنده فراتر بروند و معماری یکپارچه رابط کاربری را در پروژه‌های واقعی پیاده‌سازی کنند. در طول ۸ هفته، یک محصول واقعی را از صفر طراحی و مستندسازی می‌کنید.
                </p>
              </div>
              <div className="bg-pale-green border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <h3 data-design-text-token="title-lg" className="font-title text-title-lg text-navy">
                  پیش‌نیازهای شرکت در دوره
                </h3>
                <ul className="flex flex-col gap-gutter-xs list-disc list-inside font-body text-body-md text-text-primary">
                  <li>
                    آشنایی مقدماتی با محیط نرم‌افزار فیگما (Figma)
                  </li>
                  <li>
                    داشتن لپ‌تاپ یا سیستم شخصی برای انجام تمرین‌های هفتگی
                  </li>
                  <li>
                    انگیزه برای دریافت بازخورد و اصلاح مستمر پروژه‌ها
                  </li>
                </ul>
              </div>
            </div>
            <aside id="enrollment-card" className="col-span-4 sticky top-36 bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full bg-gold-tint text-navy font-label text-label-md tabular-nums">
                  ۲۰٪ تخفیف ترم زمستان
                </span>
                {" "}
                <button type="button" aria-label="افزودن به علاقه‌مندی‌ها" className="w-9 h-9 rounded-full border border-border-subtle text-navy hover:bg-pale-green flex items-center justify-center">
                  <span className="material-symbols-outlined text-[18px]">
                    favorite_border
                  </span>
                </button>
              </div>
              <div className="flex items-baseline gap-gutter-sm">
                <span data-design-text-token="headline-lg" className="font-headline text-headline-lg text-navy tabular-nums">
                  ۲,۴۵۰,۰۰۰ تومان
                </span>
                {" "}
                <span className="font-body text-body-md text-light-on-surface-variant line-through tabular-nums">
                  ۳,۰۶۰,۰۰۰
                </span>
              </div>
              <button type="button" className="w-full py-3.5 px-gutter-lg rounded bg-light-secondary text-light-on-secondary hover:bg-navy transition-colors font-label text-label-lg">
                ثبت‌نام در دوره
              </button>
              <div className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-border-subtle">
                <h3 data-design-text-token="title-md" className="font-title text-title-md text-navy">
                  این دوره شامل چیست؟
                </h3>
                <div className="flex items-center gap-gutter-sm text-text-primary font-body text-body-md">
                  <span className="material-symbols-outlined text-[18px] text-jade-deep">
                    ondemand_video
                  </span>
                  {" "}
                  <span className="tabular-nums">
                    ۲۴ جلسه ویدیویی (دسترسی همیشگی)
                  </span>
                </div>
                <div className="flex items-center gap-gutter-sm text-text-primary font-body text-body-md">
                  <span className="material-symbols-outlined text-[18px] text-jade-deep">
                    assignment_turned_in
                  </span>
                  {" "}
                  <span>
                    ۶ پروژه عملی با بازخورد منتور
                  </span>
                </div>
                <div className="flex items-center gap-gutter-sm text-text-primary font-body text-body-md">
                  <span className="material-symbols-outlined text-[18px] text-jade-deep">
                    workspace_premium
                  </span>
                  {" "}
                  <span>
                    گواهینامه معتبر دوزبانه
                  </span>
                </div>
                <div className="flex items-center gap-gutter-sm text-text-primary font-body text-body-md">
                  <span className="material-symbols-outlined text-[18px] text-jade-deep">
                    forum
                  </span>
                  {" "}
                  <span>
                    گروه پرسش و پاسخ اختصاصی
                  </span>
                </div>
              </div>
            </aside>
          </div>
        </section>
        <section id="sec-syllabus" className="bg-pale-green py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex items-center justify-between">
              <div>
                <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-navy">
                  سرفصل‌های دوره
                </h2>
                <p data-design-text-token="body-md" className="font-body text-body-md text-text-primary tabular-nums">
                  ۶ فصل آموزشی • ۲۴ جلسه • ۳۶ ساعت محتوای ویدیویی
                </p>
              </div>
              <button type="button" className="px-gutter-md py-2 rounded bg-card-white border border-border-subtle text-navy font-label text-label-lg hover:border-jade">
                باز کردن همه فصل‌ها
              </button>
            </div>
            <div className="flex flex-col gap-gutter-md">
              <div className="bg-card-white border border-border-subtle rounded-md overflow-hidden">
                <button type="button" onClick={(e) => runInline("toggleAccordion('chap-1')", e)} className="w-full px-gutter-lg py-gutter-md flex items-center justify-between text-right bg-card-white hover:bg-warm-white">
                  <div className="flex items-center gap-gutter-sm">
                    <span className="material-symbols-outlined text-jade-deep">
                      expand_more
                    </span>
                    {" "}
                    <span data-design-text-token="title-md" className="font-title text-title-md text-navy">
                      فصل اول: مبانی چیدمان، شبکه و تایپوگرافی
                    </span>
                  </div>
                  <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                    ۴ جلسه • ۵ ساعت
                  </span>
                </button>
                <div id="chap-1" className="border-t border-border-subtle divide-y divide-border-subtle">
                  <div className="px-gutter-lg py-3 flex items-center justify-between">
                    <div className="flex items-center gap-gutter-sm">
                      <span className="material-symbols-outlined text-[18px] text-jade-deep">
                        play_circle
                      </span>
                      {" "}
                      <span className="font-body text-body-md text-text-primary">
                        ۱. معرفی مسیر طراحی محصول و استانداردهای رابط کاربری
                      </span>
                    </div>
                    <div className="flex items-center gap-gutter-md">
                      <span className="px-2.5 py-0.5 rounded-full bg-jade-tint text-jade-deep font-label text-label-md">
                        پیش‌نمایش رایگان
                      </span>
                      {" "}
                      <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                        ۲۴:۱۵
                      </span>
                    </div>
                  </div>
                  <div className="px-gutter-lg py-3 flex items-center justify-between">
                    <div className="flex items-center gap-gutter-sm">
                      <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant">
                        lock
                      </span>
                      {" "}
                      <span className="font-body text-body-md text-text-primary">
                        ۲. طراحی با شبکه ۱۲ ستونه و مقیاس ۸ پیکسلی
                      </span>
                    </div>
                    <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                      ۳۸:۱۰
                    </span>
                  </div>
                </div>
              </div>
              <div className="bg-card-white border border-border-subtle rounded-md overflow-hidden">
                <button type="button" onClick={(e) => runInline("toggleAccordion('chap-2')", e)} className="w-full px-gutter-lg py-gutter-md flex items-center justify-between text-right bg-card-white hover:bg-warm-white">
                  <div className="flex items-center gap-gutter-sm">
                    <span className="material-symbols-outlined text-navy">
                      chevron_left
                    </span>
                    {" "}
                    <span data-design-text-token="title-md" className="font-title text-title-md text-navy">
                      فصل دوم: سیستم رنگ، کنتراست و دسترس‌پذیری
                    </span>
                  </div>
                  <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                    ۴ جلسه • ۶ ساعت
                  </span>
                </button>
                <div id="chap-2" hidden className="border-t border-border-subtle px-gutter-lg py-3 font-body text-body-md text-text-primary">
                  طراحی پالت معنایی، نسبت کنتراست WCAG AA و تعریف حالت‌های روشن و تیره.
                </div>
              </div>
              <div className="bg-card-white border border-border-subtle rounded-md overflow-hidden">
                <button type="button" onClick={(e) => runInline("toggleAccordion('chap-3')", e)} className="w-full px-gutter-lg py-gutter-md flex items-center justify-between text-right bg-card-white hover:bg-warm-white">
                  <div className="flex items-center gap-gutter-sm">
                    <span className="material-symbols-outlined text-navy">
                      chevron_left
                    </span>
                    {" "}
                    <span data-design-text-token="title-md" className="font-title text-title-md text-navy">
                      فصل سوم: معماری دیزاین‌سیستم و متغیرهای فیگما
                    </span>
                  </div>
                  <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                    ۵ جلسه • ۸ ساعت
                  </span>
                </button>
                <div id="chap-3" hidden className="border-t border-border-subtle px-gutter-lg py-3 font-body text-body-md text-text-primary">
                  ساخت توکن‌های چندلایه، کامپوننت‌های چندوضعیتی و مستندسازی برای تیم فنی.
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-warm-white py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex items-center justify-between">
              <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-navy">
                برنامه برگزاری جلسات زنده و رفع اشکال
              </h2>
              <span className="font-label text-label-lg text-jade-deep tabular-nums">
                ترم زمستان ۱۴۰۵
              </span>
            </div>
            <div className="grid grid-cols-4 gap-gutter-lg">
              <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  تاریخ شروع دوره
                </span>
                {" "}
                <span className="font-title text-title-lg text-navy tabular-nums">
                  ۱۸ آذر ۱۴۰۵
                </span>
              </div>
              <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  روزهای رفع اشکال
                </span>
                {" "}
                <span className="font-title text-title-lg text-navy">
                  یکشنبه و سه‌شنبه
                </span>
              </div>
              <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  ساعت برگزاری
                </span>
                {" "}
                <span className="font-title text-title-lg text-navy tabular-nums">
                  ۱۸:۰۰ تا ۲۰:۰۰
                </span>
              </div>
              <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  ظرفیت باقی‌مانده
                </span>
                {" "}
                <span className="font-title text-title-lg text-jade-deep tabular-nums">
                  ۶ نفر از ۳۰ نفر
                </span>
              </div>
            </div>
          </div>
        </section>
        <section id="sec-teacher" className="bg-pale-green py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg">
            <div className="bg-card-white border border-border-subtle rounded-md p-gutter-xl flex items-center justify-between gap-gutter-xl">
              <div className="flex items-center gap-gutter-lg">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrBMoXUvukUs7JCVPauNW1zpyXAV7OxSKnmBRXV7AZD2EcVB77kVaNrXVySKzm9goxTwdIbNxCLezMhSK9F3jL8qxNey6kateP2Uf07JxRknUypi1cD1e_iWL0L8IMvXc40VfDnXuYpoVo8TOqkltccCtwNqFY0BDqfCXmsdrAyX9VsyMufimYr3vZ1UpwOooC3Ug0UrG9nSoPElgsqhhiTM4-aJa8KQWz2dA3lJPGbCmY4aHW0s" alt="دکتر سارا محمدی" className="w-24 h-24 rounded-full object-cover border border-border-subtle shrink-0" />
                <div className="flex flex-col gap-gutter-xs max-w-2xl">
                  <span className="font-label text-label-md text-jade-deep">
                    مدرس دوره
                  </span>
                  <h2 data-design-text-token="headline-sm" className="font-headline text-headline-sm text-navy">
                    دکتر سارا محمدی
                  </h2>
                  <p data-design-text-token="body-md" className="font-body text-body-md text-text-primary">
                    سرپرست طراحی محصول با ۱۲ سال سابقه هدایت تیم‌های طراحی و راه‌اندازی دیزاین‌سیستم در پلتفرم‌های بزرگ مالی و آموزشی.
                  </p>
                  <span className="font-label text-label-md text-light-on-surface-variant tabular-nums pt-1">
                    ۹ دوره منتشرشده • ۱,۸۴۰ دانشجو • امتیاز ۴.۹
                  </span>
                </div>
              </div>
              <Link to="/teachers/sara-mohammadi" className="inline-flex items-center gap-gutter-xs px-gutter-lg py-2.5 rounded border border-border-subtle text-navy hover:bg-pale-green font-label text-label-lg shrink-0">
                <span>
                  مشاهده پروفایل مدرس
                </span>
                {" "}
                <span className="material-symbols-outlined text-[18px]">
                  arrow_back
                </span>
              </Link>
            </div>
          </div>
        </section>
        <section className="bg-warm-white py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg grid grid-cols-12 gap-gutter-xl items-center">
            <div className="col-span-6 flex flex-col gap-gutter-md">
              <span className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-gold-tint text-navy font-label text-label-md">
                <span className="w-2 h-2 rounded-full bg-matte-gold"></span>
                {" "}
                گواهینامه معتبر
              </span>
              <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-navy">
                گواهینامه رسمی پایان دوره با کد رهگیری
              </h2>
              <p data-design-text-token="body-lg" className="font-body text-body-lg text-text-primary">
                پس از تکمیل تمرین‌ها و تایید پروژه نهایی توسط منتور، گواهینامه دوزبانه آکادمی نوین با قابلیت استعلام آنلاین در پروفایل شما صادر می‌شود.
              </p>
            </div>
            <div className="col-span-6">
              <div className="bg-card-white border-2 border-navy rounded-md p-gutter-xl flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between pb-gutter-sm border-b border-border-subtle">
                  <span className="font-title text-title-md text-navy">
                    گواهینامه پایان دوره تخصصی
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-[28px] text-matte-gold">
                    verified
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  بدین‌وسیله گواهی می‌شود که
                </p>
                <p className="font-headline text-headline-sm text-navy">
                  نام و نام خانوادگی دانشجو
                </p>
                <p className="font-body text-body-md text-text-primary">
                  دوره «اصول طراحی رابط کاربری و دیزاین‌سیستم» را با موفقیت به پایان رسانده است.
                </p>
                <div className="flex items-center justify-between pt-gutter-md border-t border-border-subtle font-label text-label-md text-light-on-surface-variant tabular-nums">
                  <span>
                    تاریخ صدور: ۱۵ بهمن ۱۴۰۵
                  </span>
                  {" "}
                  <span>
                    کد استعلام: NV-۱۴۰۵-۸۹۲
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="sec-reviews" className="bg-pale-green py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <div>
                <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-navy">
                  دیدگاه دانشجویان
                </h2>
                <p className="font-body text-body-md text-text-primary tabular-nums">
                  میانگین امتیاز ۴.۹ از ۵ بر اساس ۱۲۸ دیدگاه ثبت‌شده
                </p>
              </div>
              <div className="inline-flex items-center rounded bg-card-white p-1 border border-border-subtle">
                <button type="button" onClick={(e) => runInline("setReviewState('sample')", e)} id="btn-rev-sample" className="px-3 py-1 rounded font-label text-label-md bg-navy text-light-on-primary">
                  نمونه دیدگاه‌ها
                </button>
                {" "}
                <button type="button" onClick={(e) => runInline("setReviewState('empty')", e)} id="btn-rev-empty" className="px-3 py-1 rounded font-label text-label-md text-light-on-surface-variant">
                  حالت بدون دیدگاه
                </button>
              </div>
            </div>
            <div id="rev-sample" className="grid grid-cols-2 gap-gutter-lg">
              <article className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between">
                  <span className="font-title text-title-md text-navy">
                    نیما شریفی
                  </span>
                  {" "}
                  <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                    ۱۲ آذر ۱۴۰۵
                  </span>
                </div>
                <div className="flex items-center gap-1 text-matte-gold">
                  <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    star
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    star
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    star
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    star
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    star
                  </span>
                </div>
                <p className="font-body text-body-md text-text-primary">
                  ساختار فصل دیزاین‌سیستم و بازخوردهای دقیق منتور روی پروژه فیگما، دید من را به طراحی محصول کاملاً تغییر داد.
                </p>
              </article>
              <article className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between">
                  <span className="font-title text-title-md text-navy">
                    الهام کاظمی
                  </span>
                  {" "}
                  <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                    ۴ آذر ۱۴۰۵
                  </span>
                </div>
                <div className="flex items-center gap-1 text-matte-gold">
                  <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    star
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    star
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    star
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    star
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    star
                  </span>
                </div>
                <p className="font-body text-body-md text-text-primary">
                  تمرین‌های هفتگی کاملاً کاربردی هستند و به راحتی می‌توان از آن‌ها در پورتفولیوی کاری استفاده کرد.
                </p>
              </article>
            </div>
            <div id="rev-empty" hidden className="bg-card-white border border-border-subtle rounded-md p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-[36px] text-light-on-surface-variant">
                rate_review
              </span>
              <h3 className="font-title text-title-lg text-navy">
                هنوز دیدگاهی برای این دوره ثبت نشده است
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                پس از ثبت‌نام و مشاهده جلسات، اولین نفری باشید که تجربه خود را با دیگران به اشتراک می‌گذارد.
              </p>
            </div>
          </div>
        </section>
        <section className="bg-warm-white py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
            <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-navy">
              پرسش‌های متداول دوره
            </h2>
            <div className="flex flex-col gap-gutter-sm">
              <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-navy">
                  دسترسی به ویدیوها تا چه زمانی فعال است؟
                </h3>
                <p className="font-body text-body-md text-text-primary">
                  دسترسی شما به تمام جلسات ضبط‌شده و به‌روزرسانی‌های آینده این دوره همیشگی خواهد بود.
                </p>
              </div>
              <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-navy">
                  در صورت انصراف، امکان بازگشت وجه وجود دارد؟
                </h3>
                <p className="font-body text-body-md text-text-primary">
                  بله، تا ۷ روز پس از شروع دوره در صورت عدم رضایت می‌توانید درخواست بازگشت کامل وجه را ثبت کنید.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-pale-green py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex items-center justify-between">
              <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-navy">
                دوره‌های مرتبط
              </h2>
              <Link to="/dashboard/announcements" className="font-label text-label-lg text-jade-deep hover:underline">
                مشاهده همه دوره‌ها
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-gutter-lg items-stretch">
              <article className="flex flex-col bg-card-white rounded-md border border-border-subtle overflow-hidden h-full">
                <div className="h-40 bg-pale-green">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrCQsHpXOYlKvBQbRvaLONYY-oyKHDdFtwElyhQsMHV0n4o1ZtriWX9xKFyJcMMWmvKIICJDkTPVkeD4HWTXFzyO7CslG5IOVOU2XFjaQ1CtsItbwN9JWeeC6nNUoMLDuXe-UAwZRfQRS89ur74on5oAHCgH5hHYLmTlze5_Y__9zN3AviY0N9aoG9d4Bkkr8jSIq_Ecja5v9JziuEdsSQ14ka4VsLikhO7wS-65vxIjj74B0BwAjtfaJ-KoD-x_" alt="مدیریت محصول از ایده تا رشد" className="w-full h-full object-cover" />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                  <span className="font-label text-label-md text-jade-deep">
                    مدیریت محصول
                  </span>
                  <h3 className="font-title text-title-md text-navy">
                    مدیریت محصول از ایده تا رشد
                  </h3>
                  <div className="flex items-center justify-between pt-gutter-sm border-t border-border-subtle mt-auto">
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      مریم حسینی
                    </span>
                    {" "}
                    <span className="font-title text-title-md text-navy tabular-nums">
                      ۲,۶۰۰,۰۰۰ تومان
                    </span>
                  </div>
                </div>
              </article>
              <article className="flex flex-col bg-card-white rounded-md border border-border-subtle overflow-hidden h-full">
                <div className="h-40 bg-pale-green">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrDOSd0CR1KpiE53qdpNUyps27wGejzz-rmfSyOZQ8Lj6gHfdG3M50cHylAF7_io-50k_GonSX5195GPcc4bp2xusEwCYzL7hkN-Lo7NFAR3-GMyd9t1zfsP8U0joIT4I0JsxrKugExhTYq-ug8d6YVfpBxwlSEH8a6b4S2IKDw2uOsNTd1skzRaPSvXkOMdIoJtSdQPI3_YlUMpR3e9oQxSUPHPr4e2rwS0yR-mLXfMNW4mIqfTgw" alt="معماری فرانت‌اند با ریکت" className="w-full h-full object-cover" />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                  <span className="font-label text-label-md text-jade-deep">
                    برنامه‌نویسی وب
                  </span>
                  <h3 className="font-title text-title-md text-navy">
                    معماری فرانت‌اند با ریکت و تایپ‌اسکریپت
                  </h3>
                  <div className="flex items-center justify-between pt-gutter-sm border-t border-border-subtle mt-auto">
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      امیرحسین کریمی
                    </span>
                    {" "}
                    <span className="font-title text-title-md text-navy tabular-nums">
                      ۲,۹۰۰,۰۰۰ تومان
                    </span>
                  </div>
                </div>
              </article>
              <article className="flex flex-col bg-card-white rounded-md border border-border-subtle overflow-hidden h-full">
                <div className="h-40 bg-pale-green">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrAc9roB5bQpu9pObrmT8hymD5M5BUeX8ZlangYs9VDIeGVu0MzxYwnKBXpwBF16gz1_Q_oioEmKdMRJe0cbgTTd8kHMuSi1Id20hw4SAB9z5isxe7OhGO6EoInoU8Huv62V7tgPh3rc5nPWQqg2zRI1h3hjfWjZzOxXOkEqz4y0AxliFEt6_k72xRLkeuhrOJjz2Tfhvsb8OivNf3K_K8KA0MyvDWfb9LdlhcmXTxzR2Yx-Qfd5tNCvMyJce5GjY16KaVY" alt="استراتژی محتوا و رشد محصول" className="w-full h-full object-cover" />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                  <span className="font-label text-label-md text-jade-deep">
                    بازاریابی دیجیتال
                  </span>
                  <h3 className="font-title text-title-md text-navy">
                    استراتژی محتوا و رشد محصول دیجیتال
                  </h3>
                  <div className="flex items-center justify-between pt-gutter-sm border-t border-border-subtle mt-auto">
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      مریم حسینی
                    </span>
                    {" "}
                    <span className="font-title text-title-md text-jade-deep">
                      رایگان
                    </span>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
