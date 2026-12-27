import { Link, useNavigate } from 'react-router-dom'

export default function TeacherProfileMobilePage() {
  const navigate = useNavigate()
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
          <div className="flex items-center gap-gutter-md">
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrBMoXUvukUs7JCVPauNW1zpyXAV7OxSKnmBRXV7AZD2EcVB77kVaNrXVySKzm9goxTwdIbNxCLezMhSK9F3jL8qxNey6kateP2Uf07JxRknUypi1cD1e_iWL0L8IMvXc40VfDnXuYpoVo8TOqkltccCtwNqFY0BDqfCXmsdrAyX9VsyMufimYr3vZ1UpwOooC3Ug0UrG9nSoPElgsqhhiTM4-aJa8KQWz2dA3lJPGbCmY4aHW0s" alt="دکتر سارا محمدی" className="w-20 h-20 rounded-full object-cover border-2 border-matte-gold shrink-0" />
            <div className="flex flex-col gap-1">
              <h1 className="font-display text-display-lg-mobile text-light-on-primary">
                دکتر سارا محمدی
              </h1>
              <p className="font-body text-body-md text-pale-green">
                سرپرست طراحی محصول • ۱۲ سال سابقه
              </p>
            </div>
          </div>
          <button type="button" className="w-full py-3 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg" onClick={() => navigate("/contact")}>
            ارسال پیام به مدرس
          </button>
        </section>
        <section className="bg-warm-white py-section-sm px-gutter-md flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-sm text-navy">
            درباره مدرس
          </h2>
          <p className="font-body text-body-md text-text-primary">
            هدایت تیم‌های طراحی محصول و آموزش پروژه‌محور دیزاین‌سیستم در فیگما.
          </p>
        </section>
        <section className="bg-pale-green py-section-sm px-gutter-md flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-sm text-navy">
            سوابق حرفه‌ای
          </h2>
          <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md">
            <span className="font-label text-label-md text-jade-deep tabular-nums">
              ۱۳۹۸ تاکنون
            </span>
            <h3 className="font-title text-title-md text-navy">
              سرپرست طراحی محصول — گروه نوین
            </h3>
          </div>
          <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md">
            <span className="font-label text-label-md text-jade-deep tabular-nums">
              ۱۳۹۲
            </span>
            <h3 className="font-title text-title-md text-navy">
              دکتری تعامل انسان و رایانه
            </h3>
          </div>
        </section>
        <section className="bg-warm-white py-section-sm px-gutter-md flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm text-navy">
            دوره‌های مدرس (۹)
          </h2>
          <article className="bg-card-white border border-border-subtle rounded-md overflow-hidden">
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrDz7m5M-Jv7FdNhgNJOj_1x3x0wFTMu0Rbxi2CIEku53UlkceYl37tgRGe4GO5VferbsdxuI558YVoK3ZnP37ZW4mN1Tsqqz6uwdnBs8TVEbuNNDT69TDNoBLgG_Bg7pVQiVrI0_-nnwo-TNsPSAbcy71hKFZx5nVWxGKNFY-GYyGXpPrSiCr-LwNFY5UqeXlD77AgEznXMS2zriH9a50lflufl5pvypDLdQs96OH_ZviM4R00meA" alt="اصول طراحی رابط کاربری" className="w-full h-36 object-cover" />
            <div className="p-gutter-md flex items-center justify-between">
              <h3 className="font-title text-title-md text-navy">
                اصول طراحی رابط کاربری
              </h3>
              <span className="font-title text-title-md text-navy tabular-nums">
                ۲,۴۵۰,۰۰۰
              </span>
            </div>
          </article>
        </section>
        <section className="bg-pale-green py-section-sm px-gutter-md flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-sm text-navy">
            کلاس‌های پیش‌رو
          </h2>
          <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex items-center justify-between">
            <div>
              <span className="font-label text-label-md text-jade-deep tabular-nums">
                ۱۸ آذر ۱۴۰۵
              </span>
              <h3 className="font-title text-title-md text-navy">
                کارگاه توکن‌های طراحی
              </h3>
            </div>
            <button type="button" className="px-3 py-1.5 rounded bg-light-secondary text-light-on-secondary font-label text-label-md">
              رزرو
            </button>
          </div>
        </section>
        <section className="bg-warm-white py-section-sm px-gutter-md flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-sm text-navy">
            دیدگاه دانشجویان
          </h2>
          <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md">
            <span className="font-title text-title-md text-navy">
              نیما شریفی
            </span>
            <p className="font-body text-body-md text-text-primary mt-1">
              تسلط بالا به مباحث عملی و بازخوردهای دقیق روی پروژه.
            </p>
          </div>
        </section>
        <section className="bg-pale-green py-section-sm px-gutter-md flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-sm text-navy">
            اساتید هم‌حوزه
          </h2>
          <a href="#" className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex items-center gap-gutter-md" onClick={(e) => e.preventDefault()}>
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrAEc85XfWOBhPgFNyJBqczlioMeL5hCEvrVmmEMkPh6FfHYDIfDUT8IHw6NcLDvSCzgsA4fWQb_QdnmTTsGBYd7P0xqQP_smQTTSwIMlfsy4yIhqPafKQwTM2mpd0AJgj8eYi-ldEZp0Lzj7VLabKWhLmzqFeFUdYCqMT8muJeSjhIuXuQAbtvfj50fAqFWIJGG8v0E0-_gOANDV7P1An1ibv_236chqDioB49hY-6YvASE4W6t2llZ" alt="مریم حسینی" className="w-12 h-12 rounded-full object-cover" />
            <div>
              <h3 className="font-title text-title-md text-navy">
                مریم حسینی
              </h3>
              <span className="font-body text-body-md text-light-on-surface-variant">
                پژوهش تجربه کاربری
              </span>
            </div>
          </a>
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
