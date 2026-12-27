import { Link } from 'react-router-dom'

export default function UiDesignCourseDetailsMobilePage() {
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-[884px] flex flex-col pb-20">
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
            <span className="font-title text-title-md text-navy">
              آکادمی نوین
            </span>
          </Link>
          <div className="flex items-center gap-gutter-sm">
            <button type="button" className="px-3 py-1.5 rounded bg-navy text-light-on-primary font-label text-label-md">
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
            <Link to="/" className="font-label text-label-md">
              خانه
            </Link>
            {" "}
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              chevron_left
            </span>
            {" "}
            <Link to="/courses" className="font-label text-label-md">
              دوره‌ها
            </Link>
            {" "}
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              chevron_left
            </span>
            {" "}
            <span className="font-label text-label-md text-matte-gold">
              دیزاین‌سیستم
            </span>
          </nav>
          <h1 data-design-text-token="display-lg-mobile" className="font-display text-display-lg-mobile text-light-on-primary">
            اصول طراحی رابط کاربری و دیزاین‌سیستم
          </h1>
          <p data-design-text-token="body-md" className="font-body text-body-md text-pale-green">
            ساخت دیزاین‌سیستم‌های مقیاس‌پذیر با فیگما و تحویل به تیم فنی.
          </p>
          <div className="flex flex-wrap items-center gap-gutter-md font-label text-label-md text-pale-green tabular-nums">
            <span>
              مدرس: دکتر سارا محمدی
            </span>
            {" "}
            <span>
              •
            </span>
            {" "}
            <span>
              متوسط
            </span>
            {" "}
            <span>
              •
            </span>
            {" "}
            <span>
              ۲۴ جلسه
            </span>
          </div>
          <div className="relative rounded-md overflow-hidden border border-light-on-primary/20">
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrDz7m5M-Jv7FdNhgNJOj_1x3x0wFTMu0Rbxi2CIEku53UlkceYl37tgRGe4GO5VferbsdxuI558YVoK3ZnP37ZW4mN1Tsqqz6uwdnBs8TVEbuNNDT69TDNoBLgG_Bg7pVQiVrI0_-nnwo-TNsPSAbcy71hKFZx5nVWxGKNFY-GYyGXpPrSiCr-LwNFY5UqeXlD77AgEznXMS2zriH9a50lflufl5pvypDLdQs96OH_ZviM4R00meA" alt="پیش‌نمایش معرفی دوره" className="w-full h-48 object-cover" />
            <div className="absolute inset-0 bg-navy/45 flex items-center justify-center">
              <button type="button" aria-label="پخش ویدیو" className="w-12 h-12 rounded-full bg-card-white text-navy flex items-center justify-center">
                <span className="material-symbols-outlined text-[26px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  play_arrow
                </span>
              </button>
            </div>
          </div>
        </section>
        <div className="sticky top-16 z-30 bg-card-white border-b border-border-subtle px-gutter-md">
          <div className="flex items-center gap-gutter-lg overflow-x-auto no-scrollbar">
            <a href="#m-intro" className="py-3 border-b-2 border-jade-deep font-label text-label-md text-jade-deep whitespace-nowrap">
              معرفی
            </a>
            {" "}
            <a href="#m-syllabus" className="py-3 border-b-2 border-transparent font-label text-label-md text-light-on-surface-variant whitespace-nowrap">
              سرفصل‌ها
            </a>
            {" "}
            <a href="#m-teacher" className="py-3 border-b-2 border-transparent font-label text-label-md text-light-on-surface-variant whitespace-nowrap">
              مدرس
            </a>
            {" "}
            <a href="#m-reviews" className="py-3 border-b-2 border-transparent font-label text-label-md text-light-on-surface-variant whitespace-nowrap">
              نظرات (۱۲۸)
            </a>
          </div>
        </div>
        <section id="m-intro" className="bg-warm-white py-section-sm px-gutter-md flex flex-col gap-gutter-md">
          <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex flex-col gap-gutter-sm">
            <h2 data-design-text-token="headline-sm" className="font-headline text-headline-sm text-navy">
              چه مهارت‌هایی می‌آموزید؟
            </h2>
            <div className="flex items-start gap-gutter-sm font-body text-body-md text-text-primary">
              <span className="material-symbols-outlined text-[18px] text-jade-deep shrink-0 mt-0.5">
                check_circle
              </span>
              {" "}
              <span>
                اصول چیدمان، شبکه ۱۲ ستونه و تایپوگرافی فارسی
              </span>
            </div>
            <div className="flex items-start gap-gutter-sm font-body text-body-md text-text-primary">
              <span className="material-symbols-outlined text-[18px] text-jade-deep shrink-0 mt-0.5">
                check_circle
              </span>
              {" "}
              <span>
                ساخت توکن‌ها و کامپوننت‌ها با فیگما
              </span>
            </div>
          </div>
          <div className="bg-pale-green border border-border-subtle rounded-md p-gutter-md flex flex-col gap-gutter-xs">
            <h3 className="font-title text-title-md text-navy">
              پیش‌نیازها
            </h3>
            <p className="font-body text-body-md text-text-primary">
              آشنایی مقدماتی با فیگما و داشتن سیستم شخصی برای تمرین‌ها.
            </p>
          </div>
        </section>
        <section id="m-syllabus" className="bg-pale-green py-section-sm px-gutter-md flex flex-col gap-gutter-md">
          <h2 data-design-text-token="headline-sm" className="font-headline text-headline-sm text-navy">
            سرفصل‌های دوره
          </h2>
          <div className="bg-card-white border border-border-subtle rounded-md divide-y divide-border-subtle">
            <div className="p-gutter-md flex items-center justify-between">
              <span className="font-title text-title-md text-navy">
                ۱. مبانی چیدمان و تایپوگرافی
              </span>
              {" "}
              <span className="px-2 py-0.5 rounded-full bg-jade-tint text-jade-deep font-label text-label-md">
                رایگان
              </span>
            </div>
            <div className="p-gutter-md flex items-center justify-between">
              <span className="font-body text-body-md text-navy">
                ۲. سیستم رنگ و کنتراست
              </span>
              {" "}
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                ۶ ساعت
              </span>
            </div>
            <div className="p-gutter-md flex items-center justify-between">
              <span className="font-body text-body-md text-navy">
                ۳. معماری دیزاین‌سیستم
              </span>
              {" "}
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                ۸ ساعت
              </span>
            </div>
          </div>
        </section>
        <section className="bg-warm-white py-section-sm px-gutter-md flex flex-col gap-gutter-md">
          <h2 data-design-text-token="headline-sm" className="font-headline text-headline-sm text-navy">
            برنامه برگزاری
          </h2>
          <div className="grid grid-cols-2 gap-gutter-sm">
            <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md">
              <span className="font-label text-label-md text-light-on-surface-variant">
                شروع دوره
              </span>
              <p className="font-title text-title-md text-navy tabular-nums">
                ۱۸ آذر ۱۴۰۵
              </p>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md">
              <span className="font-label text-label-md text-light-on-surface-variant">
                رفع اشکال زنده
              </span>
              <p className="font-title text-title-md text-navy tabular-nums">
                ۱۸:۰۰ تا ۲۰:۰۰
              </p>
            </div>
          </div>
        </section>
        <section id="m-teacher" className="bg-pale-green py-section-sm px-gutter-md">
          <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex items-center gap-gutter-md">
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrBMoXUvukUs7JCVPauNW1zpyXAV7OxSKnmBRXV7AZD2EcVB77kVaNrXVySKzm9goxTwdIbNxCLezMhSK9F3jL8qxNey6kateP2Uf07JxRknUypi1cD1e_iWL0L8IMvXc40VfDnXuYpoVo8TOqkltccCtwNqFY0BDqfCXmsdrAyX9VsyMufimYr3vZ1UpwOooC3Ug0UrG9nSoPElgsqhhiTM4-aJa8KQWz2dA3lJPGbCmY4aHW0s" alt="دکتر سارا محمدی" className="w-16 h-16 rounded-full object-cover shrink-0" />
            <div className="flex flex-col gap-1">
              <h2 className="font-title text-title-md text-navy">
                دکتر سارا محمدی
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                سرپرست طراحی محصول • ۱۲ سال تجربه
              </p>
              <Link to="/teachers/sara-mohammadi" className="font-label text-label-md text-jade-deep">
                مشاهده پروفایل مدرس
              </Link>
            </div>
          </div>
        </section>
        <section className="bg-warm-white py-section-sm px-gutter-md flex flex-col gap-gutter-md">
          <h2 data-design-text-token="headline-sm" className="font-headline text-headline-sm text-navy">
            گواهینامه معتبر
          </h2>
          <div className="bg-card-white border-2 border-navy rounded-md p-gutter-md flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between">
              <span className="font-title text-title-md text-navy">
                گواهینامه آکادمی نوین
              </span>
              {" "}
              <span className="material-symbols-outlined text-matte-gold">
                verified
              </span>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant">
              گواهینامه دوزبانه با کد استعلام آنلاین پس از تایید پروژه نهایی.
            </p>
          </div>
        </section>
        <section id="m-reviews" className="bg-pale-green py-section-sm px-gutter-md flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 data-design-text-token="headline-sm" className="font-headline text-headline-sm text-navy">
              دیدگاه دانشجویان
            </h2>
            <span className="font-label text-label-md text-navy tabular-nums">
              ۴.۹ ★ (۱۲۸)
            </span>
          </div>
          <article className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between">
              <span className="font-title text-title-md text-navy">
                نیما شریفی
              </span>
              {" "}
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                ۱۲ آذر ۱۴۰۵
              </span>
            </div>
            <p className="font-body text-body-md text-text-primary">
              ساختار فصل دیزاین‌سیستم و بازخوردهای منتور بسیار دقیق و کاربردی بود.
            </p>
          </article>
        </section>
        <section className="bg-warm-white py-section-sm px-gutter-md flex flex-col gap-gutter-md">
          <h2 data-design-text-token="headline-sm" className="font-headline text-headline-sm text-navy">
            پرسش‌های متداول
          </h2>
          <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex flex-col gap-gutter-xs">
            <h3 className="font-title text-title-md text-navy">
              آیا دسترسی به دوره همیشگی است؟
            </h3>
            <p className="font-body text-body-md text-text-primary">
              بله، پس از ثبت‌نام دسترسی نامحدود به ویدیوها و آپدیت‌ها خواهید داشت.
            </p>
          </div>
        </section>
        <section className="bg-pale-green py-section-sm px-gutter-md flex flex-col gap-gutter-md">
          <h2 data-design-text-token="headline-sm" className="font-headline text-headline-sm text-navy">
            دوره‌های مرتبط
          </h2>
          <article className="bg-card-white border border-border-subtle rounded-md overflow-hidden">
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrCQsHpXOYlKvBQbRvaLONYY-oyKHDdFtwElyhQsMHV0n4o1ZtriWX9xKFyJcMMWmvKIICJDkTPVkeD4HWTXFzyO7CslG5IOVOU2XFjaQ1CtsItbwN9JWeeC6nNUoMLDuXe-UAwZRfQRS89ur74on5oAHCgH5hHYLmTlze5_Y__9zN3AviY0N9aoG9d4Bkkr8jSIq_Ecja5v9JziuEdsSQ14ka4VsLikhO7wS-65vxIjj74B0BwAjtfaJ-KoD-x_" alt="مدیریت محصول" className="w-full h-36 object-cover" />
            <div className="p-gutter-md flex items-center justify-between">
              <div>
                <h3 className="font-title text-title-md text-navy">
                  مدیریت محصول از ایده تا رشد
                </h3>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  مریم حسینی
                </span>
              </div>
              <span className="font-title text-title-md text-navy tabular-nums">
                ۲,۶۰۰,۰۰۰
              </span>
            </div>
          </article>
        </section>
      </main>
      <footer className="bg-navy text-light-on-primary py-gutter-xl px-gutter-md flex flex-col gap-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <span className="w-8 h-8 rounded bg-jade-deep text-light-on-secondary flex items-center justify-center">
            <span className="material-symbols-outlined text-[18px]">
              school
            </span>
          </span>
          {" "}
          <span className="font-title text-title-md text-light-on-primary">
            آکادمی نوین
          </span>
        </div>
        <p className="font-label text-label-md text-pale-green">
          © ۱۴۰۵ آکادمی نوین. تمامی حقوق محفوظ است.
        </p>
      </footer>
      <div className="fixed bottom-0 inset-x-0 z-40 bg-card-white border-t border-border-subtle px-gutter-md py-3 flex items-center justify-between gap-gutter-md">
        <div className="flex flex-col">
          <span className="font-label text-label-md text-light-on-surface-variant line-through tabular-nums">
            ۳,۰۶۰,۰۰۰ تومان
          </span>
          {" "}
          <span className="font-title text-title-md text-navy tabular-nums">
            ۲,۴۵۰,۰۰۰ تومان
          </span>
        </div>
        <button type="button" className="px-gutter-lg py-2.5 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg shrink-0">
          ثبت‌نام در دوره
        </button>
      </div>
    </div>
  )
}
