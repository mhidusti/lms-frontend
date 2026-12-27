import { Link } from 'react-router-dom'
import { runInline, useLegacyScript } from '../../lib/legacy'
import { AnnouncementBar, SiteFooter, SiteHeader } from '../../components/PublicChrome'

const SCRIPT = "function filterTeachers(field, btn) {\n      document.querySelectorAll('.ttab').forEach(function(b) {\n        b.className = 'ttab px-gutter-md py-2 rounded-full bg-card-white border border-border-subtle text-navy hover:border-jade font-label text-label-lg whitespace-nowrap';\n      });\n      btn.className = 'ttab px-gutter-md py-2 rounded-full bg-navy text-light-on-primary font-label text-label-lg whitespace-nowrap';\n      document.querySelectorAll('.teacher-card').forEach(function(card) {\n        card.hidden = field !== 'all' && card.getAttribute('data-field') !== field;\n      });\n    }"

export default function TeachersDesktopPage() {
  useLegacyScript(SCRIPT)
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-screen flex flex-col">
      <AnnouncementBar />
      <SiteHeader />
      <main className="flex-1">
        <section className="bg-navy text-light-on-primary py-section-sm">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
            <nav aria-label="مسیر صفحه" className="flex items-center gap-gutter-sm text-pale-green">
              <Link to="/" className="font-label text-label-md hover:underline">
                خانه
              </Link>
              {" "}
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                chevron_left
              </span>
              {" "}
              <span className="font-label text-label-md text-matte-gold">
                اساتید آکادمی
              </span>
            </nav>
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <h1 className="font-display text-display-lg text-light-on-primary">
                اساتید و مدرسان آکادمی نوین
              </h1>
              <p className="font-body text-body-lg text-pale-green">
                با متخصصان و مدرسان باسابقه صنعت و دانشگاه که تجربه واقعی پروژه‌ها را به کلاس می‌آورند آشنا شوید.
              </p>
            </div>
            <div className="max-w-xl w-full">
              <label className="relative flex items-center w-full">
                <span className="sr-only font-label text-label-md">
                  جست‌وجوی مدرس
                </span>
                {" "}
                <span aria-hidden="true" className="absolute right-4 text-light-on-surface-variant inline-flex items-center">
                  <span className="material-symbols-outlined text-[22px]">
                    search
                  </span>
                </span>
                {" "}
                <input type="search" placeholder="جست‌وجوی نام مدرس یا تخصص (مثلاً: سارا محمدی، فیگما، پایتون)..." className="w-full rounded-md border border-border-subtle bg-card-white pr-12 pl-4 py-3.5 text-body-lg text-text-primary placeholder:text-light-on-surface-variant focus:border-jade focus:ring-jade" />
              </label>
            </div>
          </div>
        </section>
        <section className="bg-warm-white border-b border-border-subtle py-gutter-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex items-center gap-gutter-sm overflow-x-auto" role="tablist" aria-label="فیلتر تخصصی اساتید">
            <button type="button" onClick={(e) => runInline("filterTeachers('all', this)", e)} className="ttab px-gutter-md py-2 rounded-full bg-navy text-light-on-primary font-label text-label-lg whitespace-nowrap">
              همه حوزه‌ها (۱۸)
            </button>
            {" "}
            <button type="button" onClick={(e) => runInline("filterTeachers('design', this)", e)} className="ttab px-gutter-md py-2 rounded-full bg-card-white border border-border-subtle text-navy hover:border-jade font-label text-label-lg whitespace-nowrap">
              طراحی محصول
            </button>
            {" "}
            <button type="button" onClick={(e) => runInline("filterTeachers('dev', this)", e)} className="ttab px-gutter-md py-2 rounded-full bg-card-white border border-border-subtle text-navy hover:border-jade font-label text-label-lg whitespace-nowrap">
              برنامه‌نویسی وب
            </button>
            {" "}
            <button type="button" onClick={(e) => runInline("filterTeachers('data', this)", e)} className="ttab px-gutter-md py-2 rounded-full bg-card-white border border-border-subtle text-navy hover:border-jade font-label text-label-lg whitespace-nowrap">
              علم داده و هوش مصنوعی
            </button>
            {" "}
            <button type="button" onClick={(e) => runInline("filterTeachers('product', this)", e)} className="ttab px-gutter-md py-2 rounded-full bg-card-white border border-border-subtle text-navy hover:border-jade font-label text-label-lg whitespace-nowrap">
              مدیریت محصول
            </button>
          </div>
        </section>
        <section id="teachers-grid" className="bg-warm-white py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg grid grid-cols-3 gap-gutter-lg items-stretch">
            <article className="teacher-card bg-card-white border border-border-subtle rounded-md overflow-hidden flex flex-col h-full" data-field="design">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrBMoXUvukUs7JCVPauNW1zpyXAV7OxSKnmBRXV7AZD2EcVB77kVaNrXVySKzm9goxTwdIbNxCLezMhSK9F3jL8qxNey6kateP2Uf07JxRknUypi1cD1e_iWL0L8IMvXc40VfDnXuYpoVo8TOqkltccCtwNqFY0BDqfCXmsdrAyX9VsyMufimYr3vZ1UpwOooC3Ug0UrG9nSoPElgsqhhiTM4-aJa8KQWz2dA3lJPGbCmY4aHW0s" alt="دکتر سارا محمدی" className="w-full h-64 object-cover" />
              <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                <span className="font-label text-label-md text-jade-deep">
                  طراحی محصول و دیزاین‌سیستم
                </span>
                <h2 className="font-title text-title-lg text-navy">
                  دکتر سارا محمدی
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                  ۹ دوره فعال • ۱۲ سال سابقه تدریس
                </p>
                <Link to="/teachers/sara-mohammadi" className="mt-auto pt-gutter-md border-t border-border-subtle inline-flex items-center justify-between font-label text-label-lg text-navy hover:text-jade-deep">
                  <span>
                    مشاهده پروفایل
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_back
                  </span>
                </Link>
              </div>
            </article>
            <article className="teacher-card bg-card-white border border-border-subtle rounded-md overflow-hidden flex flex-col h-full" data-field="dev">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrC4fq6q-z93-MI3iioJ4jaEv2KUSZl0Kb2LWlR-1DD4xTds5-tg1mg6WCCJkWx8DQDfnqIhes3IErar_wn_IlQuGUbILOyRdF9dUcdWfWv5x5RpY1X1hdabt9TMxp73hjPc1XB7CD2pc62_Hq_oeNa9UXR63N8wwfnDXkaPfRCTH5fQSVx29nEqJLmQ_WhRmuH9x2WcysRW3FIUUtn3AMO_PRCeQO7OMZzz9izkPi58U4jDTXSP" alt="امیرحسین کریمی" className="w-full h-64 object-cover" />
              <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                <span className="font-label text-label-md text-jade-deep">
                  معماری فرانت‌اند و ریکت
                </span>
                <h2 className="font-title text-title-lg text-navy">
                  امیرحسین کریمی
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                  ۷ دوره فعال • ۱۰ سال سابقه تدریس
                </p>
                <Link to="/teachers/sara-mohammadi" className="mt-auto pt-gutter-md border-t border-border-subtle inline-flex items-center justify-between font-label text-label-lg text-navy hover:text-jade-deep">
                  <span>
                    مشاهده پروفایل
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_back
                  </span>
                </Link>
              </div>
            </article>
            <article className="teacher-card bg-card-white border border-border-subtle rounded-md overflow-hidden flex flex-col h-full" data-field="product">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrAEc85XfWOBhPgFNyJBqczlioMeL5hCEvrVmmEMkPh6FfHYDIfDUT8IHw6NcLDvSCzgsA4fWQb_QdnmTTsGBYd7P0xqQP_smQTTSwIMlfsy4yIhqPafKQwTM2mpd0AJgj8eYi-ldEZp0Lzj7VLabKWhLmzqFeFUdYCqMT8muJeSjhIuXuQAbtvfj50fAqFWIJGG8v0E0-_gOANDV7P1An1ibv_236chqDioB49hY-6YvASE4W6t2llZ" alt="مریم حسینی" className="w-full h-64 object-cover" />
              <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                <span className="font-label text-label-md text-jade-deep">
                  مدیریت محصول و پژوهش کاربر
                </span>
                <h2 className="font-title text-title-lg text-navy">
                  مریم حسینی
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                  ۶ دوره فعال • ۸ سال سابقه تدریس
                </p>
                <Link to="/teachers/sara-mohammadi" className="mt-auto pt-gutter-md border-t border-border-subtle inline-flex items-center justify-between font-label text-label-lg text-navy hover:text-jade-deep">
                  <span>
                    مشاهده پروفایل
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_back
                  </span>
                </Link>
              </div>
            </article>
            <article className="teacher-card bg-card-white border border-border-subtle rounded-md overflow-hidden flex flex-col h-full" data-field="data">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrBWIjD9uMbZLF-3ziZ_Jv_MNtzHEp8YtyZHHIe8eGWxxIXMRtY-2m-O93VwHG-Br3DYcFOhuSJbmKw9ZesG0kzoVxAtu0mkUM4QDzmZ28Dgawa3IaBsnKGBTnoIbumiljna1wKwNf3fRfeHwL9Xk5ynOb9JYAtTnlqGWibyDxyOlmKyG4ySErBXj_Q_rUVOm_vqUch5Ddqnw2mWCcJLVsnBbVef-9Mzop1Rm81xI8-RVRA0RtqY2n8bol2C" alt="کیانوش بهرامی" className="w-full h-64 object-cover" />
              <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                <span className="font-label text-label-md text-jade-deep">
                  علم داده و یادگیری ماشین
                </span>
                <h2 className="font-title text-title-lg text-navy">
                  کیانوش بهرامی
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                  ۵ دوره فعال • ۹ سال سابقه تدریس
                </p>
                <Link to="/teachers/sara-mohammadi" className="mt-auto pt-gutter-md border-t border-border-subtle inline-flex items-center justify-between font-label text-label-lg text-navy hover:text-jade-deep">
                  <span>
                    مشاهده پروفایل
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_back
                  </span>
                </Link>
              </div>
            </article>
            <article className="teacher-card bg-card-white border border-border-subtle rounded-md overflow-hidden flex flex-col h-full" data-field="dev">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrAgyp2XM5Imz754XdMrL9B74ijRQIay-LAU9D7CwCIacubagISoYsxsIUXNY-u6dJPEheGKRALP7EoYW8RnkbLjvVJpfTlIFD0-sYK6l1HqUYJ9zS0rjejvnRqqoq-vNQHtkxIHMq2qagh0RaY-sM1IPf_Hy6C5t9gJ9mIAPdHqqGCOW-oRVDsSEuJyEjNIGl1qygUHYk2e0SdICA2jp5zkr1Zd3p5VsG83Emb7X0_DzOHNfFqHb4nkiA" alt="مهندس نرگس فرهادی" className="w-full h-64 object-cover" />
              <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                <span className="font-label text-label-md text-jade-deep">
                  مهندسی نرم‌افزار و بک‌اند
                </span>
                <h2 className="font-title text-title-lg text-navy">
                  مهندس نرگس فرهادی
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                  ۴ دوره فعال • ۷ سال سابقه تدریس
                </p>
                <Link to="/teachers/sara-mohammadi" className="mt-auto pt-gutter-md border-t border-border-subtle inline-flex items-center justify-between font-label text-label-lg text-navy hover:text-jade-deep">
                  <span>
                    مشاهده پروفایل
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_back
                  </span>
                </Link>
              </div>
            </article>
            <article className="teacher-card bg-card-white border border-border-subtle rounded-md overflow-hidden flex flex-col h-full" data-field="data">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrD0JMOCKqqTgPSjwP0vNxwtMAtJmz2r5_d_6o47ROv1nzZ54S7WBcW4CsKfR7znaXi870maFhit-KcT4kaTjCYoQ4Y6hUyV9qrOhmzV3IiwsEZaiHhAf3Ws7kegkwJDRgGbyV6IHio3vZD9uMijLlFWIMQ6zokXyFhbIah4LHFtDZEJnBulMlBrG59wPrjLQ77EzuoKHpcHSux_vJxfpiRLE6GCR8Q0Td9dluZbONbnjhoM03Bx" alt="دکتر رضا علوی" className="w-full h-64 object-cover" />
              <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                <span className="font-label text-label-md text-jade-deep">
                  هوش مصنوعی و الگوریتم
                </span>
                <h2 className="font-title text-title-lg text-navy">
                  دکتر رضا علوی
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                  ۸ دوره فعال • ۱۵ سال سابقه تدریس
                </p>
                <Link to="/teachers/sara-mohammadi" className="mt-auto pt-gutter-md border-t border-border-subtle inline-flex items-center justify-between font-label text-label-lg text-navy hover:text-jade-deep">
                  <span>
                    مشاهده پروفایل
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_back
                  </span>
                </Link>
              </div>
            </article>
          </div>
        </section>
        <section className="bg-pale-green py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg">
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-xl grid grid-cols-12 gap-gutter-xl items-center">
              <div className="col-span-4">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrBMoXUvukUs7JCVPauNW1zpyXAV7OxSKnmBRXV7AZD2EcVB77kVaNrXVySKzm9goxTwdIbNxCLezMhSK9F3jL8qxNey6kateP2Uf07JxRknUypi1cD1e_iWL0L8IMvXc40VfDnXuYpoVo8TOqkltccCtwNqFY0BDqfCXmsdrAyX9VsyMufimYr3vZ1UpwOooC3Ug0UrG9nSoPElgsqhhiTM4-aJa8KQWz2dA3lJPGbCmY4aHW0s" alt="دکتر سارا محمدی" className="w-full h-72 object-cover rounded-md border border-border-subtle" />
              </div>
              <div className="col-span-8 flex flex-col gap-gutter-md items-start">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-tint text-navy font-label text-label-md">
                  <span className="w-2 h-2 rounded-full bg-matte-gold"></span>
                  {" "}
                  مدرس برگزیده ترم پاییز ۱۴۰۵
                </span>
                <h2 className="font-headline text-headline-lg text-navy">
                  دکتر سارا محمدی — سرپرست طراحی محصول
                </h2>
                <p className="font-body text-body-lg text-text-primary">
                  بیش از ۱۲ سال تجربه در طراحی سیستم‌های مالی و آموزشی؛ تمرکز بر آموزش پروژه‌محور، منتورینگ مستقیم و آماده‌سازی دانشجویان برای مصاحبه‌های تخصصی.
                </p>
                <div className="flex items-center gap-gutter-lg pt-gutter-xs font-label text-label-lg text-jade-deep tabular-nums">
                  <span>
                    ۹ دوره منتشرشده
                  </span>
                  {" "}
                  <span>
                    •
                  </span>
                  {" "}
                  <span>
                    ۱,۸۴۰ دانش‌پذیر
                  </span>
                  {" "}
                  <span>
                    •
                  </span>
                  {" "}
                  <span>
                    امتیاز ۴.۹ از ۵
                  </span>
                </div>
                <Link to="/teachers/sara-mohammadi" className="inline-flex items-center gap-gutter-sm px-gutter-xl py-3 rounded bg-light-secondary text-light-on-secondary hover:bg-navy transition-colors font-label text-label-lg">
                  <span>
                    مشاهده پروفایل و دوره‌ها
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_back
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section id="become-teacher" className="bg-warm-white py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg">
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-xl flex items-center justify-between gap-gutter-xl">
              <div className="flex flex-col gap-gutter-sm max-w-xl">
                <h2 className="font-headline text-headline-md text-navy">
                  تجربه خود را با هزاران دانش‌پذیر به اشتراک بگذارید
                </h2>
                <p className="font-body text-body-lg text-light-on-surface-variant">
                  اگر در حوزه تخصصی خود سابقه تدریس یا اجرای پروژه‌های واقعی دارید، به جمع اساتید آکادمی نوین بپیوندید.
                </p>
              </div>
              <button type="button" className="px-gutter-xl py-3.5 rounded bg-navy text-light-on-primary hover:bg-jade-deep transition-colors font-label text-label-lg shrink-0">
                مدرس شوید
              </button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
