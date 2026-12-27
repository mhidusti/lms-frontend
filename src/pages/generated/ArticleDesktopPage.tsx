import { Link } from 'react-router-dom'
import { AnnouncementBar, SiteFooter, SiteHeader } from '../../components/PublicChrome'

export default function ArticleDesktopPage() {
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
              <span className="material-symbols-outlined text-[16px]">
                chevron_left
              </span>
              {" "}
              <Link to="/blog" className="font-label text-label-md hover:underline">
                وبلاگ
              </Link>
              {" "}
              <span className="material-symbols-outlined text-[16px]">
                chevron_left
              </span>
              {" "}
              <span className="font-label text-label-md text-matte-gold">
                طراحی محصول
              </span>
            </nav>
            <div className="max-w-4xl flex flex-col gap-gutter-md">
              <h1 className="font-display text-display-lg text-light-on-primary text-balance">
                ساخت دیزاین سیستم مقیاس‌پذیر برای محصولات آموزشی فارسی
              </h1>
              <div className="flex items-center gap-gutter-lg text-pale-green">
                <div className="flex items-center gap-gutter-sm">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrBMoXUvukUs7JCVPauNW1zpyXAV7OxSKnmBRXV7AZD2EcVB77kVaNrXVySKzm9goxTwdIbNxCLezMhSK9F3jL8qxNey6kateP2Uf07JxRknUypi1cD1e_iWL0L8IMvXc40VfDnXuYpoVo8TOqkltccCtwNqFY0BDqfCXmsdrAyX9VsyMufimYr3vZ1UpwOooC3Ug0UrG9nSoPElgsqhhiTM4-aJa8KQWz2dA3lJPGbCmY4aHW0s" alt="دکتر سارا محمدی" className="w-9 h-9 rounded-full object-cover border border-light-on-primary/20" />
                  {" "}
                  <span className="font-label text-label-lg text-light-on-primary">
                    دکتر سارا محمدی
                  </span>
                </div>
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
                  زمان مطالعه: ۶ دقیقه
                </span>
              </div>
            </div>
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrDz7m5M-Jv7FdNhgNJOj_1x3x0wFTMu0Rbxi2CIEku53UlkceYl37tgRGe4GO5VferbsdxuI558YVoK3ZnP37ZW4mN1Tsqqz6uwdnBs8TVEbuNNDT69TDNoBLgG_Bg7pVQiVrI0_-nnwo-TNsPSAbcy71hKFZx5nVWxGKNFY-GYyGXpPrSiCr-LwNFY5UqeXlD77AgEznXMS2zriH9a50lflufl5pvypDLdQs96OH_ZviM4R00meA" alt="تصویر کاور مقاله" className="w-full h-96 object-cover rounded-lg border border-light-on-primary/20" />
          </div>
        </section>
        <section className="bg-warm-white py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg grid grid-cols-12 gap-gutter-xl items-start">
            <aside className="col-span-4 sticky top-24 bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="font-title text-title-md text-navy pb-gutter-sm border-b border-border-subtle">
                فهرست مطالب مقاله
              </h2>
              <nav className="flex flex-col gap-gutter-sm" aria-label="فهرست مقاله">
                <a href="#sec-1" className="font-label text-label-lg text-jade-deep bg-jade-tint px-3 py-2 rounded">
                  ۱. چالش‌های تایپوگرافی راست‌به‌چپ
                </a>
                {" "}
                <a href="#sec-2" className="font-label text-label-lg text-light-on-surface-variant hover:text-navy px-3 py-2 rounded">
                  ۲. معماری توکن‌های رنگ و کنتراست
                </a>
                {" "}
                <a href="#sec-3" className="font-label text-label-lg text-light-on-surface-variant hover:text-navy px-3 py-2 rounded">
                  ۳. استانداردسازی کارت‌ها و جدول‌ها
                </a>
                {" "}
                <a href="#sec-4" className="font-label text-label-lg text-light-on-surface-variant hover:text-navy px-3 py-2 rounded">
                  ۴. جمع‌بندی و چک‌لیست اجرا
                </a>
              </nav>
            </aside>
            <article className="col-span-8 flex flex-col gap-gutter-xl">
              <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-lg">
                <p className="font-body text-body-lg text-text-primary leading-relaxed">
                  طراحی یک پلتفرم یادگیری آنلاین زمانی موفق است که رابط کاربری در پس‌زمینه قرار بگیرد و تمام تمرکز فراگیر روی محتوای آموزشی باقی بماند. در محصولات فارسی، جهت راست‌به‌چپ و خوانایی اعداد نقشی تعیین‌کننده دارند.
                </p>
                <div id="sec-1" className="flex flex-col gap-gutter-sm">
                  <h2 className="font-headline text-headline-md text-navy">
                    ۱. چالش‌های تایپوگرافی راست‌به‌چپ
                  </h2>
                  <p className="font-body text-body-lg text-text-primary leading-relaxed">
                    انتخاب فونت وزیرمتن با وزن‌های منظم و استفاده از ارقام فارسی هم‌عرض باعث می‌شود جدول‌های زمان‌بندی کلاس، قیمت دوره‌ها و درصد پیشرفت در یک ستون تراز شوند.
                  </p>
                </div>
                <div id="sec-2" className="flex flex-col gap-gutter-sm">
                  <h2 className="font-headline text-headline-md text-navy">
                    ۲. معماری توکن‌های رنگ و کنتراست
                  </h2>
                  <p className="font-body text-body-lg text-text-primary leading-relaxed">
                    استفاده از پس‌زمینه‌های متناوب سفید گرم و سبز ملایم خستگی چشم را در مطالعه‌های طولانی کاهش می‌دهد و تفکیک بخش‌ها را بدون نیاز به خطوط سنگین ممکن می‌کند.
                  </p>
                </div>
                <blockquote className="bg-pale-green border-r-4 border-jade-deep p-gutter-lg rounded-l-md font-title text-title-md text-navy">
                  «بهترین سیستم طراحی، سیستمی است که طراحان را از تصمیم‌های تکراری رها کند تا زمان خود را صرف حل مسائل واقعی یادگیری کنند.»
                </blockquote>
                <div id="sec-3" className="flex flex-col gap-gutter-sm">
                  <h2 className="font-headline text-headline-md text-navy">
                    ۳. استانداردسازی کارت‌ها و جدول‌ها
                  </h2>
                  <p className="font-body text-body-lg text-text-primary leading-relaxed">
                    هر کارت دوره باید تنها اطلاعات ضروری تصمیم‌گیری یعنی عنوان، مدرس، مدت زمان و اقدام اصلی را نمایش دهد و جزئیات ثانویه را به صفحه جزئیات بسپارد.
                  </p>
                </div>
                <div className="pt-gutter-lg border-t border-border-subtle flex items-center justify-between gap-gutter-md">
                  <div className="flex items-center gap-gutter-sm flex-wrap">
                    <span className="px-3 py-1 rounded-full bg-pale-green text-navy font-label text-label-md">
                      دیزاین سیستم
                    </span>
                    {" "}
                    <span className="px-3 py-1 rounded-full bg-pale-green text-navy font-label text-label-md">
                      رابط کاربری
                    </span>
                    {" "}
                    <span className="px-3 py-1 rounded-full bg-pale-green text-navy font-label text-label-md">
                      آموزش آنلاین
                    </span>
                  </div>
                  <div className="flex items-center gap-gutter-sm">
                    <span className="font-label text-label-md text-light-on-surface-variant">
                      اشتراک‌گذاری:
                    </span>
                    {" "}
                    <button type="button" aria-label="کپی لینک" className="w-9 h-9 rounded-full border border-border-subtle text-navy hover:bg-pale-green flex items-center justify-center">
                      <span className="material-symbols-outlined text-[18px]">
                        link
                      </span>
                    </button>
                    {" "}
                    <button type="button" aria-label="اشتراک‌گذاری" className="w-9 h-9 rounded-full border border-border-subtle text-navy hover:bg-pale-green flex items-center justify-center">
                      <span className="material-symbols-outlined text-[18px]">
                        share
                      </span>
                    </button>
                  </div>
                </div>
              </div>
              <div className="bg-pale-green border border-border-subtle rounded-lg p-gutter-xl flex items-center justify-between gap-gutter-lg">
                <div className="flex items-center gap-gutter-md">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrBMoXUvukUs7JCVPauNW1zpyXAV7OxSKnmBRXV7AZD2EcVB77kVaNrXVySKzm9goxTwdIbNxCLezMhSK9F3jL8qxNey6kateP2Uf07JxRknUypi1cD1e_iWL0L8IMvXc40VfDnXuYpoVo8TOqkltccCtwNqFY0BDqfCXmsdrAyX9VsyMufimYr3vZ1UpwOooC3Ug0UrG9nSoPElgsqhhiTM4-aJa8KQWz2dA3lJPGbCmY4aHW0s" alt="دکتر سارا محمدی" className="w-16 h-16 rounded-full object-cover border border-border-subtle shrink-0" />
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-jade-deep">
                      نویسنده مقاله
                    </span>
                    <h3 className="font-title text-title-lg text-navy">
                      دکتر سارا محمدی
                    </h3>
                    <p className="font-body text-body-md text-text-primary">
                      مدیر طراحی محصول و مدرس دوره‌های تخصصی طراحی سیستم در آکادمی نوین.
                    </p>
                  </div>
                </div>
                <Link to="/teachers/sara-mohammadi" className="px-gutter-md py-2.5 rounded bg-navy text-light-on-primary font-label text-label-lg shrink-0">
                  پروفایل مدرس
                </Link>
              </div>
              <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-lg">
                <h2 className="font-headline text-headline-sm text-navy">
                  دیدگاه‌های خوانندگان (۲)
                </h2>
                <div className="flex flex-col gap-gutter-md">
                  <div className="p-gutter-md rounded-md bg-warm-white border border-border-subtle flex flex-col gap-gutter-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-title text-title-md text-navy">
                        مهسا رضایی
                      </span>
                      {" "}
                      <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                        ۱۹ آذر ۱۴۰۵
                      </span>
                    </div>
                    <p className="font-body text-body-md text-text-primary">
                      مقاله بسیار کاربردی بود، به‌خصوص بخش ترازبندی اعداد فارسی در جداول پیشرفت دانشجو.
                    </p>
                  </div>
                  <div className="p-gutter-md rounded-md bg-warm-white border border-border-subtle flex flex-col gap-gutter-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-title text-title-md text-navy">
                        علیرضا حسینی
                      </span>
                      {" "}
                      <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                        ۲۰ آذر ۱۴۰۵
                      </span>
                    </div>
                    <p className="font-body text-body-md text-text-primary">
                      آیا فایل نمونه توکن‌های رنگ در دوره طراحی سیستم نیز بررسی می‌شود؟
                    </p>
                  </div>
                </div>
                <form className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-border-subtle" onSubmit={(e) => e.preventDefault()}>
                  <label htmlFor="comment-input" className="font-label text-label-lg text-navy">
                    ثبت دیدگاه جدید
                  </label>
                  {" "}
                  <textarea id="comment-input" rows={3} placeholder="دیدگاه خود را بنویسید..." className="w-full rounded bg-warm-white border border-border-subtle font-body text-body-md p-3" />
                  {" "}
                  <button type="submit" className="self-end px-gutter-lg py-2.5 rounded bg-jade-deep text-light-on-secondary font-label text-label-lg">
                    ارسال دیدگاه
                  </button>
                </form>
              </div>
            </article>
          </div>
        </section>
        <section className="bg-pale-green py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-navy">
                مقالات مرتبط
              </h2>
              <Link to="/dashboard/announcements" className="font-label text-label-lg text-jade-deep hover:underline">
                مشاهده همه مقالات
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-gutter-lg">
              <article className="bg-card-white border border-border-subtle rounded-lg overflow-hidden">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrDOSd0CR1KpiE53qdpNUyps27wGejzz-rmfSyOZQ8Lj6gHfdG3M50cHylAF7_io-50k_GonSX5195GPcc4bp2xusEwCYzL7hkN-Lo7NFAR3-GMyd9t1zfsP8U0joIT4I0JsxrKugExhTYq-ug8d6YVfpBxwlSEH8a6b4S2IKDw2uOsNTd1skzRaPSvXkOMdIoJtSdQPI3_YlUMpR3e9oQxSUPHPr4e2rwS0yR-mLXfMNW4mIqfTgw" alt="بهینه‌سازی سرعت" className="w-full h-40 object-cover" />
                <div className="p-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-jade-deep">
                    برنامه‌نویسی
                  </span>
                  <h3 className="font-title text-title-md text-navy">
                    بهینه‌سازی سرعت بارگذاری در پلتفرم‌های آموزشی
                  </h3>
                </div>
              </article>
              <article className="bg-card-white border border-border-subtle rounded-lg overflow-hidden">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrD0eolmMmzObm8Fb4jQAGCw1xBQE3ARaQv9lbYYdCHY5rQXVEgi6Nw1NdrCuegCHhh6dzqMI-3iQr-K3A7_wvvYEJxphbGVzKmfBgCLGQOyrLQPQkf3MEkR-djKPLRE3-ms_woexF9SWXpWXMhNAoZwhT_Q7Dz__URRSBeSlli0jMZbR9X1BtxKnH_ICpaw6xmgQyZxaipJk9qD8it4IE9MNoo2ng2cF6fiwy02vMUKVBWKSUOmWxTtTbGelvHV8w" alt="هوش مصنوعی" className="w-full h-40 object-cover" />
                <div className="p-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-jade-deep">
                    هوش مصنوعی
                  </span>
                  <h3 className="font-title text-title-md text-navy">
                    ارزیابی خودکار تمرین‌های کدنویسی با مدل‌های زبانی
                  </h3>
                </div>
              </article>
              <article className="bg-card-white border border-border-subtle rounded-lg overflow-hidden">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrCZCcA-hlnIt0bHmYAwIhmYjv0HEr8lymxOaeGSwIJoVIUkSFz6qblZFWSCuZBMlCHxXUnvw64urZ-Z4PF8VGRr56v4nzI4l-AclbhvP-R2ppEmAohQGZDBzbz4nafIeiSRLgbiXi4DNKCNn3tZr0PKXQWjOj02eo5KSgC5ow_9_6C7KK1zIZhaPVqOnvlneZqSmUAgU_6IcPlmMdQIUC9Y3C0SPMwV076a6ByYHd8eY88ogj9flNUIg6oKkw" alt="روش تدریس" className="w-full h-40 object-cover" />
                <div className="p-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-jade-deep">
                    روش تدریس
                  </span>
                  <h3 className="font-title text-title-md text-navy">
                    ساختاردهی ۳۰ دقیقه اول کلاس آنلاین
                  </h3>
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
