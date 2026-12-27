import { Link } from 'react-router-dom'

export default function ArticleMobilePage() {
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
          <span className="font-label text-label-md text-matte-gold">
            وبلاگ / طراحی محصول
          </span>
          <h1 className="font-display text-display-lg-mobile text-light-on-primary">
            ساخت دیزاین سیستم مقیاس‌پذیر برای محصولات فارسی
          </h1>
          <div className="flex items-center gap-gutter-sm text-pale-green">
            <span className="font-label text-label-md">
              دکتر سارا محمدی
            </span>
            {" "}
            <span>
              •
            </span>
            {" "}
            <span className="font-label text-label-md tabular-nums">
              ۱۸ آذر ۱۴۰۵
            </span>
            {" "}
            <span>
              •
            </span>
            {" "}
            <span className="font-label text-label-md tabular-nums">
              ۶ دقیقه
            </span>
          </div>
          <img src="https://lh3.googleusercontent.com/aida/ALJJyrDz7m5M-Jv7FdNhgNJOj_1x3x0wFTMu0Rbxi2CIEku53UlkceYl37tgRGe4GO5VferbsdxuI558YVoK3ZnP37ZW4mN1Tsqqz6uwdnBs8TVEbuNNDT69TDNoBLgG_Bg7pVQiVrI0_-nnwo-TNsPSAbcy71hKFZx5nVWxGKNFY-GYyGXpPrSiCr-LwNFY5UqeXlD77AgEznXMS2zriH9a50lflufl5pvypDLdQs96OH_ZviM4R00meA" alt="کاور مقاله" className="w-full h-44 object-cover rounded-md" />
        </section>
        <section className="bg-warm-white py-section-sm px-gutter-md flex flex-col gap-gutter-md">
          <details className="bg-card-white border border-border-subtle rounded-md p-gutter-md">
            <summary className="font-title text-title-md text-navy cursor-pointer">
              فهرست مطالب مقاله
            </summary>
            <div className="flex flex-col gap-2 pt-3 font-body text-body-md text-jade-deep">
              <a href="#" onClick={(e) => e.preventDefault()}>
                ۱. چالش‌های تایپوگرافی راست‌به‌چپ
              </a>
              {" "}
              <a href="#" onClick={(e) => e.preventDefault()}>
                ۲. معماری توکن‌های رنگ و کنتراست
              </a>
              {" "}
              <a href="#" onClick={(e) => e.preventDefault()}>
                ۳. استانداردسازی کارت‌ها و جدول‌ها
              </a>
            </div>
          </details>
          <article className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex flex-col gap-gutter-md">
            <p className="font-body text-body-md text-text-primary leading-relaxed">
              طراحی یک پلتفرم یادگیری آنلاین زمانی موفق است که رابط کاربری در پس‌زمینه قرار بگیرد و تمرکز روی محتوا بماند.
            </p>
            <h2 className="font-title text-title-lg text-navy">
              ۱. چالش‌های تایپوگرافی راست‌به‌چپ
            </h2>
            <p className="font-body text-body-md text-text-primary leading-relaxed">
              انتخاب فونت وزیرمتن و ارقام هم‌عرض باعث تراز دقیق جدول‌ها و قیمت‌ها می‌شود.
            </p>
            <div className="flex items-center gap-gutter-sm pt-2 border-t border-border-subtle">
              <span className="px-2.5 py-1 rounded-full bg-pale-green text-navy font-label text-label-md">
                دیزاین سیستم
              </span>
              {" "}
              <span className="px-2.5 py-1 rounded-full bg-pale-green text-navy font-label text-label-md">
                رابط کاربری
              </span>
            </div>
          </article>
          <div className="bg-pale-green border border-border-subtle rounded-md p-gutter-md flex items-center gap-gutter-sm">
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrBMoXUvukUs7JCVPauNW1zpyXAV7OxSKnmBRXV7AZD2EcVB77kVaNrXVySKzm9goxTwdIbNxCLezMhSK9F3jL8qxNey6kateP2Uf07JxRknUypi1cD1e_iWL0L8IMvXc40VfDnXuYpoVo8TOqkltccCtwNqFY0BDqfCXmsdrAyX9VsyMufimYr3vZ1UpwOooC3Ug0UrG9nSoPElgsqhhiTM4-aJa8KQWz2dA3lJPGbCmY4aHW0s" alt="دکتر سارا محمدی" className="w-12 h-12 rounded-full object-cover shrink-0" />
            <div>
              <h3 className="font-title text-title-md text-navy">
                دکتر سارا محمدی
              </h3>
              <p className="font-label text-label-md text-light-on-surface-variant">
                مدیر طراحی محصول آکادمی نوین
              </p>
            </div>
          </div>
          <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex flex-col gap-gutter-sm">
            <h2 className="font-title text-title-md text-navy">
              دیدگاه‌ها (۲)
            </h2>
            <p className="font-body text-body-md text-text-primary bg-warm-white p-3 rounded">
              مهسا رضایی: مقاله بسیار کاربردی بود.
            </p>
            <textarea rows={2} placeholder="دیدگاه خود را بنویسید..." className="w-full rounded bg-warm-white border border-border-subtle font-body text-body-md p-2.5" />
            {" "}
            <button type="button" className="w-full py-2.5 rounded bg-jade-deep text-light-on-secondary font-label text-label-lg">
              ارسال دیدگاه
            </button>
          </div>
        </section>
        <section className="bg-pale-green py-section-sm px-gutter-md flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-sm text-navy">
            مقالات مرتبط
          </h2>
          <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md">
            <span className="font-label text-label-md text-jade-deep">
              برنامه‌نویسی
            </span>
            <h3 className="font-title text-title-md text-navy">
              بهینه‌سازی سرعت بارگذاری در پلتفرم‌های آموزشی
            </h3>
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
