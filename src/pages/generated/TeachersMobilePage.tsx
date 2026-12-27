import { Link } from 'react-router-dom'

export default function TeachersMobilePage() {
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
          <div className="flex items-center gap-gutter-sm">
            <button type="button" className="px-3 py-1.5 rounded bg-navy text-light-on-primary font-label text-label-md">
              ورود
            </button>
            {" "}
            <button type="button" aria-label="منو" className="w-9 h-9 rounded border border-border-subtle text-navy flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">
                menu
              </span>
            </button>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="bg-navy text-light-on-primary py-gutter-xl px-gutter-md flex flex-col gap-gutter-md">
          <h1 className="font-display text-display-lg-mobile text-light-on-primary">
            اساتید آکادمی نوین
          </h1>
          <p className="font-body text-body-md text-pale-green">
            با مدرسان باسابقه صنعت و دانشگاه آشنا شوید.
          </p>
          <label className="relative flex items-center w-full">
            <span className="sr-only font-label text-label-md">
              جست‌وجو
            </span>
            {" "}
            <span aria-hidden="true" className="absolute right-3.5 text-light-on-surface-variant inline-flex items-center">
              <span className="material-symbols-outlined text-[20px]">
                search
              </span>
            </span>
            {" "}
            <input type="search" placeholder="جست‌وجوی نام مدرس یا تخصص..." className="w-full rounded-md border border-border-subtle bg-card-white pr-10 pl-3 py-3 text-body-md text-text-primary" />
          </label>
        </section>
        <section className="bg-warm-white border-b border-border-subtle py-gutter-md px-gutter-md">
          <div className="flex gap-gutter-sm overflow-x-auto no-scrollbar">
            <button type="button" className="px-gutter-md py-2 rounded-full bg-navy text-light-on-primary font-label text-label-md whitespace-nowrap shrink-0">
              همه (۱۸)
            </button>
            {" "}
            <button type="button" className="px-gutter-md py-2 rounded-full bg-card-white border border-border-subtle text-navy font-label text-label-md whitespace-nowrap shrink-0">
              طراحی محصول
            </button>
            {" "}
            <button type="button" className="px-gutter-md py-2 rounded-full bg-card-white border border-border-subtle text-navy font-label text-label-md whitespace-nowrap shrink-0">
              برنامه‌نویسی
            </button>
            {" "}
            <button type="button" className="px-gutter-md py-2 rounded-full bg-card-white border border-border-subtle text-navy font-label text-label-md whitespace-nowrap shrink-0">
              علم داده
            </button>
          </div>
        </section>
        <section className="bg-warm-white py-section-sm px-gutter-md flex flex-col gap-gutter-md">
          <article className="bg-card-white border border-border-subtle rounded-md overflow-hidden">
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrBMoXUvukUs7JCVPauNW1zpyXAV7OxSKnmBRXV7AZD2EcVB77kVaNrXVySKzm9goxTwdIbNxCLezMhSK9F3jL8qxNey6kateP2Uf07JxRknUypi1cD1e_iWL0L8IMvXc40VfDnXuYpoVo8TOqkltccCtwNqFY0BDqfCXmsdrAyX9VsyMufimYr3vZ1UpwOooC3Ug0UrG9nSoPElgsqhhiTM4-aJa8KQWz2dA3lJPGbCmY4aHW0s" alt="دکتر سارا محمدی" className="w-full h-52 object-cover" />
            <div className="p-gutter-md flex flex-col gap-1">
              <span className="font-label text-label-md text-jade-deep">
                طراحی محصول و دیزاین‌سیستم
              </span>
              <h2 className="font-title text-title-md text-navy">
                دکتر سارا محمدی
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                ۹ دوره فعال • ۱۲ سال سابقه
              </p>
              <Link to="/teachers/sara-mohammadi" className="pt-gutter-sm mt-gutter-xs border-t border-border-subtle font-label text-label-lg text-navy">
                مشاهده پروفایل ←
              </Link>
            </div>
          </article>
          <article className="bg-card-white border border-border-subtle rounded-md overflow-hidden">
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrC4fq6q-z93-MI3iioJ4jaEv2KUSZl0Kb2LWlR-1DD4xTds5-tg1mg6WCCJkWx8DQDfnqIhes3IErar_wn_IlQuGUbILOyRdF9dUcdWfWv5x5RpY1X1hdabt9TMxp73hjPc1XB7CD2pc62_Hq_oeNa9UXR63N8wwfnDXkaPfRCTH5fQSVx29nEqJLmQ_WhRmuH9x2WcysRW3FIUUtn3AMO_PRCeQO7OMZzz9izkPi58U4jDTXSP" alt="امیرحسین کریمی" className="w-full h-52 object-cover" />
            <div className="p-gutter-md flex flex-col gap-1">
              <span className="font-label text-label-md text-jade-deep">
                معماری فرانت‌اند و ریکت
              </span>
              <h2 className="font-title text-title-md text-navy">
                امیرحسین کریمی
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                ۷ دوره فعال • ۱۰ سال سابقه
              </p>
              <Link to="/teachers/sara-mohammadi" className="pt-gutter-sm mt-gutter-xs border-t border-border-subtle font-label text-label-lg text-navy">
                مشاهده پروفایل ←
              </Link>
            </div>
          </article>
        </section>
        <section className="bg-pale-green py-section-sm px-gutter-md">
          <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex flex-col gap-gutter-md">
            <span className="self-start px-2.5 py-0.5 rounded-full bg-gold-tint text-navy font-label text-label-md">
              مدرس برگزیده ترم
            </span>
            <div className="flex items-center gap-gutter-md">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrBMoXUvukUs7JCVPauNW1zpyXAV7OxSKnmBRXV7AZD2EcVB77kVaNrXVySKzm9goxTwdIbNxCLezMhSK9F3jL8qxNey6kateP2Uf07JxRknUypi1cD1e_iWL0L8IMvXc40VfDnXuYpoVo8TOqkltccCtwNqFY0BDqfCXmsdrAyX9VsyMufimYr3vZ1UpwOooC3Ug0UrG9nSoPElgsqhhiTM4-aJa8KQWz2dA3lJPGbCmY4aHW0s" alt="دکتر سارا محمدی" className="w-16 h-16 rounded-full object-cover shrink-0" />
              <div>
                <h2 className="font-title text-title-md text-navy">
                  دکتر سارا محمدی
                </h2>
                <p className="font-label text-label-md text-jade-deep tabular-nums">
                  ۱,۸۴۰ دانشجو • ۴.۹ امتیاز
                </p>
              </div>
            </div>
            <Link to="/teachers/sara-mohammadi" className="w-full py-2.5 rounded bg-light-secondary text-light-on-secondary text-center font-label text-label-lg">
              مشاهده پروفایل
            </Link>
          </div>
        </section>
        <section className="bg-warm-white py-section-sm px-gutter-md">
          <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-sm text-navy">
              به جمع اساتید ما بپیوندید
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              تجربه خود را با دانش‌پذیران به اشتراک بگذارید.
            </p>
            <button type="button" className="w-full py-3 rounded bg-navy text-light-on-primary font-label text-label-lg">
              مدرس شوید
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
