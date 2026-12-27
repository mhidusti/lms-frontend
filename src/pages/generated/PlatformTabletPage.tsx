import { Link } from 'react-router-dom'

export default function PlatformTabletPage() {
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-screen flex flex-col">
      <div className="bg-jade-deep text-light-on-secondary py-2 px-gutter-lg text-center">
        <p className="font-label text-label-md">
          تخفیف ویژه راه‌اندازی سامانه کلاس آنلاین برای مدارس و آموزشگاه‌ها در ترم زمستان ۱۴۰۵
        </p>
      </div>
      <header className="sticky top-0 z-40 bg-card-white border-b border-border-subtle">
        <div className="px-gutter-lg h-16 flex items-center justify-between gap-gutter-md">
          <Link to="/" className="flex items-center gap-gutter-sm">
            <span className="w-9 h-9 rounded-md bg-navy text-light-on-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">
                school
              </span>
            </span>
            {" "}
            <span className="font-title text-title-md text-navy">
              آکادمی نوین
            </span>
          </Link>
          <nav className="flex items-center gap-gutter-md" aria-label="منوی اصلی">
            <Link to="/platform" className="font-label text-label-md text-navy">
              کلاس آنلاین
            </Link>
            {" "}
            <Link to="/courses" className="font-label text-label-md text-light-on-surface-variant">
              دوره‌ها
            </Link>
            {" "}
            <Link to="/platform" className="font-label text-label-md text-light-on-surface-variant">
              آزمون
            </Link>
            {" "}
            <Link to="/platform" className="font-label text-label-md text-light-on-surface-variant">
              تعرفه‌ها
            </Link>
          </nav>
          <div className="flex items-center gap-gutter-sm">
            <a href="#t-pricing" className="px-3 py-2 rounded bg-light-secondary text-light-on-secondary font-label text-label-md">
              ورود / ثبت‌نام
            </a>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="bg-navy text-light-on-primary py-section-sm px-gutter-lg flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-xl">
            <h1 className="font-display text-display-lg-mobile text-light-on-primary">
              کلاس آنلاین،
              {" "}
              <span className="text-matte-gold">
                ساده و هوشمند
              </span>
            </h1>
            <p className="font-body text-body-md text-pale-green">
              پلتفرم یکپارچه آموزش آنلاین برای اساتید، مدارس و دانشگاه‌ها؛ از برگزاری کلاس زنده و آزمون تا حضور و غیاب خودکار.
            </p>
            <div className="flex items-center gap-gutter-sm pt-2">
              <a href="#t-pricing" className="px-gutter-lg py-3 rounded-md bg-light-secondary text-light-on-secondary font-label text-label-lg">
                شروع رایگان
              </a>
              {" "}
              <a href="#t-overview" className="px-gutter-lg py-3 rounded-md border border-light-on-primary/30 text-light-on-primary font-label text-label-lg">
                مشاهده دمو
              </a>
            </div>
          </div>
          <div className="bg-card-white text-text-primary rounded-lg border border-border-subtle p-gutter-md">
            <div className="grid grid-cols-12 gap-gutter-md">
              <div className="col-span-8 bg-warm-white rounded p-gutter-md border border-border-subtle flex flex-col justify-between min-h-[180px]">
                <span className="font-label text-label-md text-jade-deep">
                  تخته سفید تعاملی
                </span>
                <p className="font-title text-title-md text-navy">
                  کلاس مبانی طراحی محصول — جلسه ششم
                </p>
                <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                  ۲۸ دانشجو حاضر
                </span>
              </div>
              <div className="col-span-4 rounded overflow-hidden border border-border-subtle h-44">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrBMoXUvukUs7JCVPauNW1zpyXAV7OxSKnmBRXV7AZD2EcVB77kVaNrXVySKzm9goxTwdIbNxCLezMhSK9F3jL8qxNey6kateP2Uf07JxRknUypi1cD1e_iWL0L8IMvXc40VfDnXuYpoVo8TOqkltccCtwNqFY0BDqfCXmsdrAyX9VsyMufimYr3vZ1UpwOooC3Ug0UrG9nSoPElgsqhhiTM4-aJa8KQWz2dA3lJPGbCmY4aHW0s" alt="مدرس کلاس" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </section>
        <section className="bg-warm-white border-b border-border-subtle py-gutter-lg px-gutter-lg flex items-center justify-between">
          <span className="font-label text-label-md text-light-on-surface-variant">
            مورد اعتماد مراکز آموزشی
          </span>
          <div className="flex items-center gap-gutter-sm">
            <span className="w-10 h-10 rounded-full bg-card-white border border-border-subtle flex items-center justify-center font-label text-label-md text-navy">
              دانشگاه
            </span>
            {" "}
            <span className="w-10 h-10 rounded-full bg-card-white border border-border-subtle flex items-center justify-center font-label text-label-md text-navy">
              مدرسه
            </span>
            {" "}
            <span className="w-10 h-10 rounded-full bg-card-white border border-border-subtle flex items-center justify-center font-label text-label-md text-navy">
              آکادمی
            </span>
          </div>
        </section>
        <section id="t-overview" className="bg-pale-green py-section-sm px-gutter-lg flex flex-col gap-gutter-lg">
          <h2 className="font-headline text-headline-md text-navy">
            کلاس و مدیریت آن در یک نگاه
          </h2>
          <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg grid grid-cols-12 gap-gutter-lg items-center">
            <div className="col-span-6 flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-lg text-navy">
                محیط کلاس بدون نیاز به نصب
              </h3>
              <p className="font-body text-body-md text-text-primary">
                ورود مستقیم در مرورگر، صدای شفاف در اینترنت محدود و کنترل کامل دسترسی‌ها.
              </p>
            </div>
            <div className="col-span-6">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrB5MsqHoysgaVh4QxBE2Hu2nuLFy98VMb_W7v6uUxjIw95cz97LHyGejaMy70ZdpMIl_RmEWIqJw2JXrqOaYgpW65T645ovmxKln1_rE4VvoAR6uaiu33HKBTAyTv92TlC_SKFZjfFlo7DrU3zd20lpW9_w_mwZU6hQgSr1hVRsqF0mM-xW7IACdNeNjYc5a-oX8-I8dl63XJ7W3uLNfF-rhFiwEz1KTkUYWeoyxsxoWLFMIzEVzf0Beu-JiA" alt="محیط کلاس" className="w-full h-44 object-cover rounded" />
            </div>
          </div>
        </section>
        <section className="bg-warm-white py-section-sm px-gutter-lg flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-navy">
            کلاس، آزمون و وبینار
          </h2>
          <div className="grid grid-cols-3 gap-gutter-md">
            <article className="bg-card-white border border-border-subtle rounded-md overflow-hidden">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrB5MsqHoysgaVh4QxBE2Hu2nuLFy98VMb_W7v6uUxjIw95cz97LHyGejaMy70ZdpMIl_RmEWIqJw2JXrqOaYgpW65T645ovmxKln1_rE4VvoAR6uaiu33HKBTAyTv92TlC_SKFZjfFlo7DrU3zd20lpW9_w_mwZU6hQgSr1hVRsqF0mM-xW7IACdNeNjYc5a-oX8-I8dl63XJ7W3uLNfF-rhFiwEz1KTkUYWeoyxsxoWLFMIzEVzf0Beu-JiA" alt="کلاس آنلاین" className="w-full h-32 object-cover" />
              <div className="p-gutter-md">
                <h3 className="font-title text-title-md text-navy">
                  کلاس آنلاین
                </h3>
              </div>
            </article>
            <article className="bg-card-white border border-border-subtle rounded-md overflow-hidden">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrArKYJOiwKCo_5UF06FKlcYGttipQtEnZaCsvQIX0i2uyJTiDZRnrIHlXEDpL9PjGG9DMvNzbzxK7dWsARzrh1M-42AuZlYcJwm4YU6Lm10JmqCyPvNtnUJWbt4ba2uFyN8L9v18Sz48Kz0QbLgRJGOijrxoksgR4rjqzvOsbT6fPgoD5HiPYjyhzGvYQ1rryLGwnqaLwlRLc_082iVbfBSuu2QgDLetqSTWndvZLRi0Q33DNVolC-FI3DE" alt="آزمون آنلاین" className="w-full h-32 object-cover" />
              <div className="p-gutter-md">
                <h3 className="font-title text-title-md text-navy">
                  آزمون آنلاین
                </h3>
              </div>
            </article>
            <article className="bg-card-white border border-border-subtle rounded-md overflow-hidden">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrAYdGVvo1NIxT0RzXWm4biVx5EBL5I7Qjf2mdi4gILZkXNxV4rrW6Sae27sBYGN4TcAlAQdZUyjEKOXtictn2U_JoFOW_bAtRQPTTF8g31CtwVFFss8ji57X84k3V0ShWcuI3fUNxL9ug1GQsH6rDa_s2k3bYqBQCFH7B3AMurhkA2u6EmzR6Uh1MdexB_gW9uRpF9twtIsp5ivFlvD12BgEcDYjWave_nZdFy7wONoo0onCCvgAw" alt="وبینار" className="w-full h-32 object-cover" />
              <div className="p-gutter-md">
                <h3 className="font-title text-title-md text-navy">
                  وبینار
                </h3>
              </div>
            </article>
          </div>
        </section>
        <section className="bg-navy text-light-on-primary py-section-sm px-gutter-lg flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-light-on-primary">
            ابزارهای داخل کلاس
          </h2>
          <div className="grid grid-cols-5 gap-gutter-sm">
            <div className="bg-light-on-primary/10 rounded p-3 text-center font-label text-label-md">
              تخته سفید
            </div>
            <div className="bg-light-on-primary/10 rounded p-3 text-center font-label text-label-md">
              اشتراک صفحه
            </div>
            <div className="bg-light-on-primary/10 rounded p-3 text-center font-label text-label-md">
              نظرسنجی
            </div>
            <div className="bg-light-on-primary/10 rounded p-3 text-center font-label text-label-md">
              گروه‌بندی
            </div>
            <div className="bg-light-on-primary/10 rounded p-3 text-center font-label text-label-md">
              حضور و غیاب
            </div>
          </div>
        </section>
        <section className="bg-warm-white py-section-sm px-gutter-lg flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-navy">
            پیش و پس از کلاس
          </h2>
          <div className="grid grid-cols-3 gap-gutter-md">
            <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md">
              <h3 className="font-title text-title-md text-navy">
                تکالیف کلاسی
              </h3>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md">
              <h3 className="font-title text-title-md text-navy">
                کارنامه و نمرات
              </h3>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md">
              <h3 className="font-title text-title-md text-navy">
                ضبط جلسات
              </h3>
            </div>
          </div>
        </section>
        <section className="bg-pale-green py-section-sm px-gutter-lg flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-navy">
            مناسب برای هر مقیاس آموزشی
          </h2>
          <div className="grid grid-cols-3 gap-gutter-md">
            <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md">
              <h3 className="font-title text-title-md text-navy">
                اساتید مستقل
              </h3>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md">
              <h3 className="font-title text-title-md text-navy">
                مدارس و آموزشگاه‌ها
              </h3>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md">
              <h3 className="font-title text-title-md text-navy">
                دانشگاه‌ها
              </h3>
            </div>
          </div>
        </section>
        <section id="t-pricing" className="bg-warm-white py-section-sm px-gutter-lg flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-navy">
            تعرفه اشتراک (۱۰۰ کاربر • ۱۲ ماهه)
          </h2>
          <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex items-center justify-between">
            <div>
              <span className="font-headline text-headline-lg text-navy tabular-nums">
                ۲,۴۰۰,۰۰۰ تومان
              </span>
              {" "}
              <span className="font-body text-body-md text-light-on-surface-variant">
                / ماهانه
              </span>
            </div>
            <button type="button" className="px-gutter-lg py-3 rounded-md bg-light-secondary text-light-on-secondary font-label text-label-lg">
              شروع رایگان
            </button>
          </div>
        </section>
        <section className="bg-pale-green py-section-sm px-gutter-lg flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-navy">
            کلاس بعدی‌تان را همین‌جا برگزار کنید
          </h2>
          <div className="flex items-center gap-gutter-sm">
            <a href="#t-pricing" className="px-gutter-lg py-3 rounded-md bg-light-secondary text-light-on-secondary font-label text-label-lg">
              شروع رایگان
            </a>
            {" "}
            <a href="#t-overview" className="px-gutter-lg py-3 rounded-md bg-card-white border border-border-subtle text-navy font-label text-label-lg">
              مشاهده دمو
            </a>
          </div>
        </section>
      </main>
      <footer className="bg-navy text-light-on-primary py-gutter-xl px-gutter-lg flex items-center justify-between">
        <span className="font-title text-title-md text-light-on-primary">
          آکادمی نوین
        </span>
        {" "}
        <span className="font-label text-label-md text-pale-green">
          © ۱۴۰۵ آکادمی نوین
        </span>
      </footer>
    </div>
  )
}
