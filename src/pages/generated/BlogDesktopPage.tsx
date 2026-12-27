import { Link } from 'react-router-dom'
import { AnnouncementBar, SiteFooter, SiteHeader } from '../../components/PublicChrome'

export default function BlogDesktopPage() {
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-screen flex flex-col">
      <AnnouncementBar />
      <SiteHeader />
      <main className="flex-1">
        <section className="bg-navy text-light-on-primary py-section-sm">
          <div className="max-w-[1200px] mx-auto px-gutter-lg grid grid-cols-12 gap-gutter-xl items-center">
            <div className="col-span-6 flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="px-3 py-1 rounded-full bg-matte-gold text-navy font-label text-label-md">
                  مقاله برگزیده
                </span>
                {" "}
                <span className="font-label text-label-md text-pale-green">
                  فناوری آموزش • ۲۲ آذر ۱۴۰۵
                </span>
              </div>
              <h1 className="font-display text-display-lg text-light-on-primary text-balance">
                چگونه کلاس آنلاین تعاملی نرخ ماندگاری دانش‌پذیران را دو برابر می‌کند؟
              </h1>
              <p className="font-body text-body-lg text-pale-green text-pretty">
                بررسی الگوهای طراحی آموزشی، آزمونک‌های میانی و گفتگوی زنده در دوره‌های تخصصی فارسی.
              </p>
              <div className="flex items-center justify-between pt-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrBMoXUvukUs7JCVPauNW1zpyXAV7OxSKnmBRXV7AZD2EcVB77kVaNrXVySKzm9goxTwdIbNxCLezMhSK9F3jL8qxNey6kateP2Uf07JxRknUypi1cD1e_iWL0L8IMvXc40VfDnXuYpoVo8TOqkltccCtwNqFY0BDqfCXmsdrAyX9VsyMufimYr3vZ1UpwOooC3Ug0UrG9nSoPElgsqhhiTM4-aJa8KQWz2dA3lJPGbCmY4aHW0s" alt="دکتر سارا محمدی" className="w-10 h-10 rounded-full object-cover border border-light-on-primary/20" />
                  <div>
                    <p className="font-label text-label-lg text-light-on-primary">
                      دکتر سارا محمدی
                    </p>
                    <p className="font-label text-label-md text-pale-green tabular-nums">
                      زمان مطالعه: ۸ دقیقه
                    </p>
                  </div>
                </div>
                <Link to="/blog/article" className="px-gutter-lg py-3 rounded bg-jade-deep text-light-on-secondary hover:bg-jade font-label text-label-lg flex items-center gap-gutter-xs">
                  <span>
                    مطالعه مقاله
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_back
                  </span>
                </Link>
              </div>
            </div>
            <div className="col-span-6">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrB5MsqHoysgaVh4QxBE2Hu2nuLFy98VMb_W7v6uUxjIw95cz97LHyGejaMy70ZdpMIl_RmEWIqJw2JXrqOaYgpW65T645ovmxKln1_rE4VvoAR6uaiu33HKBTAyTv92TlC_SKFZjfFlo7DrU3zd20lpW9_w_mwZU6hQgSr1hVRsqF0mM-xW7IACdNeNjYc5a-oX8-I8dl63XJ7W3uLNfF-rhFiwEz1KTkUYWeoyxsxoWLFMIzEVzf0Beu-JiA" alt="کلاس آنلاین تعاملی" className="w-full h-80 object-cover rounded-lg border border-light-on-primary/20" />
            </div>
          </div>
        </section>
        <section className="bg-warm-white py-gutter-xl border-b border-border-subtle">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex items-center justify-between gap-gutter-lg">
            <div className="flex items-center gap-gutter-sm overflow-x-auto">
              <button type="button" className="px-gutter-md py-2 rounded-full bg-navy text-light-on-primary font-label text-label-lg shrink-0">
                همه مطالب
              </button>
              {" "}
              <button type="button" className="px-gutter-md py-2 rounded-full bg-card-white border border-border-subtle text-text-primary hover:bg-pale-green font-label text-label-lg shrink-0">
                طراحی محصول
              </button>
              {" "}
              <button type="button" className="px-gutter-md py-2 rounded-full bg-card-white border border-border-subtle text-text-primary hover:bg-pale-green font-label text-label-lg shrink-0">
                برنامه‌نویسی
              </button>
              {" "}
              <button type="button" className="px-gutter-md py-2 rounded-full bg-card-white border border-border-subtle text-text-primary hover:bg-pale-green font-label text-label-lg shrink-0">
                هوش مصنوعی
              </button>
              {" "}
              <button type="button" className="px-gutter-md py-2 rounded-full bg-card-white border border-border-subtle text-text-primary hover:bg-pale-green font-label text-label-lg shrink-0">
                روش تدریس
              </button>
            </div>
            <div className="relative w-80 shrink-0">
              <span className="material-symbols-outlined text-[20px] text-light-on-surface-variant absolute right-3 top-1/2 -translate-y-1/2">
                search
              </span>
              {" "}
              <input type="search" placeholder="جست‌وجو در مقالات..." className="w-full pr-10 pl-4 py-2.5 rounded bg-card-white border border-border-subtle font-body text-body-md text-text-primary focus:border-jade-deep focus:ring-jade-deep" />
            </div>
          </div>
        </section>
        <section className="bg-pale-green py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg grid grid-cols-12 gap-gutter-xl items-start">
            <div className="col-span-8 flex flex-col gap-gutter-lg">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-headline-md text-navy">
                  تازه‌ترین مقالات
                </h2>
                <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                  ۲۴ مقاله منتشرشده
                </span>
              </div>
              <div className="grid grid-cols-2 gap-gutter-lg items-stretch">
                <article className="bg-card-white border border-border-subtle rounded-lg overflow-hidden flex flex-col h-full">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrDz7m5M-Jv7FdNhgNJOj_1x3x0wFTMu0Rbxi2CIEku53UlkceYl37tgRGe4GO5VferbsdxuI558YVoK3ZnP37ZW4mN1Tsqqz6uwdnBs8TVEbuNNDT69TDNoBLgG_Bg7pVQiVrI0_-nnwo-TNsPSAbcy71hKFZx5nVWxGKNFY-GYyGXpPrSiCr-LwNFY5UqeXlD77AgEznXMS2zriH9a50lflufl5pvypDLdQs96OH_ZviM4R00meA" alt="اصول طراحی سیستم در فیگما" className="w-full h-44 object-cover" />
                  <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                    <div className="flex flex-col gap-gutter-sm">
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-0.5 rounded-full bg-jade-tint text-jade-deep font-label text-label-md">
                          طراحی محصول
                        </span>
                        {" "}
                        <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                          ۱۸ آذر ۱۴۰۵
                        </span>
                      </div>
                      <h3 className="font-title text-title-lg text-navy">
                        ساخت دیزاین سیستم مقیاس‌پذیر برای محصولات فارسی
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        نکات کلیدی درباره تایپوگرافی راست‌به‌چپ، اعداد فارسی و سلسله‌مراتب رنگ.
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-gutter-sm border-t border-border-subtle">
                      <span className="font-label text-label-md text-text-primary">
                        دکتر سارا محمدی
                      </span>
                      {" "}
                      <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                        ۶ دقیقه مطالعه
                      </span>
                    </div>
                  </div>
                </article>
                <article className="bg-card-white border border-border-subtle rounded-lg overflow-hidden flex flex-col h-full">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrD0eolmMmzObm8Fb4jQAGCw1xBQE3ARaQv9lbYYdCHY5rQXVEgi6Nw1NdrCuegCHhh6dzqMI-3iQr-K3A7_wvvYEJxphbGVzKmfBgCLGQOyrLQPQkf3MEkR-djKPLRE3-ms_woexF9SWXpWXMhNAoZwhT_Q7Dz__URRSBeSlli0jMZbR9X1BtxKnH_ICpaw6xmgQyZxaipJk9qD8it4IE9MNoo2ng2cF6fiwy02vMUKVBWKSUOmWxTtTbGelvHV8w" alt="هوش مصنوعی در آموزش" className="w-full h-44 object-cover" />
                  <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                    <div className="flex flex-col gap-gutter-sm">
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-0.5 rounded-full bg-jade-tint text-jade-deep font-label text-label-md">
                          هوش مصنوعی
                        </span>
                        {" "}
                        <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                          ۱۵ آذر ۱۴۰۵
                        </span>
                      </div>
                      <h3 className="font-title text-title-lg text-navy">
                        کاربرد مدل‌های زبانی در ارزیابی تمرین‌های کدنویسی
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        چگونه بازخورد خودکار و دقیق سرعت یادگیری برنامه‌نویسان تازه‌کار را بالا می‌برد.
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-gutter-sm border-t border-border-subtle">
                      <span className="font-label text-label-md text-text-primary">
                        امیرحسین کریمی
                      </span>
                      {" "}
                      <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                        ۹ دقیقه مطالعه
                      </span>
                    </div>
                  </div>
                </article>
                <article className="bg-card-white border border-border-subtle rounded-lg overflow-hidden flex flex-col h-full">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrDOSd0CR1KpiE53qdpNUyps27wGejzz-rmfSyOZQ8Lj6gHfdG3M50cHylAF7_io-50k_GonSX5195GPcc4bp2xusEwCYzL7hkN-Lo7NFAR3-GMyd9t1zfsP8U0joIT4I0JsxrKugExhTYq-ug8d6YVfpBxwlSEH8a6b4S2IKDw2uOsNTd1skzRaPSvXkOMdIoJtSdQPI3_YlUMpR3e9oQxSUPHPr4e2rwS0yR-mLXfMNW4mIqfTgw" alt="معماری فرانت‌اند" className="w-full h-44 object-cover" />
                  <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                    <div className="flex flex-col gap-gutter-sm">
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-0.5 rounded-full bg-jade-tint text-jade-deep font-label text-label-md">
                          برنامه‌نویسی
                        </span>
                        {" "}
                        <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                          ۱۲ آذر ۱۴۰۵
                        </span>
                      </div>
                      <h3 className="font-title text-title-lg text-navy">
                        بهینه‌سازی سرعت بارگذاری در اپلیکیشن‌های آموزشی
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        راهنمای عملی برای کاهش حجم باندل و پخش روان ویدیوهای درسی در اینترنت محدود.
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-gutter-sm border-t border-border-subtle">
                      <span className="font-label text-label-md text-text-primary">
                        کیانوش راد
                      </span>
                      {" "}
                      <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                        ۷ دقیقه مطالعه
                      </span>
                    </div>
                  </div>
                </article>
                <article className="bg-card-white border border-border-subtle rounded-lg overflow-hidden flex flex-col h-full">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrCZCcA-hlnIt0bHmYAwIhmYjv0HEr8lymxOaeGSwIJoVIUkSFz6qblZFWSCuZBMlCHxXUnvw64urZ-Z4PF8VGRr56v4nzI4l-AclbhvP-R2ppEmAohQGZDBzbz4nafIeiSRLgbiXi4DNKCNn3tZr0PKXQWjOj02eo5KSgC5ow_9_6C7KK1zIZhaPVqOnvlneZqSmUAgU_6IcPlmMdQIUC9Y3C0SPMwV076a6ByYHd8eY88ogj9flNUIg6oKkw" alt="روش تدریس آنلاین" className="w-full h-44 object-cover" />
                  <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                    <div className="flex flex-col gap-gutter-sm">
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-0.5 rounded-full bg-jade-tint text-jade-deep font-label text-label-md">
                          روش تدریس
                        </span>
                        {" "}
                        <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                          ۹ آذر ۱۴۰۵
                        </span>
                      </div>
                      <h3 className="font-title text-title-lg text-navy">
                        ساختاردهی ۳۰ دقیقه اول کلاس آنلاین برای جلب مشارکت
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        تکنیک‌های کاربردی مدرسان برتر برای تبدیل شنونده منفعل به فراگیر فعال.
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-gutter-sm border-t border-border-subtle">
                      <span className="font-label text-label-md text-text-primary">
                        مریم شریفی
                      </span>
                      {" "}
                      <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                        ۵ دقیقه مطالعه
                      </span>
                    </div>
                  </div>
                </article>
              </div>
              <nav aria-label="صفحه‌بندی مقالات" className="flex items-center justify-center gap-gutter-sm pt-gutter-md">
                <button type="button" className="px-3 py-2 rounded bg-card-white border border-border-subtle text-light-on-surface-variant hover:bg-warm-white font-label text-label-lg">
                  قبلی
                </button>
                {" "}
                <button type="button" className="w-10 h-10 rounded bg-navy text-light-on-primary font-label text-label-lg tabular-nums">
                  ۱
                </button>
                {" "}
                <button type="button" className="w-10 h-10 rounded bg-card-white border border-border-subtle text-navy hover:bg-warm-white font-label text-label-lg tabular-nums">
                  ۲
                </button>
                {" "}
                <button type="button" className="w-10 h-10 rounded bg-card-white border border-border-subtle text-navy hover:bg-warm-white font-label text-label-lg tabular-nums">
                  ۳
                </button>
                {" "}
                <button type="button" className="px-3 py-2 rounded bg-card-white border border-border-subtle text-navy hover:bg-warm-white font-label text-label-lg">
                  بعدی
                </button>
              </nav>
            </div>
            <aside className="col-span-4 bg-card-white border border-border-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex items-center gap-gutter-sm pb-gutter-sm border-b border-border-subtle">
                <span className="material-symbols-outlined text-[22px] text-matte-gold">
                  trending_up
                </span>
                <h2 className="font-headline text-headline-sm text-navy">
                  پربازدیدترین مقالات
                </h2>
              </div>
              <ol className="flex flex-col gap-gutter-md">
                <li className="flex items-start gap-gutter-sm pb-gutter-md border-b border-border-subtle">
                  <span className="w-7 h-7 rounded bg-pale-green text-navy font-title text-title-md flex items-center justify-center shrink-0 tabular-nums">
                    ۱
                  </span>
                  {" "}
                  <a href="#" className="flex flex-col gap-1 hover:text-jade-deep" onClick={(e) => e.preventDefault()}>
                    <span className="font-title text-title-md text-navy">
                      نقشه راه یادگیری پایتون و علم داده در سال ۱۴۰۵
                    </span>
                    {" "}
                    <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                      ۱۲,۴۰۰ بازدید
                    </span>
                  </a>
                </li>
                <li className="flex items-start gap-gutter-sm pb-gutter-md border-b border-border-subtle">
                  <span className="w-7 h-7 rounded bg-pale-green text-navy font-title text-title-md flex items-center justify-center shrink-0 tabular-nums">
                    ۲
                  </span>
                  {" "}
                  <a href="#" className="flex flex-col gap-1 hover:text-jade-deep" onClick={(e) => e.preventDefault()}>
                    <span className="font-title text-title-md text-navy">
                      چک‌لیست راه‌اندازی مدرسه آنلاین برای مدیران آموزشی
                    </span>
                    {" "}
                    <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                      ۹,۸۵۰ بازدید
                    </span>
                  </a>
                </li>
                <li className="flex items-start gap-gutter-sm pb-gutter-md border-b border-border-subtle">
                  <span className="w-7 h-7 rounded bg-pale-green text-navy font-title text-title-md flex items-center justify-center shrink-0 tabular-nums">
                    ۳
                  </span>
                  {" "}
                  <a href="#" className="flex flex-col gap-1 hover:text-jade-deep" onClick={(e) => e.preventDefault()}>
                    <span className="font-title text-title-md text-navy">
                      تفاوت آزمون تشریحی و تستی هوشمند در ارزیابی مهارت
                    </span>
                    {" "}
                    <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                      ۷,۳۲۰ بازدید
                    </span>
                  </a>
                </li>
                <li className="flex items-start gap-gutter-sm">
                  <span className="w-7 h-7 rounded bg-pale-green text-navy font-title text-title-md flex items-center justify-center shrink-0 tabular-nums">
                    ۴
                  </span>
                  {" "}
                  <a href="#" className="flex flex-col gap-1 hover:text-jade-deep" onClick={(e) => e.preventDefault()}>
                    <span className="font-title text-title-md text-navy">
                      اصول طراحی پورتفولیو برای طراحان محصول تازه‌کار
                    </span>
                    {" "}
                    <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                      ۶,۱۹۰ بازدید
                    </span>
                  </a>
                </li>
              </ol>
            </aside>
          </div>
        </section>
        <section className="bg-warm-white py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg">
            <div className="bg-navy text-light-on-primary rounded-lg p-gutter-xl flex items-center justify-between gap-gutter-xl">
              <div className="flex flex-col gap-gutter-xs max-w-xl">
                <h2 className="font-headline text-headline-md text-light-on-primary">
                  عضویت در خبرنامه هفتگی آکادمی نوین
                </h2>
                <p className="font-body text-body-lg text-pale-green text-balance">
                  خلاصه بهترین مقالات آموزشی، معرفی دوره‌های جدید و رویدادهای رایگان را هر هفته دریافت کنید.
                </p>
              </div>
              <form className="flex items-center gap-gutter-sm shrink-0" onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="ایمیل خود را وارد کنید..." className="w-72 px-4 py-3 rounded bg-card-white text-text-primary border border-border-subtle font-body text-body-md" />
                {" "}
                <button type="submit" className="px-gutter-lg py-3 rounded bg-jade-deep text-light-on-secondary hover:bg-jade font-label text-label-lg shrink-0">
                  عضویت در خبرنامه
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
