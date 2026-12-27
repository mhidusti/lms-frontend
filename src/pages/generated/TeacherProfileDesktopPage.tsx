import { Link, useNavigate } from 'react-router-dom'
import { AnnouncementBar, SiteFooter, SiteHeader } from '../../components/PublicChrome'

export default function TeacherProfileDesktopPage() {
  const navigate = useNavigate()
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
              <Link to="/teachers" className="font-label text-label-md hover:underline">
                اساتید
              </Link>
              {" "}
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                chevron_left
              </span>
              {" "}
              <span className="font-label text-label-md text-matte-gold">
                دکتر سارا محمدی
              </span>
            </nav>
            <div className="flex items-center justify-between gap-gutter-xl">
              <div className="flex items-center gap-gutter-lg">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrBMoXUvukUs7JCVPauNW1zpyXAV7OxSKnmBRXV7AZD2EcVB77kVaNrXVySKzm9goxTwdIbNxCLezMhSK9F3jL8qxNey6kateP2Uf07JxRknUypi1cD1e_iWL0L8IMvXc40VfDnXuYpoVo8TOqkltccCtwNqFY0BDqfCXmsdrAyX9VsyMufimYr3vZ1UpwOooC3Ug0UrG9nSoPElgsqhhiTM4-aJa8KQWz2dA3lJPGbCmY4aHW0s" alt="دکتر سارا محمدی" className="w-28 h-28 rounded-full object-cover border-2 border-matte-gold shrink-0" />
                <div className="flex flex-col gap-gutter-xs">
                  <h1 className="font-display text-display-lg text-light-on-primary">
                    دکتر سارا محمدی
                  </h1>
                  <p className="font-body text-body-lg text-pale-green">
                    سرپرست طراحی محصول و معمار دیزاین‌سیستم • ۱۲ سال سابقه تدریس و صنعت
                  </p>
                  <div className="flex items-center gap-gutter-md font-label text-label-md text-pale-green tabular-nums pt-1">
                    <span>
                      ۹ دوره تخصصی
                    </span>
                    {" "}
                    <span>
                      •
                    </span>
                    {" "}
                    <span>
                      ۱,۸۴۰ دانشجو
                    </span>
                    {" "}
                    <span>
                      •
                    </span>
                    {" "}
                    <span className="text-matte-gold">
                      امتیاز ۴.۹ از ۵
                    </span>
                  </div>
                </div>
              </div>
              <button type="button" className="inline-flex items-center gap-gutter-sm px-gutter-xl py-3.5 rounded bg-light-secondary text-light-on-secondary hover:bg-card-white hover:text-navy transition-colors font-label text-label-lg shrink-0" onClick={() => navigate("/contact")}>
                <span className="material-symbols-outlined text-[20px]">
                  mail
                </span>
                {" "}
                <span>
                  ارسال پیام به مدرس
                </span>
              </button>
            </div>
          </div>
        </section>
        <section className="bg-warm-white py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg grid grid-cols-12 gap-gutter-xl">
            <div className="col-span-7 flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-navy">
                درباره مدرس و رویکرد آموزشی
              </h2>
              <p className="font-body text-body-lg text-text-primary">
                دکتر سارا محمدی طی ۱۲ سال گذشته هدایت تیم‌های طراحی محصول در پلتفرم‌های مالی و آموزشی را بر عهده داشته است. در کلاس‌های ایشان، تمرکز اصلی بر حل مسائل واقعی کسب‌وکار، نقد منظم پروژه‌ها و یادگیری اصولی دیزاین‌سیستم است.
              </p>
            </div>
            <div className="col-span-5 bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-navy">
                روش تدریس در کلاس‌ها
              </h3>
              <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-text-primary">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-jade-deep">
                    check_circle
                  </span>
                  <span>
                    کارگاه‌های هفتگی حل مسئله روی فایل فیگما
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-jade-deep">
                    check_circle
                  </span>
                  <span>
                    بازخورد فردی ویدیویی روی تمرین‌های دانشجویان
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px] text-jade-deep">
                    check_circle
                  </span>
                  <span>
                    آماده‌سازی پورتفولیو برای مصاحبه شغلی
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section className="bg-pale-green py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-headline-md text-navy">
              سوابق تحصیلی و حرفه‌ای
            </h2>
            <div className="grid grid-cols-3 gap-gutter-lg">
              <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-jade-deep tabular-nums">
                  ۱۳۹۸ تاکنون
                </span>
                <h3 className="font-title text-title-md text-navy">
                  سرپرست طراحی محصول — گروه فناوری نوین
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  معماری دیزاین‌سیستم و رهبری تیم طراحی ۱۵ نفره.
                </p>
              </div>
              <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-jade-deep tabular-nums">
                  ۱۳۹۳ – ۱۳۹۸
                </span>
                <h3 className="font-title text-title-md text-navy">
                  طراح ارشد تجربه کاربری — پلتفرم پرداخت
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  طراحی جریان‌های پرداخت و پژوهش کاربردپذیری.
                </p>
              </div>
              <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-jade-deep tabular-nums">
                  ۱۳۹۲
                </span>
                <h3 className="font-title text-title-md text-navy">
                  دکتری تعامل انسان و رایانه — دانشگاه تهران
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  پژوهش تخصصی در دسترس‌پذیری و تایپوگرافی فارسی وب.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section id="teacher-courses" className="bg-warm-white py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-navy">
                دوره‌های دکتر سارا محمدی (۹)
              </h2>
              <Link to="/dashboard/announcements" className="font-label text-label-lg text-jade-deep hover:underline">
                مشاهده همه دوره‌ها
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-gutter-lg items-stretch">
              <article className="bg-card-white border border-border-subtle rounded-md overflow-hidden flex flex-col h-full">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrDz7m5M-Jv7FdNhgNJOj_1x3x0wFTMu0Rbxi2CIEku53UlkceYl37tgRGe4GO5VferbsdxuI558YVoK3ZnP37ZW4mN1Tsqqz6uwdnBs8TVEbuNNDT69TDNoBLgG_Bg7pVQiVrI0_-nnwo-TNsPSAbcy71hKFZx5nVWxGKNFY-GYyGXpPrSiCr-LwNFY5UqeXlD77AgEznXMS2zriH9a50lflufl5pvypDLdQs96OH_ZviM4R00meA" alt="اصول طراحی رابط کاربری و دیزاین‌سیستم" className="w-full h-44 object-cover" />
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                  <span className="font-label text-label-md text-jade-deep">
                    طراحی محصول
                  </span>
                  <h3 className="font-title text-title-md text-navy">
                    اصول طراحی رابط کاربری و دیزاین‌سیستم
                  </h3>
                  <div className="flex items-center justify-between pt-gutter-sm border-t border-border-subtle mt-auto">
                    <span className="font-title text-title-md text-navy tabular-nums">
                      ۲,۴۵۰,۰۰۰ تومان
                    </span>
                    {" "}
                    <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                      ۲۴ جلسه
                    </span>
                  </div>
                </div>
              </article>
              <article className="bg-card-white border border-border-subtle rounded-md overflow-hidden flex flex-col h-full">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrCQsHpXOYlKvBQbRvaLONYY-oyKHDdFtwElyhQsMHV0n4o1ZtriWX9xKFyJcMMWmvKIICJDkTPVkeD4HWTXFzyO7CslG5IOVOU2XFjaQ1CtsItbwN9JWeeC6nNUoMLDuXe-UAwZRfQRS89ur74on5oAHCgH5hHYLmTlze5_Y__9zN3AviY0N9aoG9d4Bkkr8jSIq_Ecja5v9JziuEdsSQ14ka4VsLikhO7wS-65vxIjj74B0BwAjtfaJ-KoD-x_" alt="مبانی طراحی تجربه کاربری" className="w-full h-44 object-cover" />
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                  <span className="font-label text-label-md text-jade-deep">
                    پژوهش UX
                  </span>
                  <h3 className="font-title text-title-md text-navy">
                    مبانی طراحی تجربه کاربری برای تازه‌کارها
                  </h3>
                  <div className="flex items-center justify-between pt-gutter-sm border-t border-border-subtle mt-auto">
                    <span className="font-title text-title-md text-navy tabular-nums">
                      ۱,۴۵۰,۰۰۰ تومان
                    </span>
                    {" "}
                    <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                      ۱۴ جلسه
                    </span>
                  </div>
                </div>
              </article>
              <article className="bg-card-white border border-border-subtle rounded-md overflow-hidden flex flex-col h-full">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrAc9roB5bQpu9pObrmT8hymD5M5BUeX8ZlangYs9VDIeGVu0MzxYwnKBXpwBF16gz1_Q_oioEmKdMRJe0cbgTTd8kHMuSi1Id20hw4SAB9z5isxe7OhGO6EoInoU8Huv62V7tgPh3rc5nPWQqg2zRI1h3hjfWjZzOxXOkEqz4y0AxliFEt6_k72xRLkeuhrOJjz2Tfhvsb8OivNf3K_K8KA0MyvDWfb9LdlhcmXTxzR2Yx-Qfd5tNCvMyJce5GjY16KaVY" alt="نمونه‌سازی تعاملی در فیگما" className="w-full h-44 object-cover" />
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                  <span className="font-label text-label-md text-jade-deep">
                    فیگما
                  </span>
                  <h3 className="font-title text-title-md text-navy">
                    نمونه‌سازی تعاملی و متغیرها در فیگما
                  </h3>
                  <div className="flex items-center justify-between pt-gutter-sm border-t border-border-subtle mt-auto">
                    <span className="font-title text-title-md text-navy tabular-nums">
                      ۱,۷۵۰,۰۰۰ تومان
                    </span>
                    {" "}
                    <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                      ۱۶ جلسه
                    </span>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="bg-pale-green py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-headline-md text-navy">
              کلاس‌های زنده پیش‌رو
            </h2>
            <div className="grid grid-cols-2 gap-gutter-lg">
              <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex items-center justify-between">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-jade-deep tabular-nums">
                    ۱۸ آذر ۱۴۰۵ • ساعت ۱۸:۰۰
                  </span>
                  <h3 className="font-title text-title-md text-navy">
                    کارگاه زنده طراحی توکن‌های رنگ و تایپوگرافی
                  </h3>
                </div>
                <button type="button" className="px-gutter-md py-2 rounded bg-light-secondary text-light-on-secondary font-label text-label-md shrink-0" onClick={() => navigate("/register/1")}>
                  رزرو صندلی
                </button>
              </div>
              <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex items-center justify-between">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-jade-deep tabular-nums">
                    ۲۵ آذر ۱۴۰۵ • ساعت ۱۹:۰۰
                  </span>
                  <h3 className="font-title text-title-md text-navy">
                    نقد و بررسی پورتفولیو دانشجویان ترم پاییز
                  </h3>
                </div>
                <button type="button" className="px-gutter-md py-2 rounded bg-light-secondary text-light-on-secondary font-label text-label-md shrink-0" onClick={() => navigate("/register/1")}>
                  رزرو صندلی
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-warm-white py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-headline-md text-navy">
              دیدگاه دانشجویان درباره مدرس
            </h2>
            <div className="grid grid-cols-2 gap-gutter-lg">
              <article className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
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
                  بیان دقیق، تسلط بالا به مباحث عملی و حوصله در پاسخ‌گویی به سوالات دانشجویان از ویژگی‌های برجسته کلاس‌های دکتر محمدی است.
                </p>
              </article>
              <article className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between">
                  <span className="font-title text-title-md text-navy">
                    الهام کاظمی
                  </span>
                  {" "}
                  <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                    ۵ آذر ۱۴۰۵
                  </span>
                </div>
                <p className="font-body text-body-md text-text-primary">
                  بازخوردهایی که روی پروژه نهایی گرفتم باعث شد در اولین مصاحبه کاری خودم به عنوان طراح محصول پذیرفته شوم.
                </p>
              </article>
            </div>
          </div>
        </section>
        <section className="bg-pale-green py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-navy">
                اساتید هم‌حوزه
              </h2>
              <Link to="/dashboard/announcements" className="font-label text-label-lg text-jade-deep hover:underline">
                مشاهده همه اساتید
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-gutter-lg">
              <a href="#" className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex items-center gap-gutter-md hover:border-jade" onClick={(e) => e.preventDefault()}>
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrAEc85XfWOBhPgFNyJBqczlioMeL5hCEvrVmmEMkPh6FfHYDIfDUT8IHw6NcLDvSCzgsA4fWQb_QdnmTTsGBYd7P0xqQP_smQTTSwIMlfsy4yIhqPafKQwTM2mpd0AJgj8eYi-ldEZp0Lzj7VLabKWhLmzqFeFUdYCqMT8muJeSjhIuXuQAbtvfj50fAqFWIJGG8v0E0-_gOANDV7P1An1ibv_236chqDioB49hY-6YvASE4W6t2llZ" alt="مریم حسینی" className="w-16 h-16 rounded-full object-cover shrink-0" />
                <div>
                  <h3 className="font-title text-title-md text-navy">
                    مریم حسینی
                  </h3>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    پژوهش تجربه کاربری
                  </span>
                </div>
              </a>
              {" "}
              <a href="#" className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex items-center gap-gutter-md hover:border-jade" onClick={(e) => e.preventDefault()}>
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrC4fq6q-z93-MI3iioJ4jaEv2KUSZl0Kb2LWlR-1DD4xTds5-tg1mg6WCCJkWx8DQDfnqIhes3IErar_wn_IlQuGUbILOyRdF9dUcdWfWv5x5RpY1X1hdabt9TMxp73hjPc1XB7CD2pc62_Hq_oeNa9UXR63N8wwfnDXkaPfRCTH5fQSVx29nEqJLmQ_WhRmuH9x2WcysRW3FIUUtn3AMO_PRCeQO7OMZzz9izkPi58U4jDTXSP" alt="امیرحسین کریمی" className="w-16 h-16 rounded-full object-cover shrink-0" />
                <div>
                  <h3 className="font-title text-title-md text-navy">
                    امیرحسین کریمی
                  </h3>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    معماری فرانت‌اند
                  </span>
                </div>
              </a>
              {" "}
              <a href="#" className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex items-center gap-gutter-md hover:border-jade" onClick={(e) => e.preventDefault()}>
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrAgyp2XM5Imz754XdMrL9B74ijRQIay-LAU9D7CwCIacubagISoYsxsIUXNY-u6dJPEheGKRALP7EoYW8RnkbLjvVJpfTlIFD0-sYK6l1HqUYJ9zS0rjejvnRqqoq-vNQHtkxIHMq2qagh0RaY-sM1IPf_Hy6C5t9gJ9mIAPdHqqGCOW-oRVDsSEuJyEjNIGl1qygUHYk2e0SdICA2jp5zkr1Zd3p5VsG83Emb7X0_DzOHNfFqHb4nkiA" alt="مهندس نرگس فرهادی" className="w-16 h-16 rounded-full object-cover shrink-0" />
                <div>
                  <h3 className="font-title text-title-md text-navy">
                    مهندس نرگس فرهادی
                  </h3>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    مهندسی نرم‌افزار
                  </span>
                </div>
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
