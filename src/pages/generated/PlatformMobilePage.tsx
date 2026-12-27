import { Link } from 'react-router-dom'
import { runInline, useLegacyScript } from '../../lib/legacy'

const SCRIPT = "function toggleMobileMenu(show) {\n      document.getElementById('mobile-menu').hidden = !show;\n    }"

export default function PlatformMobilePage() {
  useLegacyScript(SCRIPT)
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-[884px] flex flex-col pb-20">
      <div className="bg-jade-deep text-light-on-secondary py-2 px-gutter-md text-center">
        <p className="font-label text-label-md">
          تخفیف ویژه ترم زمستان ۱۴۰۵ برای مدارس و آموزشگاه‌ها
        </p>
      </div>
      <header className="sticky top-0 z-40 bg-card-white border-b border-border-subtle">
        <div className="px-gutter-md h-16 flex items-center justify-between">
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
          <div className="flex items-center gap-gutter-sm">
            <a href="#m-pricing" className="px-3 py-1.5 rounded bg-light-secondary text-light-on-secondary font-label text-label-md">
              ورود
            </a>
            {" "}
            <button type="button" onClick={(e) => runInline("toggleMobileMenu(true)", e)} aria-label="باز کردن منو" className="w-9 h-9 rounded border border-border-subtle text-navy flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">
                menu
              </span>
            </button>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="bg-navy text-light-on-primary py-gutter-xl px-gutter-md flex flex-col gap-gutter-md">
          <h1 className="font-display text-display-lg-mobile text-light-on-primary flex flex-col">
            <span>
              کلاس آنلاین،
            </span>
            {" "}
            <span className="text-matte-gold">
              ساده و هوشمند
            </span>
          </h1>
          <p className="font-body text-body-md text-pale-green">
            پلتفرم یکپارچه آموزش آنلاین برای اساتید، مدارس و دانشگاه‌ها؛ برگزاری کلاس زنده، آزمون و حضور و غیاب خودکار.
          </p>
          <div className="flex items-center gap-gutter-sm">
            <a href="#m-pricing" className="flex-1 py-3 rounded-md bg-light-secondary text-light-on-secondary text-center font-label text-label-lg">
              شروع رایگان
            </a>
            {" "}
            <a href="#m-overview" className="flex-1 py-3 rounded-md border border-light-on-primary/30 text-light-on-primary text-center font-label text-label-lg">
              مشاهده دمو
            </a>
          </div>
          <div className="bg-card-white text-text-primary rounded-md p-gutter-md flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <span className="font-title text-title-md text-navy">
                کلاس مبانی طراحی محصول
              </span>
              {" "}
              <span className="px-2 py-0.5 rounded-full bg-jade-tint text-jade-deep font-label text-label-md">
                زنده
              </span>
            </div>
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrBMoXUvukUs7JCVPauNW1zpyXAV7OxSKnmBRXV7AZD2EcVB77kVaNrXVySKzm9goxTwdIbNxCLezMhSK9F3jL8qxNey6kateP2Uf07JxRknUypi1cD1e_iWL0L8IMvXc40VfDnXuYpoVo8TOqkltccCtwNqFY0BDqfCXmsdrAyX9VsyMufimYr3vZ1UpwOooC3Ug0UrG9nSoPElgsqhhiTM4-aJa8KQWz2dA3lJPGbCmY4aHW0s" alt="مدرس کلاس" className="w-full h-36 object-cover rounded" />
          </div>
        </section>
        <section className="bg-warm-white border-b border-border-subtle py-gutter-lg px-gutter-md flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface-variant text-center">
            مورد اعتماد مدارس و دانشگاه‌ها
          </span>
          <div className="flex items-center justify-center gap-gutter-sm">
            <span className="w-11 h-11 rounded-full bg-card-white border border-border-subtle flex items-center justify-center font-label text-label-md text-navy">
              دانشگاه
            </span>
            {" "}
            <span className="w-11 h-11 rounded-full bg-card-white border border-border-subtle flex items-center justify-center font-label text-label-md text-navy">
              مدرسه
            </span>
            {" "}
            <span className="w-11 h-11 rounded-full bg-card-white border border-border-subtle flex items-center justify-center font-label text-label-md text-navy">
              آموزشگاه
            </span>
            {" "}
            <span className="w-11 h-11 rounded-full bg-card-white border border-border-subtle flex items-center justify-center font-label text-label-md text-navy">
              آکادمی
            </span>
          </div>
        </section>
        <section id="m-overview" className="bg-pale-green py-section-sm px-gutter-md flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm text-navy">
            کلاس و مدیریت آن در یک نگاه
          </h2>
          <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex flex-col gap-gutter-sm">
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrB5MsqHoysgaVh4QxBE2Hu2nuLFy98VMb_W7v6uUxjIw95cz97LHyGejaMy70ZdpMIl_RmEWIqJw2JXrqOaYgpW65T645ovmxKln1_rE4VvoAR6uaiu33HKBTAyTv92TlC_SKFZjfFlo7DrU3zd20lpW9_w_mwZU6hQgSr1hVRsqF0mM-xW7IACdNeNjYc5a-oX8-I8dl63XJ7W3uLNfF-rhFiwEz1KTkUYWeoyxsxoWLFMIzEVzf0Beu-JiA" alt="محیط کلاس آنلاین" className="w-full h-40 object-cover rounded" />
            <h3 className="font-title text-title-md text-navy">
              محیط کلاس بدون نیاز به نصب
            </h3>
            <p className="font-body text-body-md text-text-primary">
              ورود مستقیم در مرورگر، صدای شفاف و کنترل دسترسی‌ها توسط مدرس.
            </p>
          </div>
        </section>
        <section className="bg-warm-white py-section-sm px-gutter-md flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm text-navy">
            کلاس، آزمون و وبینار
          </h2>
          <div className="flex gap-gutter-sm overflow-x-auto no-scrollbar pb-1">
            <article className="w-64 shrink-0 bg-card-white border border-border-subtle rounded-md overflow-hidden">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrB5MsqHoysgaVh4QxBE2Hu2nuLFy98VMb_W7v6uUxjIw95cz97LHyGejaMy70ZdpMIl_RmEWIqJw2JXrqOaYgpW65T645ovmxKln1_rE4VvoAR6uaiu33HKBTAyTv92TlC_SKFZjfFlo7DrU3zd20lpW9_w_mwZU6hQgSr1hVRsqF0mM-xW7IACdNeNjYc5a-oX8-I8dl63XJ7W3uLNfF-rhFiwEz1KTkUYWeoyxsxoWLFMIzEVzf0Beu-JiA" alt="کلاس آنلاین" className="w-full h-32 object-cover" />
              <div className="p-gutter-md">
                <h3 className="font-title text-title-md text-navy">
                  کلاس آنلاین تعاملی
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  تخته سفید، ضبط ابری و گروه‌بندی.
                </p>
              </div>
            </article>
            <article className="w-64 shrink-0 bg-card-white border border-border-subtle rounded-md overflow-hidden">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrArKYJOiwKCo_5UF06FKlcYGttipQtEnZaCsvQIX0i2uyJTiDZRnrIHlXEDpL9PjGG9DMvNzbzxK7dWsARzrh1M-42AuZlYcJwm4YU6Lm10JmqCyPvNtnUJWbt4ba2uFyN8L9v18Sz48Kz0QbLgRJGOijrxoksgR4rjqzvOsbT6fPgoD5HiPYjyhzGvYQ1rryLGwnqaLwlRLc_082iVbfBSuu2QgDLetqSTWndvZLRi0Q33DNVolC-FI3DE" alt="آزمون آنلاین" className="w-full h-32 object-cover" />
              <div className="p-gutter-md">
                <h3 className="font-title text-title-md text-navy">
                  آزمون آنلاین هوشمند
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  تصحیح خودکار و کارنامه تحلیلی.
                </p>
              </div>
            </article>
            <article className="w-64 shrink-0 bg-card-white border border-border-subtle rounded-md overflow-hidden">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrAYdGVvo1NIxT0RzXWm4biVx5EBL5I7Qjf2mdi4gILZkXNxV4rrW6Sae27sBYGN4TcAlAQdZUyjEKOXtictn2U_JoFOW_bAtRQPTTF8g31CtwVFFss8ji57X84k3V0ShWcuI3fUNxL9ug1GQsH6rDa_s2k3bYqBQCFH7B3AMurhkA2u6EmzR6Uh1MdexB_gW9uRpF9twtIsp5ivFlvD12BgEcDYjWave_nZdFy7wONoo0onCCvgAw" alt="وبینار" className="w-full h-32 object-cover" />
              <div className="p-gutter-md">
                <h3 className="font-title text-title-md text-navy">
                  وبینار و همایش
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  صفحه ثبت‌نام و صدور گواهینامه.
                </p>
              </div>
            </article>
          </div>
        </section>
        <section className="bg-navy text-light-on-primary py-section-sm px-gutter-md flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm text-light-on-primary">
            ابزارهای داخل کلاس
          </h2>
          <div className="grid grid-cols-2 gap-gutter-sm">
            <div className="bg-light-on-primary/10 rounded p-3 font-label text-label-md">
              تخته سفید تعاملی
            </div>
            <div className="bg-light-on-primary/10 rounded p-3 font-label text-label-md">
              اشتراک صفحه
            </div>
            <div className="bg-light-on-primary/10 rounded p-3 font-label text-label-md">
              نظرسنجی زنده
            </div>
            <div className="bg-light-on-primary/10 rounded p-3 font-label text-label-md">
              اتاقک‌های گروهی
            </div>
          </div>
        </section>
        <section className="bg-warm-white py-section-sm px-gutter-md flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm text-navy">
            پیش و پس از کلاس
          </h2>
          <div className="flex flex-col gap-gutter-sm">
            <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md">
              <h3 className="font-title text-title-md text-navy">
                تکالیف و بازخورد
              </h3>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md">
              <h3 className="font-title text-title-md text-navy">
                کارنامه و نمرات
              </h3>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md">
              <h3 className="font-title text-title-md text-navy">
                آرشیو جلسات ضبط‌شده
              </h3>
            </div>
          </div>
        </section>
        <section id="m-pricing" className="bg-pale-green py-section-sm px-gutter-md flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm text-navy">
            تعرفه اشتراک
          </h2>
          <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-jade-deep">
              ۱۰۰ کاربر همزمان • ۱۲ ماهه
            </span>
            {" "}
            <span className="font-headline text-headline-md text-navy tabular-nums">
              ۲,۴۰۰,۰۰۰ تومان / ماه
            </span>
            {" "}
            <button type="button" className="w-full py-3 rounded-md bg-light-secondary text-light-on-secondary font-label text-label-lg">
              شروع رایگان ۱۴ روزه
            </button>
          </div>
        </section>
        <section className="bg-warm-white py-section-sm px-gutter-md flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm text-navy">
            کلاس بعدی‌تان را همین‌جا برگزار کنید
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            ساخت اولین کلاس آنلاین در کمتر از دو دقیقه.
          </p>
          <a href="#m-pricing" className="w-full py-3 rounded-md bg-navy text-light-on-primary text-center font-label text-label-lg">
            شروع رایگان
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
      <div className="fixed bottom-0 inset-x-0 z-40 bg-card-white border-t border-border-subtle px-gutter-md py-3">
        <a href="#m-pricing" className="block w-full py-3 rounded-md bg-light-secondary text-light-on-secondary text-center font-label text-label-lg">
          شروع رایگان
        </a>
      </div>
      <div id="mobile-menu" hidden className="fixed inset-0 z-50 bg-navy/50 flex justify-start">
        <div className="w-72 bg-card-white h-full p-gutter-lg flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between pb-gutter-sm border-b border-border-subtle">
            <span className="font-title text-title-md text-navy">
              منوی آکادمی نوین
            </span>
            {" "}
            <button type="button" onClick={(e) => runInline("toggleMobileMenu(false)", e)} aria-label="بستن منو" className="w-8 h-8 rounded-full bg-warm-white text-navy flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]">
                close
              </span>
            </button>
          </div>
          <nav className="flex flex-col gap-gutter-md font-label text-label-lg text-navy">
            <Link to="/platform" onClick={(e) => runInline("toggleMobileMenu(false)", e)}>
              کلاس آنلاین
            </Link>
            {" "}
            <Link to="/courses" onClick={(e) => runInline("toggleMobileMenu(false)", e)}>
              دوره‌ها
            </Link>
            {" "}
            <Link to="/platform" onClick={(e) => runInline("toggleMobileMenu(false)", e)}>
              آزمون
            </Link>
            {" "}
            <Link to="/platform" onClick={(e) => runInline("toggleMobileMenu(false)", e)}>
              وبینار
            </Link>
            {" "}
            <a href="#m-pricing" onClick={(e) => runInline("toggleMobileMenu(false)", e)}>
              تعرفه‌ها
            </a>
            {" "}
            <Link to="/about" onClick={(e) => runInline("toggleMobileMenu(false)", e)}>
              درباره ما
            </Link>
          </nav>
        </div>
      </div>
    </div>
  )
}
