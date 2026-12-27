import { Link, useNavigate } from 'react-router-dom'

export default function ProductDesignCategoryMobilePage() {
  const navigate = useNavigate()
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
            <span className="font-label text-label-md text-matte-gold">
              طراحی محصول
            </span>
          </nav>
          <h1 data-design-text-token="display-lg-mobile" className="font-display text-display-lg-mobile text-light-on-primary">
            طراحی محصول و تجربه کاربری
          </h1>
          <p data-design-text-token="body-md" className="font-body text-body-md text-pale-green">
            از تفکر طراحی و پژوهش کاربر تا ساخت دیزاین‌سیستم‌های مقیاس‌پذیر.
          </p>
          <div className="inline-flex items-center gap-gutter-sm self-start px-3 py-1.5 rounded bg-light-on-primary/10 border border-light-on-primary/20 font-label text-label-md tabular-nums">
            ۲۸ دوره تخصصی • ۱۲ مدرس فعال
          </div>
        </section>
        <section className="bg-warm-white py-section-sm px-gutter-md flex flex-col gap-gutter-md">
          <h2 data-design-text-token="headline-sm" className="font-headline text-headline-sm text-navy">
            زیرشاخه‌ها
          </h2>
          <div className="grid grid-cols-2 gap-gutter-sm">
            <a href="#mobile-all-courses" className="bg-card-white rounded-md border border-border-subtle p-gutter-md flex flex-col gap-gutter-xs">
              <span className="material-symbols-outlined text-[22px] text-jade-deep">
                design_services
              </span>
              <h3 className="font-title text-title-md text-navy">
                رابط کاربری (UI)
              </h3>
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                ۱۰ دوره
              </span>
            </a>
            {" "}
            <a href="#mobile-all-courses" className="bg-card-white rounded-md border border-border-subtle p-gutter-md flex flex-col gap-gutter-xs">
              <span className="material-symbols-outlined text-[22px] text-jade-deep">
                person_search
              </span>
              <h3 className="font-title text-title-md text-navy">
                پژوهش UX
              </h3>
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                ۷ دوره
              </span>
            </a>
            {" "}
            <a href="#mobile-all-courses" className="bg-card-white rounded-md border border-border-subtle p-gutter-md flex flex-col gap-gutter-xs">
              <span className="material-symbols-outlined text-[22px] text-jade-deep">
                widgets
              </span>
              <h3 className="font-title text-title-md text-navy">
                دیزاین‌سیستم
              </h3>
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                ۵ دوره
              </span>
            </a>
            {" "}
            <a href="#mobile-all-courses" className="bg-card-white rounded-md border border-border-subtle p-gutter-md flex flex-col gap-gutter-xs">
              <span className="material-symbols-outlined text-[22px] text-jade-deep">
                animation
              </span>
              <h3 className="font-title text-title-md text-navy">
                نمونه‌سازی
              </h3>
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                ۶ دوره
              </span>
            </a>
          </div>
        </section>
        <section className="bg-pale-green py-section-sm px-gutter-md flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 data-design-text-token="headline-sm" className="font-headline text-headline-sm text-navy">
              دوره‌های پرطرفدار
            </h2>
            <a href="#mobile-all-courses" className="font-label text-label-md text-jade-deep">
              مشاهده همه
            </a>
          </div>
          <article className="bg-card-white rounded-md border border-border-subtle overflow-hidden">
            <div className="relative h-40 bg-pale-green">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrDz7m5M-Jv7FdNhgNJOj_1x3x0wFTMu0Rbxi2CIEku53UlkceYl37tgRGe4GO5VferbsdxuI558YVoK3ZnP37ZW4mN1Tsqqz6uwdnBs8TVEbuNNDT69TDNoBLgG_Bg7pVQiVrI0_-nnwo-TNsPSAbcy71hKFZx5nVWxGKNFY-GYyGXpPrSiCr-LwNFY5UqeXlD77AgEznXMS2zriH9a50lflufl5pvypDLdQs96OH_ZviM4R00meA" alt="اصول طراحی رابط کاربری و دیزاین‌سیستم" className="w-full h-full object-cover" />
              {" "}
              <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-gold-tint text-navy font-label text-label-md">
                پرفروش‌ترین
              </span>
            </div>
            <div className="p-gutter-md flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-navy">
                اصول طراحی رابط کاربری و دیزاین‌سیستم
              </h3>
              <span className="font-body text-body-md text-light-on-surface-variant">
                دکتر سارا محمدی • ۲۴ جلسه
              </span>
              <div className="flex items-center justify-between pt-gutter-sm border-t border-border-subtle">
                <span className="font-title text-title-md text-navy tabular-nums">
                  ۲,۴۵۰,۰۰۰ تومان
                </span>
                {" "}
                <span className="font-label text-label-md text-navy tabular-nums">
                  ۴.۹ ★
                </span>
              </div>
            </div>
          </article>
        </section>
        <section id="mobile-all-courses" className="bg-warm-white py-section-sm px-gutter-md flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 data-design-text-token="headline-sm" className="font-headline text-headline-sm text-navy">
              همه دوره‌ها (۲۸)
            </h2>
            <select aria-label="فیلتر سطح" className="rounded border border-border-subtle bg-card-white px-2.5 py-1.5 font-label text-label-md text-navy">
              <option>
                همه سطوح
              </option>
              <option>
                مقدماتی
              </option>
              <option>
                متوسط
              </option>
            </select>
          </div>
          <article className="bg-card-white rounded-md border border-border-subtle p-gutter-md flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-jade-deep">
              مقدماتی
            </span>
            <h3 className="font-title text-title-md text-navy">
              مبانی طراحی تجربه کاربری برای تازه‌کارها
            </h3>
            <div className="flex items-center justify-between text-light-on-surface-variant pt-gutter-xs">
              <span className="font-body text-body-md">
                دکتر سارا محمدی
              </span>
              {" "}
              <span className="font-title text-title-md text-navy tabular-nums">
                ۱,۴۵۰,۰۰۰ تومان
              </span>
            </div>
          </article>
          <nav aria-label="صفحه‌بندی" className="flex items-center justify-center gap-gutter-xs pt-gutter-sm">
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
          </nav>
        </section>
        <section className="bg-pale-green py-section-sm px-gutter-md flex flex-col gap-gutter-md">
          <h2 data-design-text-token="headline-sm" className="font-headline text-headline-sm text-navy">
            اساتید این حوزه
          </h2>
          <div className="flex flex-col gap-gutter-sm">
            <article className="bg-card-white rounded-md border border-border-subtle p-gutter-md flex items-center gap-gutter-md">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrBMoXUvukUs7JCVPauNW1zpyXAV7OxSKnmBRXV7AZD2EcVB77kVaNrXVySKzm9goxTwdIbNxCLezMhSK9F3jL8qxNey6kateP2Uf07JxRknUypi1cD1e_iWL0L8IMvXc40VfDnXuYpoVo8TOqkltccCtwNqFY0BDqfCXmsdrAyX9VsyMufimYr3vZ1UpwOooC3Ug0UrG9nSoPElgsqhhiTM4-aJa8KQWz2dA3lJPGbCmY4aHW0s" alt="دکتر سارا محمدی" className="w-16 h-16 rounded-full object-cover shrink-0" />
              <div>
                <h3 className="font-title text-title-md text-navy">
                  دکتر سارا محمدی
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  سرپرست طراحی محصول • ۹ دوره
                </p>
              </div>
            </article>
            <article className="bg-card-white rounded-md border border-border-subtle p-gutter-md flex items-center gap-gutter-md">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrAEc85XfWOBhPgFNyJBqczlioMeL5hCEvrVmmEMkPh6FfHYDIfDUT8IHw6NcLDvSCzgsA4fWQb_QdnmTTsGBYd7P0xqQP_smQTTSwIMlfsy4yIhqPafKQwTM2mpd0AJgj8eYi-ldEZp0Lzj7VLabKWhLmzqFeFUdYCqMT8muJeSjhIuXuQAbtvfj50fAqFWIJGG8v0E0-_gOANDV7P1An1ibv_236chqDioB49hY-6YvASE4W6t2llZ" alt="مریم حسینی" className="w-16 h-16 rounded-full object-cover shrink-0" />
              <div>
                <h3 className="font-title text-title-md text-navy">
                  مریم حسینی
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  پژوهشگر ارشد UX • ۶ دوره
                </p>
              </div>
            </article>
          </div>
        </section>
        <section className="bg-warm-white py-section-sm px-gutter-md">
          <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-md">
            <h2 data-design-text-token="headline-sm" className="font-headline text-headline-sm text-navy">
              آماده شروع یادگیری هستید؟
            </h2>
            <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant">
              یک جلسه مشاوره رایگان برای انتخاب مسیر طراحی محصول رزرو کنید.
            </p>
            <button type="button" className="w-full py-3 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg" onClick={() => navigate("/contact")}>
              رزرو مشاوره رایگان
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
          <span className="font-title text-title-md text-light-on-primary">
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
    </div>
  )
}
