import { Link, useNavigate } from 'react-router-dom'
import { runInline, useLegacyScript } from '../../lib/legacy'

const SCRIPT = "var cartCount = 2;\n    function toggleCart(show) {\n      document.getElementById('cart-drawer').hidden = !show;\n    }\n    function addToCart(title, price) {\n      cartCount += 1;\n      document.getElementById('cart-badge').textContent = cartCount.toString().replace(/\\d/g, function(d){ return ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹'][d]; });\n      var toast = document.getElementById('cart-toast');\n      document.getElementById('toast-msg').textContent = '«' + title + '» به سبد خرید اضافه شد';\n      toast.hidden = false;\n      setTimeout(function(){ toast.hidden = true; }, 3000);\n    }\n    function switchFeatureTab(key) {\n      ['live','exam','store','report'].forEach(function(k) {\n        document.getElementById('fpanel-' + k).hidden = k !== key;\n        document.getElementById('ftab-' + k).className = k === key\n          ? 'p-gutter-lg rounded-md bg-jade-deep text-light-on-secondary text-right flex items-center justify-between font-title text-title-md'\n          : 'p-gutter-lg rounded-md bg-card-white border border-border-subtle text-navy hover:border-jade text-right flex items-center justify-between font-title text-title-md';\n      });\n    }\n    function setBilling(mode) {\n      document.getElementById('bill-monthly').className = mode === 'monthly'\n        ? 'px-gutter-md py-2 rounded font-label text-label-lg bg-jade-deep text-light-on-secondary'\n        : 'px-gutter-md py-2 rounded font-label text-label-lg text-light-on-surface-variant';\n      document.getElementById('bill-yearly').className = mode === 'yearly'\n        ? 'px-gutter-md py-2 rounded font-label text-label-lg bg-jade-deep text-light-on-secondary'\n        : 'px-gutter-md py-2 rounded font-label text-label-lg text-light-on-surface-variant';\n      document.querySelectorAll('.pkg-price').forEach(function(el) {\n        el.textContent = (mode === 'monthly' ? el.getAttribute('data-m') : el.getAttribute('data-y')) + ' تومان';\n      });\n    }\n    function toggleStoreFaq(id) {\n      document.getElementById(id).hidden = !document.getElementById(id).hidden;\n    }"

export default function HomeDesktopPage() {
  const navigate = useNavigate()
  useLegacyScript(SCRIPT)
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 bg-card-white border-b border-border-subtle">
        <div className="max-w-[1200px] mx-auto px-gutter-lg h-20 flex items-center justify-between gap-gutter-lg">
          <div className="flex items-center gap-gutter-xl">
            <Link to="/" className="flex items-center gap-gutter-sm shrink-0">
              <span className="w-10 h-10 rounded-md bg-navy text-light-on-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[22px]">
                  school
                </span>
              </span>
              {" "}
              <span className="font-title text-title-lg text-navy">
                آکادمی نوین
              </span>
            </Link>
            <nav className="flex items-center gap-gutter-lg" aria-label="منوی اصلی">
              <a href="#packages" className="font-label text-label-lg text-navy hover:text-jade-deep transition-colors">
                کلاس آنلاین
              </a>
              {" "}
              <a href="#courses" className="font-label text-label-lg text-light-on-surface-variant hover:text-navy transition-colors">
                دوره‌ها
              </a>
              {" "}
              <a href="#features" className="font-label text-label-lg text-light-on-surface-variant hover:text-navy transition-colors">
                آزمون آزمایشی
              </a>
              {" "}
              <a href="#articles" className="font-label text-label-lg text-light-on-surface-variant hover:text-navy transition-colors">
                ویدیوهای رایگان
              </a>
              {" "}
              <a href="#articles" className="font-label text-label-lg text-light-on-surface-variant hover:text-navy transition-colors">
                وبلاگ
              </a>
            </nav>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <button type="button" aria-label="جست‌وجو" className="w-10 h-10 rounded-full border border-border-subtle text-navy hover:bg-pale-green flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">
                search
              </span>
            </button>
            {" "}
            <button type="button" onClick={(e) => runInline("toggleCart(true)", e)} aria-label="سبد خرید" className="relative w-10 h-10 rounded-full border border-border-subtle text-navy hover:bg-pale-green flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">
                shopping_cart
              </span>
              {" "}
              <span id="cart-badge" className="absolute -top-1 -left-1 w-5 h-5 rounded-full bg-jade-deep text-light-on-secondary font-label text-label-md flex items-center justify-center tabular-nums">
                ۲
              </span>
            </button>
            {" "}
            <a href="#packages" className="px-gutter-lg py-2.5 rounded-md bg-navy text-light-on-primary hover:bg-jade-deep transition-colors font-label text-label-lg">
              ورود / ثبت‌نام
            </a>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="bg-navy text-light-on-primary py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg grid grid-cols-12 gap-gutter-xl items-center">
            <div className="col-span-6 flex flex-col gap-gutter-md">
              <h1 className="font-display text-display-lg text-light-on-primary">
                پلتفرم جامع کلاس آنلاین و فروش دوره‌های آموزشی
              </h1>
              <p className="font-body text-body-lg text-pale-green">
                کلاس‌های زنده خود را با کیفیت پایدار برگزار کنید، پکیج ظرفیت مورد نیازتان را تهیه کنید و دوره‌های ویدیویی خود را به فروش برسانید.
              </p>
              <div className="grid grid-cols-2 gap-gutter-sm pt-gutter-xs">
                <div className="flex items-center gap-gutter-xs font-label text-label-lg text-pale-green">
                  <span className="material-symbols-outlined text-[20px] text-matte-gold">
                    layers
                  </span>
                  {" "}
                  <span>
                    محیط یکپارچه
                  </span>
                </div>
                <div className="flex items-center gap-gutter-xs font-label text-label-lg text-pale-green">
                  <span className="material-symbols-outlined text-[20px] text-matte-gold">
                    verified_user
                  </span>
                  {" "}
                  <span>
                    امنیت محتوا
                  </span>
                </div>
                <div className="flex items-center gap-gutter-xs font-label text-label-lg text-pale-green">
                  <span className="material-symbols-outlined text-[20px] text-matte-gold">
                    videocam
                  </span>
                  {" "}
                  <span>
                    ضبط ویدیو
                  </span>
                </div>
                <div className="flex items-center gap-gutter-xs font-label text-label-lg text-pale-green">
                  <span className="material-symbols-outlined text-[20px] text-matte-gold">
                    bolt
                  </span>
                  {" "}
                  <span>
                    اینترنت نیم‌بها
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-gutter-md pt-gutter-sm">
                <a href="#packages" className="px-gutter-xl py-3.5 rounded-md bg-light-secondary text-light-on-secondary hover:bg-card-white hover:text-navy transition-colors font-label text-label-lg">
                  خرید پکیج
                </a>
                {" "}
                <a href="#packages" className="px-gutter-lg py-3.5 rounded-md border border-light-on-primary/30 text-light-on-primary hover:bg-light-on-primary/10 transition-colors font-label text-label-lg">
                  دموی رایگان
                </a>
              </div>
            </div>
            <div className="col-span-6">
              <div className="bg-card-white rounded-lg border border-border-subtle p-gutter-md shadow-lg">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrB5MsqHoysgaVh4QxBE2Hu2nuLFy98VMb_W7v6uUxjIw95cz97LHyGejaMy70ZdpMIl_RmEWIqJw2JXrqOaYgpW65T645ovmxKln1_rE4VvoAR6uaiu33HKBTAyTv92TlC_SKFZjfFlo7DrU3zd20lpW9_w_mwZU6hQgSr1hVRsqF0mM-xW7IACdNeNjYc5a-oX8-I8dl63XJ7W3uLNfF-rhFiwEz1KTkUYWeoyxsxoWLFMIzEVzf0Beu-JiA" alt="نمای محیط کلاس آنلاین" className="w-full h-80 object-cover rounded-md" />
              </div>
            </div>
          </div>
        </section>
        <section className="bg-warm-white py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
            <div className="text-center flex flex-col gap-gutter-xs max-w-xl mx-auto">
              <h2 className="font-headline text-headline-lg text-navy">
                چرا آکادمی نوین؟
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                ساختار طراحی‌شده برای تجربه تدریس بی‌دردسر و فروش مطمئن آموزش.
              </p>
            </div>
            <div className="relative grid grid-cols-3 gap-gutter-xl items-start">
              <div className="hidden md:block absolute top-12 inset-x-24 border-t-2 border-dashed border-jade-deep/40 z-0"></div>
              <div className="relative z-10 flex flex-col items-center text-center gap-gutter-md bg-card-white border border-border-subtle rounded-lg p-gutter-xl">
                <div className="w-16 h-16 rounded-full bg-pale-green text-jade-deep flex items-center justify-center border border-border-subtle">
                  <span className="material-symbols-outlined text-[30px]">
                    rocket_launch
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-navy">
                  راه‌اندازی سریع در چند دقیقه
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  بدون نیاز به دانش فنی و نصب نرم‌افزار، اولین کلاس یا دوره خود را منتشر کنید.
                </p>
              </div>
              <div className="relative z-10 flex flex-col items-center text-center gap-gutter-md bg-card-white border border-border-subtle rounded-lg p-gutter-xl">
                <div className="w-16 h-16 rounded-full bg-pale-green text-jade-deep flex items-center justify-center border border-border-subtle">
                  <span className="material-symbols-outlined text-[30px]">
                    shield
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-navy">
                  حفاظت کامل از محتوای آموزشی
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  رمزنگاری ویدیوهای ضبط‌شده و جلوگیری از دسترسی غیرمجاز به فایل‌های دوره.
                </p>
              </div>
              <div className="relative z-10 flex flex-col items-center text-center gap-gutter-md bg-card-white border border-border-subtle rounded-lg p-gutter-xl">
                <div className="w-16 h-16 rounded-full bg-pale-green text-jade-deep flex items-center justify-center border border-border-subtle">
                  <span className="material-symbols-outlined text-[30px]">
                    payments
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-navy">
                  تسویه شفاف و ترافیک نیم‌بها
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  کاهش هزینه اینترنت برای دانشجویان و واریز مستقیم فروش دوره‌ها.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section id="features" className="bg-pale-green py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
            <h2 className="font-headline text-headline-lg text-navy">
              امکانات تخصصی کلاس و مدیریت آموزش
            </h2>
            <div className="grid grid-cols-12 gap-gutter-xl items-stretch">
              <div className="col-span-4 flex flex-col gap-gutter-sm" role="tablist" aria-orientation="vertical">
                <button type="button" onClick={(e) => runInline("switchFeatureTab('live')", e)} id="ftab-live" className="p-gutter-lg rounded-md bg-jade-deep text-light-on-secondary text-right flex items-center justify-between font-title text-title-md">
                  <span>
                    مدیریت کلاس زنده و تخته سفید
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-[20px]">
                    chevron_left
                  </span>
                </button>
                {" "}
                <button type="button" onClick={(e) => runInline("switchFeatureTab('exam')", e)} id="ftab-exam" className="p-gutter-lg rounded-md bg-card-white border border-border-subtle text-navy hover:border-jade text-right flex items-center justify-between font-title text-title-md">
                  <span>
                    آزمون‌ساز و بانک سوال
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-[20px]">
                    chevron_left
                  </span>
                </button>
                {" "}
                <button type="button" onClick={(e) => runInline("switchFeatureTab('store')", e)} id="ftab-store" className="p-gutter-lg rounded-md bg-card-white border border-border-subtle text-navy hover:border-jade text-right flex items-center justify-between font-title text-title-md">
                  <span>
                    فروشگاه دوره و کد تخفیف
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-[20px]">
                    chevron_left
                  </span>
                </button>
                {" "}
                <button type="button" onClick={(e) => runInline("switchFeatureTab('report')", e)} id="ftab-report" className="p-gutter-lg rounded-md bg-card-white border border-border-subtle text-navy hover:border-jade text-right flex items-center justify-between font-title text-title-md">
                  <span>
                    گزارش حضور و غیاب و کارنامه
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-[20px]">
                    chevron_left
                  </span>
                </button>
              </div>
              <div className="col-span-8 bg-card-white border border-border-subtle rounded-lg p-gutter-xl flex flex-col justify-between gap-gutter-lg">
                <div id="fpanel-live" className="flex flex-col gap-gutter-md">
                  <h3 className="font-headline text-headline-md text-navy">
                    کلاس زنده با امکانات کامل تعاملی
                  </h3>
                  <p className="font-body text-body-lg text-text-primary">
                    تخته سفید چندصفحه‌ای، اشتراک‌گذاری همزمان تصویر و فایل PDF، اتاقک‌های گروهی و امکان دست‌بلند کردن برای پرسش و پاسخ.
                  </p>
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrB5MsqHoysgaVh4QxBE2Hu2nuLFy98VMb_W7v6uUxjIw95cz97LHyGejaMy70ZdpMIl_RmEWIqJw2JXrqOaYgpW65T645ovmxKln1_rE4VvoAR6uaiu33HKBTAyTv92TlC_SKFZjfFlo7DrU3zd20lpW9_w_mwZU6hQgSr1hVRsqF0mM-xW7IACdNeNjYc5a-oX8-I8dl63XJ7W3uLNfF-rhFiwEz1KTkUYWeoyxsxoWLFMIzEVzf0Beu-JiA" alt="کلاس زنده" className="w-full h-64 object-cover rounded-md border border-border-subtle" />
                </div>
                <div id="fpanel-exam" hidden className="flex flex-col gap-gutter-md">
                  <h3 className="font-headline text-headline-md text-navy">
                    آزمون آنلاین با تصحیح خودکار
                  </h3>
                  <p className="font-body text-body-lg text-text-primary">
                    طراحی آزمون‌های زمان‌دار تستی و تشریحی، تصادفی‌سازی سوالات و صدور کارنامه تحلیلی بلافاصله پس از اتمام آزمون.
                  </p>
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrArKYJOiwKCo_5UF06FKlcYGttipQtEnZaCsvQIX0i2uyJTiDZRnrIHlXEDpL9PjGG9DMvNzbzxK7dWsARzrh1M-42AuZlYcJwm4YU6Lm10JmqCyPvNtnUJWbt4ba2uFyN8L9v18Sz48Kz0QbLgRJGOijrxoksgR4rjqzvOsbT6fPgoD5HiPYjyhzGvYQ1rryLGwnqaLwlRLc_082iVbfBSuu2QgDLetqSTWndvZLRi0Q33DNVolC-FI3DE" alt="آزمون آنلاین" className="w-full h-64 object-cover rounded-md border border-border-subtle" />
                </div>
                <div id="fpanel-store" hidden className="flex flex-col gap-gutter-md">
                  <h3 className="font-headline text-headline-md text-navy">
                    فروش دوره‌های ویدیویی و پکیج‌ها
                  </h3>
                  <p className="font-body text-body-lg text-text-primary">
                    تعریف کد تخفیف، فروش اقساطی یا نقدی، سبد خرید یکپارچه و دسترسی خودکار دانشجو بلافاصله پس از پرداخت.
                  </p>
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrDz7m5M-Jv7FdNhgNJOj_1x3x0wFTMu0Rbxi2CIEku53UlkceYl37tgRGe4GO5VferbsdxuI558YVoK3ZnP37ZW4mN1Tsqqz6uwdnBs8TVEbuNNDT69TDNoBLgG_Bg7pVQiVrI0_-nnwo-TNsPSAbcy71hKFZx5nVWxGKNFY-GYyGXpPrSiCr-LwNFY5UqeXlD77AgEznXMS2zriH9a50lflufl5pvypDLdQs96OH_ZviM4R00meA" alt="فروشگاه دوره" className="w-full h-64 object-cover rounded-md border border-border-subtle" />
                </div>
                <div id="fpanel-report" hidden className="flex flex-col gap-gutter-md">
                  <h3 className="font-headline text-headline-md text-navy">
                    پایش دقیق حضور و پیشرفت
                  </h3>
                  <p className="font-body text-body-lg text-text-primary">
                    ثبت خودکار ساعت ورود و خروج هر دانش‌پذیر، گزارش فعالیت در کلاس و خروجی اکسل با یک کلیک.
                  </p>
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrA2WE8upME4u8y7z4GvoULzc0O5as4SRbPpl9BOrMkqKICepiU9gH4uq9i-gSjh9BmeA6PCnvYGgFiozf33Svqi_DK3kN_hw_BeeUjRVzV0lQP255BqJ84z6zxyXEpK6NNPTIIx6WTseMB-mlphdnrYM9q52DOJmrjvHCVg0ikw3x7qBOmqAjPnIjCiI4jENGkzrs3xdKHreFMb_BDH3SMv-TYfd3I8IuiNgDlCjl3MDEVPwDrBZXPxq3JszIo" alt="گزارش حضور و غیاب" className="w-full h-64 object-cover rounded-md border border-border-subtle" />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="packages" className="bg-warm-white py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
            <div className="flex flex-wrap items-end justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-lg text-navy">
                  پکیج‌های کلاس آنلاین
                </h2>
                <p className="font-body text-body-lg text-light-on-surface-variant">
                  ظرفیت مورد نیاز خود را انتخاب کنید و بلافاصله کلاس خود را فعال سازید.
                </p>
              </div>
              <div className="inline-flex items-center rounded-md bg-card-white p-1 border border-border-subtle">
                <button type="button" onClick={(e) => runInline("setBilling('monthly')", e)} id="bill-monthly" className="px-gutter-md py-2 rounded font-label text-label-lg text-light-on-surface-variant">
                  ماهانه
                </button>
                {" "}
                <button type="button" onClick={(e) => runInline("setBilling('yearly')", e)} id="bill-yearly" className="px-gutter-md py-2 rounded font-label text-label-lg bg-jade-deep text-light-on-secondary">
                  سالانه (۲۰٪ تخفیف)
                </button>
              </div>
            </div>
            <div className="grid grid-cols-5 gap-gutter-md items-stretch">
              <article className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                <span className="font-label text-label-md text-jade-deep">
                  تست رایگان
                </span>
                <h3 className="font-title text-title-lg text-navy">
                  دموی رایگان
                </h3>
                <p className="font-headline text-headline-md text-navy">
                  ۰ تومان
                </p>
                <ul className="flex flex-col gap-2 font-body text-body-md text-text-primary flex-1">
                  <li>
                    تا ۵ کاربر همزمان
                  </li>
                  <li>
                    تخته سفید و چت
                  </li>
                  <li>
                    ۴۵ دقیقه جلسه تست
                  </li>
                </ul>
                <button type="button" onClick={(e) => runInline("addToCart('پکیج دموی رایگان', 0)", e)} className="w-full py-2.5 rounded-md border border-border-subtle text-navy hover:bg-pale-green font-label text-label-lg">
                  شروع دمو
                </button>
              </article>
              <article className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                  ۱۰ کاربر
                </span>
                <h3 className="font-title text-title-lg text-navy">
                  پکیج خصوصی
                </h3>
                <p className="pkg-price font-headline text-headline-md text-navy tabular-nums" data-m="۳۵۰,۰۰۰" data-y="۲۸۰,۰۰۰">
                  ۲۸۰,۰۰۰ تومان
                </p>
                <ul className="flex flex-col gap-2 font-body text-body-md text-text-primary flex-1">
                  <li>
                    ضبط ابری جلسات
                  </li>
                  <li>
                    ترافیک نیم‌بها
                  </li>
                  <li>
                    پشتیبانی تیکتی
                  </li>
                </ul>
                <button type="button" onClick={(e) => runInline("addToCart('پکیج ۱۰ کاربره کلاس آنلاین', 280000)", e)} className="w-full py-2.5 rounded-md bg-light-secondary text-light-on-secondary hover:bg-navy font-label text-label-lg">
                  افزودن به سبد خرید
                </button>
              </article>
              <article className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                  ۳۰ کاربر
                </span>
                <h3 className="font-title text-title-lg text-navy">
                  پکیج کلاس
                </h3>
                <p className="pkg-price font-headline text-headline-md text-navy tabular-nums" data-m="۷۹۰,۰۰۰" data-y="۶۳۰,۰۰۰">
                  ۶۳۰,۰۰۰ تومان
                </p>
                <ul className="flex flex-col gap-2 font-body text-body-md text-text-primary flex-1">
                  <li>
                    آزمون‌ساز کلاسی
                  </li>
                  <li>
                    حضور و غیاب خودکار
                  </li>
                  <li>
                    اتاقک‌های گروهی
                  </li>
                </ul>
                <button type="button" onClick={(e) => runInline("addToCart('پکیج ۳۰ کاربره کلاس آنلاین', 630000)", e)} className="w-full py-2.5 rounded-md bg-light-secondary text-light-on-secondary hover:bg-navy font-label text-label-lg">
                  افزودن به سبد خرید
                </button>
              </article>
              <article className="bg-card-white border-2 border-jade-deep rounded-lg p-gutter-lg flex flex-col gap-gutter-md relative">
                <span className="self-start px-2.5 py-0.5 rounded-full bg-matte-gold text-navy font-label text-label-md">
                  پیشنهاد ما
                </span>
                <h3 className="font-title text-title-lg text-navy tabular-nums">
                  پکیج ۵۰ کاربر
                </h3>
                <p className="pkg-price font-headline text-headline-md text-navy tabular-nums" data-m="۱,۲۰۰,۰۰۰" data-y="۹۶۰,۰۰۰">
                  ۹۶۰,۰۰۰ تومان
                </p>
                <ul className="flex flex-col gap-2 font-body text-body-md text-text-primary flex-1">
                  <li>
                    تمام امکانات کلاس
                  </li>
                  <li>
                    دامنه اختصاصی
                  </li>
                  <li>
                    پشتیبانی تلفنی
                  </li>
                </ul>
                <button type="button" onClick={(e) => runInline("addToCart('پکیج ۵۰ کاربره کلاس آنلاین', 960000)", e)} className="w-full py-2.5 rounded-md bg-navy text-light-on-primary hover:bg-jade-deep font-label text-label-lg">
                  افزودن به سبد خرید
                </button>
              </article>
              <article className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                  ۱۰۰ کاربر
                </span>
                <h3 className="font-title text-title-lg text-navy">
                  پکیج آموزشگاه
                </h3>
                <p className="pkg-price font-headline text-headline-md text-navy tabular-nums" data-m="۲,۱۰۰,۰۰۰" data-y="۱,۶۸۰,۰۰۰">
                  ۱,۶۸۰,۰۰۰ تومان
                </p>
                <ul className="flex flex-col gap-2 font-body text-body-md text-text-primary flex-1">
                  <li>
                    پنل مدیریت چند مدرس
                  </li>
                  <li>
                    گزارش‌گیری جامع
                  </li>
                  <li>
                    صدور فاکتور رسمی
                  </li>
                </ul>
                <button type="button" onClick={(e) => runInline("addToCart('پکیج ۱۰۰ کاربره آموزشگاه', 1680000)", e)} className="w-full py-2.5 rounded-md bg-light-secondary text-light-on-secondary hover:bg-navy font-label text-label-lg">
                  افزودن به سبد خرید
                </button>
              </article>
            </div>
            <div className="text-center">
              <a href="#consultation" className="inline-flex items-center gap-1.5 font-label text-label-lg text-jade-deep hover:underline">
                <span>
                  مشاهده همه ظرفیت‌ها (تا ۱,۰۰۰ کاربر همزمان)
                </span>
                {" "}
                <span className="material-symbols-outlined text-[18px]">
                  arrow_back
                </span>
              </a>
            </div>
          </div>
        </section>
        <section id="courses" className="bg-pale-green py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <h2 className="font-headline text-headline-lg text-navy">
                دوره‌های آماده خرید
              </h2>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <button type="button" className="px-gutter-md py-2 rounded-full bg-jade-deep text-light-on-secondary font-label text-label-md">
                  همه
                </button>
                {" "}
                <button type="button" className="px-gutter-md py-2 rounded-full bg-card-white border border-border-subtle text-navy font-label text-label-md">
                  طراحی محصول
                </button>
                {" "}
                <button type="button" className="px-gutter-md py-2 rounded-full bg-card-white border border-border-subtle text-navy font-label text-label-md">
                  برنامه‌نویسی
                </button>
                {" "}
                <button type="button" className="px-gutter-md py-2 rounded-full bg-card-white border border-border-subtle text-navy font-label text-label-md">
                  علم داده
                </button>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-gutter-lg items-stretch">
              <article className="bg-card-white border border-border-subtle rounded-lg overflow-hidden flex flex-col h-full">
                <div className="relative h-48 bg-warm-white">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrDz7m5M-Jv7FdNhgNJOj_1x3x0wFTMu0Rbxi2CIEku53UlkceYl37tgRGe4GO5VferbsdxuI558YVoK3ZnP37ZW4mN1Tsqqz6uwdnBs8TVEbuNNDT69TDNoBLgG_Bg7pVQiVrI0_-nnwo-TNsPSAbcy71hKFZx5nVWxGKNFY-GYyGXpPrSiCr-LwNFY5UqeXlD77AgEznXMS2zriH9a50lflufl5pvypDLdQs96OH_ZviM4R00meA" alt="طراحی رابط کاربری" className="w-full h-full object-cover" />
                  {" "}
                  <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-matte-gold text-navy font-label text-label-md tabular-nums">
                    ۲۰٪ تخفیف
                  </span>
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                  <h3 className="font-title text-title-lg text-navy">
                    اصول طراحی رابط کاربری و دیزاین‌سیستم
                  </h3>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    مدرس: دکتر سارا محمدی
                  </span>
                  <div className="flex items-center justify-between pt-gutter-md border-t border-border-subtle mt-auto">
                    <div className="flex flex-col">
                      <span className="font-label text-label-md text-light-on-surface-variant line-through tabular-nums">
                        ۳,۰۶۰,۰۰۰ تومان
                      </span>
                      {" "}
                      <span className="font-title text-title-md text-navy tabular-nums">
                        ۲,۴۵۰,۰۰۰ تومان
                      </span>
                    </div>
                    <button type="button" onClick={(e) => runInline("addToCart('دوره طراحی رابط کاربری', 2450000)", e)} className="px-gutter-md py-2 rounded-md bg-light-secondary text-light-on-secondary hover:bg-navy font-label text-label-md">
                      افزودن به سبد
                    </button>
                  </div>
                </div>
              </article>
              <article className="bg-card-white border border-border-subtle rounded-lg overflow-hidden flex flex-col h-full">
                <div className="relative h-48 bg-warm-white">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrDOSd0CR1KpiE53qdpNUyps27wGejzz-rmfSyOZQ8Lj6gHfdG3M50cHylAF7_io-50k_GonSX5195GPcc4bp2xusEwCYzL7hkN-Lo7NFAR3-GMyd9t1zfsP8U0joIT4I0JsxrKugExhTYq-ug8d6YVfpBxwlSEH8a6b4S2IKDw2uOsNTd1skzRaPSvXkOMdIoJtSdQPI3_YlUMpR3e9oQxSUPHPr4e2rwS0yR-mLXfMNW4mIqfTgw" alt="معماری فرانت‌اند" className="w-full h-full object-cover" />
                  {" "}
                  <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-matte-gold text-navy font-label text-label-md tabular-nums">
                    ۱۵٪ تخفیف
                  </span>
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                  <h3 className="font-title text-title-lg text-navy">
                    معماری فرانت‌اند با ریکت و تایپ‌اسکریپت
                  </h3>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    مدرس: امیرحسین کریمی
                  </span>
                  <div className="flex items-center justify-between pt-gutter-md border-t border-border-subtle mt-auto">
                    <div className="flex flex-col">
                      <span className="font-label text-label-md text-light-on-surface-variant line-through tabular-nums">
                        ۳,۴۰۰,۰۰۰ تومان
                      </span>
                      {" "}
                      <span className="font-title text-title-md text-navy tabular-nums">
                        ۲,۹۰۰,۰۰۰ تومان
                      </span>
                    </div>
                    <button type="button" onClick={(e) => runInline("addToCart('دوره معماری فرانت‌اند', 2900000)", e)} className="px-gutter-md py-2 rounded-md bg-light-secondary text-light-on-secondary hover:bg-navy font-label text-label-md">
                      افزودن به سبد
                    </button>
                  </div>
                </div>
              </article>
              <article className="bg-card-white border border-border-subtle rounded-lg overflow-hidden flex flex-col h-full">
                <div className="relative h-48 bg-warm-white">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrA2WE8upME4u8y7z4GvoULzc0O5as4SRbPpl9BOrMkqKICepiU9gH4uq9i-gSjh9BmeA6PCnvYGgFiozf33Svqi_DK3kN_hw_BeeUjRVzV0lQP255BqJ84z6zxyXEpK6NNPTIIx6WTseMB-mlphdnrYM9q52DOJmrjvHCVg0ikw3x7qBOmqAjPnIjCiI4jENGkzrs3xdKHreFMb_BDH3SMv-TYfd3I8IuiNgDlCjl3MDEVPwDrBZXPxq3JszIo" alt="تحلیل داده با پایتون" className="w-full h-full object-cover" />
                  {" "}
                  <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-matte-gold text-navy font-label text-label-md tabular-nums">
                    ۲۵٪ تخفیف
                  </span>
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                  <h3 className="font-title text-title-lg text-navy">
                    تحلیل داده کاربردی با پایتون و پانداس
                  </h3>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    مدرس: کیانوش بهرامی
                  </span>
                  <div className="flex items-center justify-between pt-gutter-md border-t border-border-subtle mt-auto">
                    <div className="flex flex-col">
                      <span className="font-label text-label-md text-light-on-surface-variant line-through tabular-nums">
                        ۲,۸۶۰,۰۰۰ تومان
                      </span>
                      {" "}
                      <span className="font-title text-title-md text-navy tabular-nums">
                        ۲,۱۵۰,۰۰۰ تومان
                      </span>
                    </div>
                    <button type="button" onClick={(e) => runInline("addToCart('دوره تحلیل داده با پایتون', 2150000)", e)} className="px-gutter-md py-2 rounded-md bg-light-secondary text-light-on-secondary hover:bg-navy font-label text-label-md">
                      افزودن به سبد
                    </button>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="bg-warm-white border-y border-border-subtle py-gutter-xl">
          <div className="max-w-[1200px] mx-auto px-gutter-lg grid grid-cols-4 gap-gutter-lg">
            <div className="flex items-center gap-gutter-md">
              <span className="w-11 h-11 rounded-full bg-pale-green text-jade-deep flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined">
                  lock
                </span>
              </span>
              <div>
                <h3 className="font-title text-title-md text-navy">
                  پرداخت امن شتابی
                </h3>
                <p className="font-label text-label-md text-light-on-surface-variant">
                  درگاه بانکی رمزنگاری‌شده
                </p>
              </div>
            </div>
            <div className="flex items-center gap-gutter-md">
              <span className="w-11 h-11 rounded-full bg-pale-green text-jade-deep flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined">
                  flash_on
                </span>
              </span>
              <div>
                <h3 className="font-title text-title-md text-navy">
                  فعال‌سازی آنی
                </h3>
                <p className="font-label text-label-md text-light-on-surface-variant">
                  دسترسی فوری پس از خرید
                </p>
              </div>
            </div>
            <div className="flex items-center gap-gutter-md">
              <span className="w-11 h-11 rounded-full bg-pale-green text-jade-deep flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined">
                  receipt_long
                </span>
              </span>
              <div>
                <h3 className="font-title text-title-md text-navy">
                  صدور فاکتور رسمی
                </h3>
                <p className="font-label text-label-md text-light-on-surface-variant">
                  ویژه سازمان‌ها و مدارس
                </p>
              </div>
            </div>
            <div className="flex items-center gap-gutter-md">
              <span className="w-11 h-11 rounded-full bg-pale-green text-jade-deep flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined">
                  support_agent
                </span>
              </span>
              <div>
                <h3 className="font-title text-title-md text-navy">
                  پشتیبانی تخصصی
                </h3>
                <p className="font-label text-label-md text-light-on-surface-variant">
                  پاسخ‌گویی در روزهای کاری
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-pale-green py-section-sm">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex items-center justify-between gap-gutter-lg">
            <span className="font-title text-title-md text-navy shrink-0">
              مشتریان و همکاران آموزشی:
            </span>
            <div className="flex items-center gap-gutter-md overflow-hidden">
              <span className="px-gutter-lg py-2.5 rounded-md bg-card-white border border-border-subtle font-label text-label-lg text-navy">
                موسسه آموزش عالی
              </span>
              {" "}
              <span className="px-gutter-lg py-2.5 rounded-md bg-card-white border border-border-subtle font-label text-label-lg text-navy">
                دبیرستان نمونه
              </span>
              {" "}
              <span className="px-gutter-lg py-2.5 rounded-md bg-card-white border border-border-subtle font-label text-label-lg text-navy">
                آموزشگاه فناوری
              </span>
              {" "}
              <span className="px-gutter-lg py-2.5 rounded-md bg-card-white border border-border-subtle font-label text-label-lg text-navy">
                مرکز زبان
              </span>
            </div>
          </div>
        </section>
        <section id="articles" className="bg-warm-white py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-lg text-navy">
                تازه‌ترین مقاله‌های آموزشی
              </h2>
              <Link to="/blog" className="inline-flex items-center gap-1 font-label text-label-lg text-jade-deep hover:underline">
                <span>
                  مقاله‌های بیشتر
                </span>
                {" "}
                <span className="material-symbols-outlined text-[18px]">
                  arrow_back
                </span>
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-gutter-lg">
              <article className="bg-card-white border border-border-subtle rounded-lg overflow-hidden flex flex-col">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrCZCcA-hlnIt0bHmYAwIhmYjv0HEr8lymxOaeGSwIJoVIUkSFz6qblZFWSCuZBMlCHxXUnvw64urZ-Z4PF8VGRr56v4nzI4l-AclbhvP-R2ppEmAohQGZDBzbz4nafIeiSRLgbiXi4DNKCNn3tZr0PKXQWjOj02eo5KSgC5ow_9_6C7KK1zIZhaPVqOnvlneZqSmUAgU_6IcPlmMdQIUC9Y3C0SPMwV076a6ByYHd8eY88ogj9flNUIg6oKkw" alt="راهنمای برگزاری کلاس تعاملی" className="w-full h-44 object-cover" />
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-jade-deep tabular-nums">
                    ۱۴ آذر ۱۴۰۵
                  </span>
                  <h3 className="font-title text-title-md text-navy">
                    چگونه مشارکت دانش‌آموزان را در کلاس آنلاین افزایش دهیم؟
                  </h3>
                </div>
              </article>
              <article className="bg-card-white border border-border-subtle rounded-lg overflow-hidden flex flex-col">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrArKYJOiwKCo_5UF06FKlcYGttipQtEnZaCsvQIX0i2uyJTiDZRnrIHlXEDpL9PjGG9DMvNzbzxK7dWsARzrh1M-42AuZlYcJwm4YU6Lm10JmqCyPvNtnUJWbt4ba2uFyN8L9v18Sz48Kz0QbLgRJGOijrxoksgR4rjqzvOsbT6fPgoD5HiPYjyhzGvYQ1rryLGwnqaLwlRLc_082iVbfBSuu2QgDLetqSTWndvZLRi0Q33DNVolC-FI3DE" alt="طراحی آزمون استاندارد" className="w-full h-44 object-cover" />
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-jade-deep tabular-nums">
                    ۹ آذر ۱۴۰۵
                  </span>
                  <h3 className="font-title text-title-md text-navy">
                    اصول طراحی آزمون آنلاین عادلانه و بدون خطا
                  </h3>
                </div>
              </article>
              <article className="bg-card-white border border-border-subtle rounded-lg overflow-hidden flex flex-col">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrAYdGVvo1NIxT0RzXWm4biVx5EBL5I7Qjf2mdi4gILZkXNxV4rrW6Sae27sBYGN4TcAlAQdZUyjEKOXtictn2U_JoFOW_bAtRQPTTF8g31CtwVFFss8ji57X84k3V0ShWcuI3fUNxL9ug1GQsH6rDa_s2k3bYqBQCFH7B3AMurhkA2u6EmzR6Uh1MdexB_gW9uRpF9twtIsp5ivFlvD12BgEcDYjWave_nZdFy7wONoo0onCCvgAw" alt="برگزاری وبینار موفق" className="w-full h-44 object-cover" />
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-jade-deep tabular-nums">
                    ۲ آذر ۱۴۰۵
                  </span>
                  <h3 className="font-title text-title-md text-navy">
                    چک‌لیست تجهیزات ساده برای ضبط دوره‌های باکیفیت
                  </h3>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section id="consultation" className="bg-pale-green py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg grid grid-cols-12 gap-gutter-xl items-start">
            <div className="col-span-7 flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-navy">
                پرسش‌های متداول خرید و راه‌اندازی
              </h2>
              <div className="bg-card-white border border-border-subtle rounded-md overflow-hidden">
                <button type="button" onClick={(e) => runInline("toggleStoreFaq('sfaq-1')", e)} className="w-full p-gutter-lg flex items-center justify-between text-right">
                  <span className="font-title text-title-md text-navy">
                    پس از خرید پکیج، چقدر طول می‌کشد تا کلاس فعال شود؟
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-jade-deep">
                    expand_more
                  </span>
                </button>
                <div id="sfaq-1" className="px-gutter-lg pb-gutter-lg font-body text-body-md text-text-primary border-t border-border-subtle pt-gutter-md">
                  بلافاصله پس از تایید پرداخت آنلاین، پنل اختصاصی و لینک کلاس شما آماده استفاده است.
                </div>
              </div>
              <div className="bg-card-white border border-border-subtle rounded-md overflow-hidden">
                <button type="button" onClick={(e) => runInline("toggleStoreFaq('sfaq-2')", e)} className="w-full p-gutter-lg flex items-center justify-between text-right">
                  <span className="font-title text-title-md text-navy">
                    آیا می‌توانم در میانه دوره ظرفیت پکیج را ارتقا دهم؟
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-navy">
                    chevron_left
                  </span>
                </button>
                <div id="sfaq-2" hidden className="px-gutter-lg pb-gutter-lg font-body text-body-md text-text-primary border-t border-border-subtle pt-gutter-md">
                  بله، در هر زمان می‌توانید تنها با پرداخت مابه‌التفاوت، ظرفیت کلاس خود را افزایش دهید.
                </div>
              </div>
            </div>
            <div className="col-span-5 bg-card-white border border-border-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-10 h-10 rounded-full bg-jade-tint text-jade-deep flex items-center justify-center">
                  <span className="material-symbols-outlined">
                    chat
                  </span>
                </span>
                <div>
                  <h3 className="font-title text-title-lg text-navy">
                    مشاوره و گفت‌وگوی آنلاین
                  </h3>
                  <span className="font-label text-label-md text-jade-deep">
                    پاسخ‌گویی سریع کارشناسان فروش
                  </span>
                </div>
              </div>
              <input type="text" placeholder="نام و شماره تماس شما..." className="w-full rounded-md border border-border-subtle bg-warm-white px-gutter-md py-2.5 text-body-md text-text-primary focus:border-jade focus:ring-jade" />
              {" "}
              <button type="button" className="w-full py-3 rounded-md bg-navy text-light-on-primary hover:bg-jade-deep transition-colors font-label text-label-lg">
                شروع گفت‌وگو و مشاوره
              </button>
            </div>
          </div>
        </section>
      </main>
      <div className="bg-pale-green">
        <svg viewBox="0 0 1440 60" className="w-full h-12 block" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,32 C360,64 1080,0 1440,32 L1440,60 L0,60 Z" fill="#263B50" />
        </svg>
      </div>
      <footer className="bg-navy text-light-on-primary pt-gutter-xl pb-gutter-xl">
        <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-12 gap-gutter-lg pb-gutter-xl border-b border-light-on-primary/15">
            <div className="col-span-4 flex flex-col gap-gutter-md">
              <span className="font-title text-title-lg text-light-on-primary">
                خبرنامه آکادمی نوین
              </span>
              <p className="font-body text-body-md text-pale-green">
                از جدیدترین تخفیف‌های پکیج‌ها و دوره‌ها باخبر شوید.
              </p>
              <div className="flex gap-2">
                <input type="email" placeholder="ایمیل شما..." className="flex-1 rounded-md border border-light-on-primary/20 bg-light-on-primary/10 px-3 py-2 text-body-md text-light-on-primary placeholder:text-pale-green" />
                {" "}
                <button type="button" className="px-gutter-md py-2 rounded-md bg-jade-deep text-light-on-secondary font-label text-label-lg">
                  عضویت
                </button>
              </div>
            </div>
            <div className="col-span-2 flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-light-on-primary">
                لینک‌های مهم
              </h3>
              <a href="#packages" className="font-body text-body-md text-pale-green hover:underline">
                پکیج کلاس آنلاین
              </a>
              {" "}
              <a href="#courses" className="font-body text-body-md text-pale-green hover:underline">
                دوره‌های تخصصی
              </a>
              {" "}
              <a href="#articles" className="font-body text-body-md text-pale-green hover:underline">
                وبلاگ
              </a>
            </div>
            <div className="col-span-3 flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-light-on-primary">
                تماس و پشتیبانی
              </h3>
              <p className="font-body text-body-md text-pale-green tabular-nums">
                تلفن: ۰۲۱-۸۸۴۵۱۲۰۰
              </p>
              <p className="font-body text-body-md text-pale-green">
                ایمیل: support@novin.ir
              </p>
            </div>
            <div className="col-span-3 flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-light-on-primary">
                نماد اعتماد
              </h3>
              <div className="bg-light-on-primary/10 border border-light-on-primary/20 rounded-md p-3 flex items-center gap-2 text-pale-green">
                <span className="material-symbols-outlined text-matte-gold">
                  verified_user
                </span>
                {" "}
                <span className="font-label text-label-md">
                  نماد اعتماد الکترونیکی
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between text-pale-green">
            <p className="font-label text-label-md">
              © ۱۴۰۵ آکادمی نوین. تمامی حقوق محفوظ است.
            </p>
            <div className="flex items-center gap-gutter-md">
              <a href="#" className="font-label text-label-md hover:underline" onClick={(e) => e.preventDefault()}>
                تلگرام
              </a>
              {" "}
              <a href="#" className="font-label text-label-md hover:underline" onClick={(e) => e.preventDefault()}>
                اینستاگرام
              </a>
              {" "}
              <a href="#" className="font-label text-label-md hover:underline" onClick={(e) => e.preventDefault()}>
                لینکدین
              </a>
            </div>
          </div>
        </div>
      </footer>
      <div id="cart-drawer" hidden className="fixed inset-0 z-50 bg-navy/50 flex justify-end">
        <div className="w-96 bg-card-white h-full p-gutter-lg flex flex-col justify-between">
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between pb-gutter-sm border-b border-border-subtle">
              <h2 className="font-title text-title-lg text-navy">
                سبد خرید
              </h2>
              <button type="button" onClick={(e) => runInline("toggleCart(false)", e)} aria-label="بستن سبد خرید" className="w-8 h-8 rounded-full bg-warm-white text-navy flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px]">
                  close
                </span>
              </button>
            </div>
            <div id="cart-items" className="flex flex-col gap-gutter-sm">
              <div className="bg-warm-white border border-border-subtle rounded-md p-3 flex items-center justify-between">
                <div>
                  <p className="font-title text-title-md text-navy">
                    پکیج ۵۰ کاربره کلاس آنلاین
                  </p>
                  <span className="font-label text-label-md text-jade-deep tabular-nums">
                    ۹۶۰,۰۰۰ تومان
                  </span>
                </div>
                <span className="material-symbols-outlined text-light-on-surface-variant text-[18px]">
                  delete_outline
                </span>
              </div>
              <div className="bg-warm-white border border-border-subtle rounded-md p-3 flex items-center justify-between">
                <div>
                  <p className="font-title text-title-md text-navy">
                    دوره طراحی رابط کاربری
                  </p>
                  <span className="font-label text-label-md text-jade-deep tabular-nums">
                    ۲,۴۵۰,۰۰۰ تومان
                  </span>
                </div>
                <span className="material-symbols-outlined text-light-on-surface-variant text-[18px]">
                  delete_outline
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-gutter-md pt-gutter-md border-t border-border-subtle">
            <div className="flex gap-2">
              <input type="text" placeholder="کد تخفیف دارید؟" className="flex-1 rounded border border-border-subtle bg-warm-white px-3 py-2 text-body-md text-navy" />
              {" "}
              <button type="button" className="px-3 py-2 rounded bg-pale-green text-navy font-label text-label-md">
                اعمال
              </button>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-body text-body-md text-light-on-surface-variant">
                جمع کل
              </span>
              {" "}
              <span className="font-title text-title-lg text-navy tabular-nums">
                ۳,۴۱۰,۰۰۰ تومان
              </span>
            </div>
            <button type="button" className="w-full py-3 rounded-md bg-light-secondary text-light-on-secondary font-label text-label-lg" onClick={() => navigate("/register/1")}>
              تکمیل خرید و پرداخت
            </button>
          </div>
        </div>
      </div>
      <div id="cart-toast" hidden className="fixed bottom-6 left-6 z-50 bg-navy text-light-on-primary px-gutter-lg py-3 rounded-md shadow-lg flex items-center gap-gutter-sm">
        <span className="material-symbols-outlined text-matte-gold">
          check_circle
        </span>
        {" "}
        <span id="toast-msg" className="font-label text-label-lg">
          به سبد خرید اضافه شد
        </span>
      </div>
    </div>
  )
}
