import { Link } from 'react-router-dom'
import { runInline, useLegacyScript } from '../../lib/legacy'
import { AnnouncementBar, SiteFooter, SiteHeader } from '../../components/PublicChrome'

const SCRIPT = "function setFormState(state) {\n      document.getElementById('form-fields').hidden = state === 'success';\n      document.getElementById('form-success-box').hidden = state !== 'success';\n      document.getElementById('form-error-msg').hidden = state !== 'error';\n      var emailInput = document.getElementById('contact-email');\n      emailInput.className = state === 'error'\n        ? 'w-full rounded border-2 border-light-error bg-warm-white px-3 py-2.5 text-body-md text-text-primary'\n        : 'w-full rounded border border-border-subtle bg-warm-white px-3 py-2.5 text-body-md text-text-primary focus:border-jade focus:ring-jade';\n      var submitBtn = document.getElementById('submit-btn');\n      submitBtn.textContent = state === 'loading' ? 'در حال ارسال پیام...' : 'ارسال پیام';\n      submitBtn.disabled = state === 'loading';\n      ['default','error','loading','success'].forEach(function(k) {\n        document.getElementById('fbtn-' + k).className = k === state\n          ? 'px-2.5 py-1 rounded font-label text-label-md bg-navy text-light-on-primary'\n          : 'px-2.5 py-1 rounded font-label text-label-md text-light-on-surface-variant';\n      });\n    }"

export default function ContactDesktopPage() {
  useLegacyScript(SCRIPT)
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-screen flex flex-col">
      <AnnouncementBar />
      <SiteHeader />
      <main className="flex-1">
        <section className="bg-navy text-light-on-primary py-section-sm">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-sm">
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
                تماس با ما
              </span>
            </nav>
            <h1 className="font-display text-display-lg text-light-on-primary">
              تماس و پشتیبانی آکادمی نوین
            </h1>
            <p className="font-body text-body-lg text-pale-green max-w-2xl">
              برای مشاوره انتخاب دوره، خرید پکیج‌های سازمانی یا پیگیری درخواست‌های پشتیبانی با ما در ارتباط باشید.
            </p>
          </div>
        </section>
        <section className="bg-warm-white py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg grid grid-cols-4 gap-gutter-lg">
            <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="material-symbols-outlined text-[24px] text-jade-deep">
                call
              </span>
              <h2 className="font-title text-title-md text-navy">
                تلفن تماس
              </h2>
              <p className="font-body text-body-md text-text-primary tabular-nums">
                ۰۲۱-۸۸۴۵۱۲۰۰
              </p>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="material-symbols-outlined text-[24px] text-jade-deep">
                mail
              </span>
              <h2 className="font-title text-title-md text-navy">
                ایمیل پشتیبانی
              </h2>
              <p className="font-body text-body-md text-text-primary">
                support@novin.ir
              </p>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="material-symbols-outlined text-[24px] text-jade-deep">
                schedule
              </span>
              <h2 className="font-title text-title-md text-navy">
                ساعات پاسخ‌گویی
              </h2>
              <p className="font-body text-body-md text-text-primary">
                شنبه تا چهارشنبه، ۹ تا ۱۸
              </p>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
              <span className="material-symbols-outlined text-[24px] text-jade-deep">
                location_on
              </span>
              <h2 className="font-title text-title-md text-navy">
                نشانی دفتر
              </h2>
              <p className="font-body text-body-md text-text-primary">
                تهران، خیابان سهروردی شمالی، پلاک ۱۲۴
              </p>
            </div>
          </div>
        </section>
        <section id="contact-form" className="bg-pale-green py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg grid grid-cols-12 gap-gutter-xl items-stretch">
            <div className="col-span-6 bg-card-white border border-border-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-headline-md text-navy">
                  ارسال پیام
                </h2>
                <div className="inline-flex items-center rounded bg-warm-white p-1 border border-border-subtle">
                  <button type="button" onClick={(e) => runInline("setFormState('default')", e)} id="fbtn-default" className="px-2.5 py-1 rounded font-label text-label-md bg-navy text-light-on-primary">
                    عادی
                  </button>
                  {" "}
                  <button type="button" onClick={(e) => runInline("setFormState('error')", e)} id="fbtn-error" className="px-2.5 py-1 rounded font-label text-label-md text-light-on-surface-variant">
                    خطا
                  </button>
                  {" "}
                  <button type="button" onClick={(e) => runInline("setFormState('loading')", e)} id="fbtn-loading" className="px-2.5 py-1 rounded font-label text-label-md text-light-on-surface-variant">
                    در حال ارسال
                  </button>
                  {" "}
                  <button type="button" onClick={(e) => runInline("setFormState('success')", e)} id="fbtn-success" className="px-2.5 py-1 rounded font-label text-label-md text-light-on-surface-variant">
                    موفق
                  </button>
                </div>
              </div>
              <form id="form-fields" className="flex flex-col gap-gutter-md" onSubmit={(e) => e.preventDefault()}>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-navy">
                    نام و نام خانوادگی
                  </span>
                  {" "}
                  <input type="text" placeholder="مثال: علیرضا رضایی" className="w-full rounded border border-border-subtle bg-warm-white px-3 py-2.5 text-body-md text-text-primary focus:border-jade focus:ring-jade" />
                </label>
                {" "}
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-navy">
                    شماره تماس یا ایمیل
                  </span>
                  {" "}
                  <input id="contact-email" type="text" placeholder="۰۹۱۲۳۴۵۶۷۸۹ یا email@domain.ir" className="w-full rounded border border-border-subtle bg-warm-white px-3 py-2.5 text-body-md text-text-primary focus:border-jade focus:ring-jade" />
                  {" "}
                  <span id="form-error-msg" hidden role="alert" className="font-label text-label-md text-light-error">
                    لطفاً شماره تماس یا ایمیل معتبر وارد کنید.
                  </span>
                </label>
                {" "}
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-navy">
                    پیام شما
                  </span>
                  {" "}
                  <textarea rows={4} placeholder="توضیحات درخواست خود را بنویسید..." className="w-full rounded border border-border-subtle bg-warm-white px-3 py-2.5 text-body-md text-text-primary focus:border-jade focus:ring-jade" />
                </label>
                {" "}
                <button id="submit-btn" type="button" onClick={(e) => runInline("setFormState('success')", e)} className="w-full py-3 rounded bg-light-secondary text-light-on-secondary hover:bg-navy font-label text-label-lg transition-colors">
                  ارسال پیام
                </button>
              </form>
              <div id="form-success-box" hidden className="bg-pale-green border border-jade-deep rounded-md p-gutter-xl text-center flex flex-col items-center gap-gutter-sm my-auto">
                <span className="w-12 h-12 rounded-full bg-jade-deep text-light-on-secondary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[26px]">
                    check
                  </span>
                </span>
                <h3 className="font-title text-title-lg text-navy">
                  پیام شما با موفقیت ثبت شد
                </h3>
                <p className="font-body text-body-md text-text-primary">
                  کد پیگیری:
                  {" "}
                  <span className="tabular-nums font-title text-navy">
                    ۴۹۲۸۱
                  </span>
                  {" "}
                  — همکاران ما حداکثر تا ۲ ساعت کاری پاسخ می‌دهند.
                </p>
                <button type="button" onClick={(e) => runInline("setFormState('default')", e)} className="mt-2 px-gutter-md py-2 rounded bg-card-white border border-border-subtle text-navy font-label text-label-md">
                  ارسال پیام جدید
                </button>
              </div>
            </div>
            <div className="col-span-6 bg-card-white border border-border-subtle rounded-lg overflow-hidden flex flex-col">
              <div className="relative flex-1 bg-pale-green min-h-[360px] flex items-center justify-center p-gutter-lg">
                {" "}
                <svg viewBox="0 0 600 400" className="w-full h-full rounded border border-border-subtle bg-warm-white" aria-label="نقشه دفتر تهران">
                  <path d="M0,120 L600,120 M0,260 L600,260 M180,0 L180,400 M420,0 L420,400" stroke="#E5E9E7" strokeWidth="10" />
                  <path d="M80,40 L520,340" stroke="#E9EFED" strokeWidth="14" />
                  <circle cx="300" cy="190" r="28" fill="#E3F0EC" />
                  <circle cx="300" cy="190" r="10" fill="#263B50" />
                </svg>
                <div className="absolute bottom-6 right-6 left-6 bg-card-white border border-border-subtle rounded-md p-gutter-md flex items-center justify-between">
                  <div>
                    <h3 className="font-title text-title-md text-navy">
                      دفتر مرکزی آکادمی نوین
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      تهران، خیابان سهروردی شمالی، پلاک ۱۲۴
                    </p>
                  </div>
                  <span className="px-3 py-1.5 rounded bg-navy text-light-on-primary font-label text-label-md">
                    مسیریابی
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-warm-white py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-headline-md text-navy">
              ارتباط مستقیم با واحدها
            </h2>
            <div className="grid grid-cols-3 gap-gutter-lg">
              <div className="bg-card-white border border-border-subtle rounded-md p-gutter-xl flex flex-col gap-gutter-sm">
                <span className="material-symbols-outlined text-[26px] text-jade-deep">
                  storefront
                </span>
                <h3 className="font-title text-title-lg text-navy">
                  واحد فروش و سازمانی
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  مشاوره خرید پکیج مدارس، دانشگاه‌ها و صدور پیش‌فاکتور رسمی.
                </p>
                <span className="font-label text-label-lg text-navy tabular-nums pt-2">
                  داخلی ۱۰۱ • sales@novin.ir
                </span>
              </div>
              <div className="bg-card-white border border-border-subtle rounded-md p-gutter-xl flex flex-col gap-gutter-sm">
                <span className="material-symbols-outlined text-[26px] text-jade-deep">
                  support_agent
                </span>
                <h3 className="font-title text-title-lg text-navy">
                  پشتیبانی فنی دانشجویان
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  راهنمایی ورود به کلاس آنلاین، گواهینامه و پیگیری ثبت‌نام.
                </p>
                <span className="font-label text-label-lg text-navy tabular-nums pt-2">
                  داخلی ۱۰۲ • support@novin.ir
                </span>
              </div>
              <div className="bg-card-white border border-border-subtle rounded-md p-gutter-xl flex flex-col gap-gutter-sm">
                <span className="material-symbols-outlined text-[26px] text-jade-deep">
                  handshake
                </span>
                <h3 className="font-title text-title-lg text-navy">
                  همکاری اساتید و تدریس
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  ارسال سرفصل دوره و همکاری در تولید محتوای تخصصی.
                </p>
                <span className="font-label text-label-lg text-navy tabular-nums pt-2">
                  داخلی ۱۰۳ • teach@novin.ir
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-pale-green py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-navy">
              پاسخ سوالات پرتکرار
            </h2>
            <div className="grid grid-cols-2 gap-gutter-lg">
              <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg">
                <h3 className="font-title text-title-md text-navy">
                  چقدر زمان می‌برد تا به پیام من پاسخ داده شود؟
                </h3>
                <p className="font-body text-body-md text-text-primary mt-1">
                  تمامی پیام‌های ارسالی در ساعات کاری حداکثر ظرف ۲ ساعت بررسی و پاسخ داده می‌شوند.
                </p>
              </div>
              <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg">
                <h3 className="font-title text-title-md text-navy">
                  آیا امکان مراجعه حضوری برای عقد قرارداد سازمانی وجود دارد؟
                </h3>
                <p className="font-body text-body-md text-text-primary mt-1">
                  بله، با هماهنگی قبلی با واحد فروش می‌توانید در دفتر مرکزی حضور یابید.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-warm-white py-section-sm">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex items-center justify-between">
            <span className="font-title text-title-lg text-navy">
              آکادمی نوین در شبکه‌های اجتماعی
            </span>
            <div className="flex items-center gap-gutter-md">
              <a href="#" className="px-gutter-md py-2 rounded border border-border-subtle bg-card-white text-navy hover:border-jade font-label text-label-lg" onClick={(e) => e.preventDefault()}>
                تلگرام
              </a>
              {" "}
              <a href="#" className="px-gutter-md py-2 rounded border border-border-subtle bg-card-white text-navy hover:border-jade font-label text-label-lg" onClick={(e) => e.preventDefault()}>
                اینستاگرام
              </a>
              {" "}
              <a href="#" className="px-gutter-md py-2 rounded border border-border-subtle bg-card-white text-navy hover:border-jade font-label text-label-lg" onClick={(e) => e.preventDefault()}>
                لینکدین
              </a>
              {" "}
              <a href="#" className="px-gutter-md py-2 rounded border border-border-subtle bg-card-white text-navy hover:border-jade font-label text-label-lg" onClick={(e) => e.preventDefault()}>
                آپارات
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
