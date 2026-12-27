import { Link } from 'react-router-dom'
import { runInline, useLegacyScript } from '../../lib/legacy'

const SCRIPT = "function toggleMobileCart(show) { document.getElementById('m-cart').hidden = !show; }\n    function toggleMobileMenu(show) { document.getElementById('m-menu').hidden = !show; }"

export default function HomeMobilePage() {
  useLegacyScript(SCRIPT)
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-[884px] flex flex-col pb-20">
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
            <button type="button" onClick={(e) => runInline("toggleMobileCart(true)", e)} aria-label="سبد خرید" className="relative w-9 h-9 rounded-full border border-border-subtle text-navy flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]">
                shopping_cart
              </span>
              {" "}
              <span className="absolute -top-1 -left-1 w-4 h-4 rounded-full bg-jade-deep text-light-on-secondary font-label text-label-md flex items-center justify-center tabular-nums">
                ۲
              </span>
            </button>
            {" "}
            <button type="button" onClick={(e) => runInline("toggleMobileMenu(true)", e)} aria-label="منو" className="w-9 h-9 rounded border border-border-subtle text-navy flex items-center justify-center">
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
            پلتفرم جامع کلاس آنلاین و فروش دوره‌های آموزشی
          </h1>
          <p className="font-body text-body-md text-pale-green">
            محیط یکپارچه، امنیت محتوا، ضبط ویدیو و اینترنت نیم‌بها برای اساتید و آموزشگاه‌ها.
          </p>
          <div className="flex gap-gutter-sm">
            <a href="#m-packages" className="flex-1 py-3 rounded-md bg-light-secondary text-light-on-secondary text-center font-label text-label-lg">
              خرید پکیج
            </a>
            {" "}
            <a href="#m-packages" className="flex-1 py-3 rounded-md border border-light-on-primary/30 text-light-on-primary text-center font-label text-label-lg">
              دموی رایگان
            </a>
          </div>
          <img src="https://lh3.googleusercontent.com/aida/ALJJyrB5MsqHoysgaVh4QxBE2Hu2nuLFy98VMb_W7v6uUxjIw95cz97LHyGejaMy70ZdpMIl_RmEWIqJw2JXrqOaYgpW65T645ovmxKln1_rE4VvoAR6uaiu33HKBTAyTv92TlC_SKFZjfFlo7DrU3zd20lpW9_w_mwZU6hQgSr1hVRsqF0mM-xW7IACdNeNjYc5a-oX8-I8dl63XJ7W3uLNfF-rhFiwEz1KTkUYWeoyxsxoWLFMIzEVzf0Beu-JiA" alt="نمای کلاس آنلاین" className="w-full h-44 object-cover rounded-md border border-light-on-primary/20" />
        </section>
        <section className="bg-warm-white py-section-sm px-gutter-md flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm text-navy">
            چرا آکادمی نوین؟
          </h2>
          <div className="flex flex-col gap-gutter-sm">
            <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex items-center gap-gutter-md">
              <span className="material-symbols-outlined text-jade-deep">
                rocket_launch
              </span>
              {" "}
              <span className="font-title text-title-md text-navy">
                راه‌اندازی سریع در چند دقیقه
              </span>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex items-center gap-gutter-md">
              <span className="material-symbols-outlined text-jade-deep">
                shield
              </span>
              {" "}
              <span className="font-title text-title-md text-navy">
                امنیت کامل محتوای ویدیویی
              </span>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex items-center gap-gutter-md">
              <span className="material-symbols-outlined text-jade-deep">
                payments
              </span>
              {" "}
              <span className="font-title text-title-md text-navy">
                تسویه شفاف و ترافیک نیم‌بها
              </span>
            </div>
          </div>
        </section>
        <section id="m-packages" className="bg-pale-green py-section-sm px-gutter-md flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm text-navy">
            پکیج‌های کلاس آنلاین
          </h2>
          <div className="flex gap-gutter-sm overflow-x-auto no-scrollbar pb-1">
            <article className="w-64 shrink-0 bg-card-white border border-border-subtle rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                ۳۰ کاربر
              </span>
              <h3 className="font-title text-title-md text-navy">
                پکیج کلاس
              </h3>
              <p className="font-headline text-headline-sm text-navy tabular-nums">
                ۶۳۰,۰۰۰ تومان
              </p>
              <button type="button" className="w-full py-2.5 rounded-md bg-light-secondary text-light-on-secondary font-label text-label-md mt-auto">
                افزودن به سبد خرید
              </button>
            </article>
            <article className="w-64 shrink-0 bg-card-white border-2 border-jade-deep rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
              <span className="self-start px-2.5 py-0.5 rounded-full bg-matte-gold text-navy font-label text-label-md">
                پیشنهاد ما
              </span>
              <h3 className="font-title text-title-md text-navy tabular-nums">
                پکیج ۵۰ کاربر
              </h3>
              <p className="font-headline text-headline-sm text-navy tabular-nums">
                ۹۶۰,۰۰۰ تومان
              </p>
              <button type="button" className="w-full py-2.5 rounded-md bg-navy text-light-on-primary font-label text-label-md mt-auto">
                افزودن به سبد خرید
              </button>
            </article>
          </div>
        </section>
        <section className="bg-warm-white py-section-sm px-gutter-md flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm text-navy">
            دوره‌های آماده خرید
          </h2>
          <div className="flex gap-gutter-sm overflow-x-auto no-scrollbar pb-1">
            <article className="w-64 shrink-0 bg-card-white border border-border-subtle rounded-lg overflow-hidden">
              <div className="relative h-32">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrDz7m5M-Jv7FdNhgNJOj_1x3x0wFTMu0Rbxi2CIEku53UlkceYl37tgRGe4GO5VferbsdxuI558YVoK3ZnP37ZW4mN1Tsqqz6uwdnBs8TVEbuNNDT69TDNoBLgG_Bg7pVQiVrI0_-nnwo-TNsPSAbcy71hKFZx5nVWxGKNFY-GYyGXpPrSiCr-LwNFY5UqeXlD77AgEznXMS2zriH9a50lflufl5pvypDLdQs96OH_ZviM4R00meA" alt="طراحی رابط کاربری" className="w-full h-full object-cover" />
                {" "}
                <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-matte-gold text-navy font-label text-label-md tabular-nums">
                  ۲۰٪ تخفیف
                </span>
              </div>
              <div className="p-gutter-md flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-navy">
                  طراحی رابط کاربری
                </h3>
                <span className="font-title text-title-md text-navy tabular-nums">
                  ۲,۴۵۰,۰۰۰ تومان
                </span>
                {" "}
                <button type="button" className="w-full py-2 rounded bg-light-secondary text-light-on-secondary font-label text-label-md mt-1">
                  افزودن به سبد
                </button>
              </div>
            </article>
            <article className="w-64 shrink-0 bg-card-white border border-border-subtle rounded-lg overflow-hidden">
              <div className="relative h-32">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrDOSd0CR1KpiE53qdpNUyps27wGejzz-rmfSyOZQ8Lj6gHfdG3M50cHylAF7_io-50k_GonSX5195GPcc4bp2xusEwCYzL7hkN-Lo7NFAR3-GMyd9t1zfsP8U0joIT4I0JsxrKugExhTYq-ug8d6YVfpBxwlSEH8a6b4S2IKDw2uOsNTd1skzRaPSvXkOMdIoJtSdQPI3_YlUMpR3e9oQxSUPHPr4e2rwS0yR-mLXfMNW4mIqfTgw" alt="معماری فرانت‌اند" className="w-full h-full object-cover" />
                {" "}
                <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-matte-gold text-navy font-label text-label-md tabular-nums">
                  ۱۵٪ تخفیف
                </span>
              </div>
              <div className="p-gutter-md flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-navy">
                  معماری فرانت‌اند با ریکت
                </h3>
                <span className="font-title text-title-md text-navy tabular-nums">
                  ۲,۹۰۰,۰۰۰ تومان
                </span>
                {" "}
                <button type="button" className="w-full py-2 rounded bg-light-secondary text-light-on-secondary font-label text-label-md mt-1">
                  افزودن به سبد
                </button>
              </div>
            </article>
          </div>
        </section>
        <section className="bg-pale-green py-section-sm px-gutter-md flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm text-navy">
            پرسش‌های متداول و مشاوره
          </h2>
          <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md">
            <h3 className="font-title text-title-md text-navy">
              کلاس چطور فعال می‌شود؟
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1">
              بلافاصله پس از پرداخت آنلاین، پنل شما آماده استفاده است.
            </p>
          </div>
          <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex flex-col gap-gutter-sm">
            <span className="font-title text-title-md text-navy">
              مشاوره و گفت‌وگوی آنلاین
            </span>
            {" "}
            <button type="button" className="w-full py-2.5 rounded bg-navy text-light-on-primary font-label text-label-lg">
              شروع گفت‌وگو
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
      <div className="fixed bottom-0 inset-x-0 z-40 bg-card-white border-t border-border-subtle px-gutter-md py-3 flex items-center justify-between gap-gutter-md">
        <div className="flex flex-col">
          <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
            ۲ مورد در سبد خرید
          </span>
          {" "}
          <span className="font-title text-title-md text-navy tabular-nums">
            ۳,۴۱۰,۰۰۰ تومان
          </span>
        </div>
        <button type="button" onClick={(e) => runInline("toggleMobileCart(true)", e)} className="px-gutter-lg py-2.5 rounded-md bg-light-secondary text-light-on-secondary font-label text-label-lg">
          مشاهده سبد خرید
        </button>
      </div>
      <div id="m-cart" hidden className="fixed inset-0 z-50 bg-navy/50 flex items-end">
        <div className="w-full bg-card-white rounded-t-xl p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between pb-gutter-sm border-b border-border-subtle">
            <h2 className="font-title text-title-lg text-navy">
              سبد خرید (۲)
            </h2>
            <button type="button" onClick={(e) => runInline("toggleMobileCart(false)", e)} aria-label="بستن" className="w-8 h-8 rounded-full bg-warm-white text-navy flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]">
                close
              </span>
            </button>
          </div>
          <div className="flex gap-2">
            <input type="text" placeholder="کد تخفیف..." className="flex-1 rounded border border-border-subtle bg-warm-white px-3 py-2 text-body-md" />
            {" "}
            <button type="button" className="px-3 py-2 rounded bg-pale-green text-navy font-label text-label-md">
              اعمال
            </button>
          </div>
          <button type="button" onClick={(e) => runInline("toggleMobileCart(false)", e)} className="w-full py-3 rounded-md bg-light-secondary text-light-on-secondary font-label text-label-lg">
            تکمیل خرید (۳,۴۱۰,۰۰۰ تومان)
          </button>
        </div>
      </div>
      <div id="m-menu" hidden className="fixed inset-0 z-50 bg-navy/50 flex justify-start">
        <div className="w-72 bg-card-white h-full p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between pb-gutter-sm border-b border-border-subtle">
            <span className="font-title text-title-md text-navy">
              منو
            </span>
            {" "}
            <button type="button" onClick={(e) => runInline("toggleMobileMenu(false)", e)} aria-label="بستن" className="w-8 h-8 rounded-full bg-warm-white text-navy flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]">
                close
              </span>
            </button>
          </div>
          <nav className="flex flex-col gap-gutter-md font-label text-label-lg text-navy">
            <a href="#m-packages" onClick={(e) => runInline("toggleMobileMenu(false)", e)}>
              کلاس آنلاین
            </a>
            {" "}
            <Link to="/courses" onClick={(e) => runInline("toggleMobileMenu(false)", e)}>
              دوره‌ها
            </Link>
            {" "}
            <Link to="/exam/take" onClick={(e) => runInline("toggleMobileMenu(false)", e)}>
              آزمون آزمایشی
            </Link>
            {" "}
            <Link to="/courses" onClick={(e) => runInline("toggleMobileMenu(false)", e)}>
              ویدیوهای رایگان
            </Link>
            {" "}
            <Link to="/blog" onClick={(e) => runInline("toggleMobileMenu(false)", e)}>
              وبلاگ
            </Link>
          </nav>
        </div>
      </div>
    </div>
  )
}
