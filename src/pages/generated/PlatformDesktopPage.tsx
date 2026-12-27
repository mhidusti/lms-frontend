import { Link } from 'react-router-dom'
import { runInline, useLegacyScript } from '../../lib/legacy'

const SCRIPT = "var selectedMonths = 12;\n    function toPersianDigits(num) {\n      var digits = ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹'];\n      return num.toString().replace(/\\d/g, function(d) { return digits[d]; });\n    }\n    function updatePricing() {\n      var users = parseInt(document.getElementById('user-slider').value, 10);\n      document.getElementById('user-count-label').textContent = toPersianDigits(users) + ' کاربر';\n      var baseMonthly = users * 30000;\n      var discount = selectedMonths === 12 ? 0.8 : selectedMonths === 6 ? 0.9 : selectedMonths === 3 ? 0.95 : 1;\n      var finalMonthly = Math.round(baseMonthly * discount);\n      document.getElementById('price-display').textContent = toPersianDigits(finalMonthly.toLocaleString('en-US'));\n    }\n    function setDuration(months, btn) {\n      selectedMonths = months;\n      document.querySelectorAll('.dur-btn').forEach(function(b) {\n        b.className = 'dur-btn py-2.5 rounded-md border border-border-subtle bg-warm-white text-navy font-label text-label-lg';\n      });\n      btn.className = 'dur-btn py-2.5 rounded-md bg-navy text-light-on-primary font-label text-label-lg';\n      updatePricing();\n    }\n    function switchOverviewTab(key) {\n      ['class', 'admin', 'report'].forEach(function(k) {\n        document.getElementById('tab-panel-' + k).hidden = k !== key;\n        document.getElementById('tab-btn-' + k).className = k === key\n          ? 'px-gutter-md py-2 rounded font-label text-label-lg bg-navy text-light-on-primary'\n          : 'px-gutter-md py-2 rounded font-label text-label-lg text-light-on-surface-variant hover:text-navy';\n      });\n    }\n    function toggleFaq(id) {\n      document.getElementById(id).hidden = !document.getElementById(id).hidden;\n    }"

export default function PlatformDesktopPage() {
  useLegacyScript(SCRIPT)
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-screen flex flex-col">
      <div className="bg-jade-deep text-light-on-secondary py-2 px-gutter-lg">
        <div className="max-w-[1200px] mx-auto flex items-center justify-center gap-gutter-sm text-center">
          <span className="px-2 py-0.5 rounded-full bg-matte-gold text-navy font-label text-label-md">
            پیشنهاد ترم جدید
          </span>
          <p data-design-text-token="label-lg" className="font-label text-label-lg">
            تخفیف ویژه راه‌اندازی سامانه کلاس آنلاین برای مدارس و آموزشگاه‌ها در ترم زمستان ۱۴۰۵
          </p>
          <a href="#pricing" className="underline font-label text-label-lg hover:text-gold-tint">
            مشاهده تعرفه‌ها
          </a>
        </div>
      </div>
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
              <span data-design-text-token="title-lg" className="font-title text-title-lg text-navy">
                آکادمی نوین
              </span>
            </Link>
            <nav className="flex items-center gap-gutter-lg" aria-label="منوی اصلی">
              <a href="#classroom" data-design-text-token="label-lg" className="font-label text-label-lg text-navy hover:text-jade-deep transition-colors">
                کلاس آنلاین
              </a>
              {" "}
              <a href="#overview" data-design-text-token="label-lg" className="font-label text-label-lg text-light-on-surface-variant hover:text-navy transition-colors">
                دوره‌ها
              </a>
              {" "}
              <a href="#modes" data-design-text-token="label-lg" className="font-label text-label-lg text-light-on-surface-variant hover:text-navy transition-colors">
                آزمون
              </a>
              {" "}
              <a href="#modes" data-design-text-token="label-lg" className="font-label text-label-lg text-light-on-surface-variant hover:text-navy transition-colors">
                وبینار
              </a>
              {" "}
              <a href="#pricing" data-design-text-token="label-lg" className="font-label text-label-lg text-light-on-surface-variant hover:text-navy transition-colors">
                تعرفه‌ها
              </a>
              {" "}
              <a href="#faq" data-design-text-token="label-lg" className="font-label text-label-lg text-light-on-surface-variant hover:text-navy transition-colors">
                درباره ما
              </a>
            </nav>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <a href="#overview" className="px-gutter-md py-2.5 rounded-md border border-border-subtle text-navy hover:bg-pale-green font-label text-label-lg transition-colors">
              مشاهده دمو
            </a>
            {" "}
            <a href="#pricing" className="px-gutter-lg py-2.5 rounded-md bg-light-secondary text-light-on-secondary hover:bg-navy font-label text-label-lg transition-colors">
              ورود / ثبت‌نام
            </a>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="bg-navy text-light-on-primary py-section-lg overflow-hidden">
          <div className="max-w-[1200px] mx-auto px-gutter-lg grid grid-cols-12 gap-gutter-xl items-center">
            <div className="col-span-5 flex flex-col gap-gutter-lg">
              <h1 className="font-display text-display-lg text-light-on-primary flex flex-col gap-1">
                <span>
                  کلاس آنلاین،
                </span>
                {" "}
                <span className="text-matte-gold">
                  ساده و هوشمند
                </span>
              </h1>
              <p data-design-text-token="body-lg" className="font-body text-body-lg text-pale-green">
                پلتفرم یکپارچه آموزش آنلاین برای اساتید، مدارس و دانشگاه‌ها؛ از برگزاری کلاس زنده و آزمون تا مدیریت تکالیف و حضور و غیاب خودکار.
              </p>
              <div className="flex items-center gap-gutter-md pt-gutter-sm">
                <a href="#pricing" className="inline-flex items-center justify-center px-gutter-xl py-3.5 rounded-md bg-light-secondary text-light-on-secondary hover:bg-card-white hover:text-navy transition-colors font-label text-label-lg">
                  شروع رایگان
                </a>
                {" "}
                <a href="#overview" className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-3.5 rounded-md border border-light-on-primary/30 text-light-on-primary hover:bg-light-on-primary/10 transition-colors font-label text-label-lg">
                  <span className="material-symbols-outlined text-[20px]">
                    play_circle
                  </span>
                  {" "}
                  <span>
                    مشاهده دمو
                  </span>
                </a>
              </div>
            </div>
            <div className="col-span-7 relative">
              <div className="bg-card-white text-text-primary rounded-lg border border-border-subtle p-gutter-md shadow-lg">
                <div className="flex items-center justify-between pb-gutter-sm border-b border-border-subtle">
                  <div className="flex items-center gap-gutter-sm">
                    <span className="w-2.5 h-2.5 rounded-full bg-matte-gold"></span>
                    {" "}
                    <span className="font-title text-title-md text-navy">
                      کلاس مبانی طراحی محصول — جلسه ششم
                    </span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-jade-tint text-jade-deep font-label text-label-md">
                    در حال پخش زنده
                  </span>
                </div>
                <div className="grid grid-cols-12 gap-gutter-md pt-gutter-md">
                  <div className="col-span-8 bg-warm-white rounded-md border border-border-subtle p-gutter-md flex flex-col justify-between min-h-[240px]">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-md text-light-on-surface-variant">
                        تخته سفید تعاملی
                      </span>
                      <div className="flex items-center gap-1.5 text-navy">
                        <span className="material-symbols-outlined text-[18px]">
                          draw
                        </span>
                        {" "}
                        <span className="material-symbols-outlined text-[18px]">
                          text_fields
                        </span>
                        {" "}
                        <span className="material-symbols-outlined text-[18px]">
                          shapes
                        </span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-gutter-sm my-auto">
                      <div className="bg-card-white border border-border-subtle rounded p-3">
                        <span className="font-label text-label-md text-jade-deep">
                          گام ۱
                        </span>
                        <p className="font-title text-title-md text-navy">
                          تعریف مسئله کاربر
                        </p>
                      </div>
                      <div className="bg-pale-green border border-border-subtle rounded p-3">
                        <span className="font-label text-label-md text-navy">
                          گام ۲
                        </span>
                        <p className="font-title text-title-md text-navy">
                          ساخت جریان تعاملی
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-gutter-xs border-t border-border-subtle text-light-on-surface-variant font-label text-label-md">
                      <span>
                        اسلاید ۲ از ۱۲
                      </span>
                      {" "}
                      <span className="tabular-nums">
                        ۰۱:۱۴:۲۰
                      </span>
                    </div>
                  </div>
                  <div className="col-span-4 flex flex-col gap-gutter-sm">
                    <div className="relative rounded-md overflow-hidden border border-border-subtle h-28 bg-pale-green">
                      <img src="https://lh3.googleusercontent.com/aida/ALJJyrBMoXUvukUs7JCVPauNW1zpyXAV7OxSKnmBRXV7AZD2EcVB77kVaNrXVySKzm9goxTwdIbNxCLezMhSK9F3jL8qxNey6kateP2Uf07JxRknUypi1cD1e_iWL0L8IMvXc40VfDnXuYpoVo8TOqkltccCtwNqFY0BDqfCXmsdrAyX9VsyMufimYr3vZ1UpwOooC3Ug0UrG9nSoPElgsqhhiTM4-aJa8KQWz2dA3lJPGbCmY4aHW0s" alt="ویدیو مدرس" className="w-full h-full object-cover" />
                      {" "}
                      <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-navy/85 text-light-on-primary font-label text-label-md">
                        دکتر سارا محمدی
                      </span>
                    </div>
                    <div className="bg-warm-white rounded-md border border-border-subtle p-2.5 flex flex-col gap-1.5 flex-1">
                      <div className="flex items-center justify-between border-b border-border-subtle pb-1">
                        <span className="font-label text-label-md text-navy">
                          گفت‌وگو
                        </span>
                        {" "}
                        <span className="font-label text-label-md text-jade-deep tabular-nums">
                          ۲۸ نفر حاضر
                        </span>
                      </div>
                      <p className="font-body text-body-md text-text-primary">
                        فایل تمرین در بخش تکالیف قرار گرفت.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-gutter-sm mt-gutter-md justify-end">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card-white text-navy border border-border-subtle font-label text-label-md shadow-sm">
                  <span className="material-symbols-outlined text-[16px] text-jade-deep">
                    fact_check
                  </span>
                  {" "}
                  حضور و غیاب خودکار
                </span>
                {" "}
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card-white text-navy border border-border-subtle font-label text-label-md shadow-sm">
                  <span className="material-symbols-outlined text-[16px] text-matte-gold">
                    radio_button_checked
                  </span>
                  {" "}
                  ضبط ابری کلاس
                </span>
                {" "}
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card-white text-navy border border-border-subtle font-label text-label-md shadow-sm">
                  <span className="material-symbols-outlined text-[16px] text-jade-deep">
                    quiz
                  </span>
                  {" "}
                  آزمونک کلاسی
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-warm-white border-b border-border-subtle py-gutter-xl">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-wrap items-center justify-between gap-gutter-lg">
            <p data-design-text-token="label-lg" className="font-label text-label-lg text-light-on-surface-variant">
              مورد اعتماد مدارس، آموزشگاه‌ها و مراکز آموزش عالی
            </p>
            <div className="flex items-center gap-gutter-md">
              <div className="w-12 h-12 rounded-full bg-card-white border border-border-subtle flex items-center justify-center text-navy font-label text-label-md">
                دانشگاه
              </div>
              <div className="w-12 h-12 rounded-full bg-card-white border border-border-subtle flex items-center justify-center text-navy font-label text-label-md">
                دبیرستان
              </div>
              <div className="w-12 h-12 rounded-full bg-card-white border border-border-subtle flex items-center justify-center text-navy font-label text-label-md">
                آموزشگاه
              </div>
              <div className="w-12 h-12 rounded-full bg-card-white border border-border-subtle flex items-center justify-center text-navy font-label text-label-md">
                پژوهشکده
              </div>
              <div className="w-12 h-12 rounded-full bg-card-white border border-border-subtle flex items-center justify-center text-navy font-label text-label-md">
                آکادمی
              </div>
            </div>
          </div>
        </section>
        <section id="overview" className="bg-pale-green py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
            <div className="flex flex-wrap items-end justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-navy">
                  کلاس و مدیریت آن در یک نگاه
                </h2>
                <p data-design-text-token="body-lg" className="font-body text-body-lg text-text-primary">
                  هر آنچه برای تدریس زنده، مدیریت دانش‌پذیران و گزارش‌گیری دقیق نیاز دارید.
                </p>
              </div>
              <div className="inline-flex items-center rounded-md bg-card-white p-1 border border-border-subtle" role="tablist">
                <button type="button" onClick={(e) => runInline("switchOverviewTab('class')", e)} id="tab-btn-class" className="px-gutter-md py-2 rounded font-label text-label-lg bg-navy text-light-on-primary">
                  محیط کلاس
                </button>
                {" "}
                <button type="button" onClick={(e) => runInline("switchOverviewTab('admin')", e)} id="tab-btn-admin" className="px-gutter-md py-2 rounded font-label text-label-lg text-light-on-surface-variant hover:text-navy">
                  پنل مدیریت
                </button>
                {" "}
                <button type="button" onClick={(e) => runInline("switchOverviewTab('report')", e)} id="tab-btn-report" className="px-gutter-md py-2 rounded font-label text-label-lg text-light-on-surface-variant hover:text-navy">
                  گزارش حضور و غیاب
                </button>
              </div>
            </div>
            <div id="tab-panel-class" className="grid grid-cols-12 gap-gutter-xl items-center bg-card-white border border-border-subtle rounded-lg p-gutter-xl">
              <div className="col-span-5 flex flex-col gap-gutter-md">
                <h3 data-design-text-token="headline-md" className="font-headline text-headline-md text-navy">
                  محیط کلاس بدون نیاز به نصب
                </h3>
                <ul className="flex flex-col gap-gutter-md">
                  <li className="flex items-start gap-gutter-sm">
                    <span className="material-symbols-outlined text-[20px] text-jade-deep mt-0.5">
                      check_circle
                    </span>
                    {" "}
                    <span className="font-body text-body-md text-text-primary">
                      ورود مستقیم دانش‌آموزان با یک لینک در مرورگر موبایل و دسکتاپ
                    </span>
                  </li>
                  <li className="flex items-start gap-gutter-sm">
                    <span className="material-symbols-outlined text-[20px] text-jade-deep mt-0.5">
                      check_circle
                    </span>
                    {" "}
                    <span className="font-body text-body-md text-text-primary">
                      کیفیت صدای شفاف حتی با اینترنت‌های محدود و کم‌سرعت
                    </span>
                  </li>
                  <li className="flex items-start gap-gutter-sm">
                    <span className="material-symbols-outlined text-[20px] text-jade-deep mt-0.5">
                      check_circle
                    </span>
                    {" "}
                    <span className="font-body text-body-md text-text-primary">
                      کنترل کامل دسترسی میکروفون، چت و تخته سفید توسط مدرس
                    </span>
                  </li>
                </ul>
              </div>
              <div className="col-span-7 bg-warm-white border border-border-subtle rounded-md p-gutter-md">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrB5MsqHoysgaVh4QxBE2Hu2nuLFy98VMb_W7v6uUxjIw95cz97LHyGejaMy70ZdpMIl_RmEWIqJw2JXrqOaYgpW65T645ovmxKln1_rE4VvoAR6uaiu33HKBTAyTv92TlC_SKFZjfFlo7DrU3zd20lpW9_w_mwZU6hQgSr1hVRsqF0mM-xW7IACdNeNjYc5a-oX8-I8dl63XJ7W3uLNfF-rhFiwEz1KTkUYWeoyxsxoWLFMIzEVzf0Beu-JiA" alt="نمای محیط کلاس آنلاین" className="w-full h-72 object-cover rounded" />
              </div>
            </div>
            <div id="tab-panel-admin" hidden className="grid grid-cols-12 gap-gutter-xl items-center bg-card-white border border-border-subtle rounded-lg p-gutter-xl">
              <div className="col-span-5 flex flex-col gap-gutter-md">
                <h3 data-design-text-token="headline-md" className="font-headline text-headline-md text-navy">
                  پنل مدیریت یکپارچه آموزشگاه
                </h3>
                <ul className="flex flex-col gap-gutter-md">
                  <li className="flex items-start gap-gutter-sm">
                    <span className="material-symbols-outlined text-[20px] text-jade-deep mt-0.5">
                      check_circle
                    </span>
                    {" "}
                    <span className="font-body text-body-md text-text-primary">
                      تعریف ترم، گروه‌بندی کلاس‌ها و اختصاص مدرسان در چند کلیک
                    </span>
                  </li>
                  <li className="flex items-start gap-gutter-sm">
                    <span className="material-symbols-outlined text-[20px] text-jade-deep mt-0.5">
                      check_circle
                    </span>
                    {" "}
                    <span className="font-body text-body-md text-text-primary">
                      ثبت‌نام آنلاین، مدیریت شهریه و صدور کارنامه دیجیتال
                    </span>
                  </li>
                  <li className="flex items-start gap-gutter-sm">
                    <span className="material-symbols-outlined text-[20px] text-jade-deep mt-0.5">
                      check_circle
                    </span>
                    {" "}
                    <span className="font-body text-body-md text-text-primary">
                      نمای لحظه‌ای کلاس‌های در حال برگزاری برای مدیران آموزشی
                    </span>
                  </li>
                </ul>
              </div>
              <div className="col-span-7 bg-warm-white border border-border-subtle rounded-md p-gutter-md">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrCQsHpXOYlKvBQbRvaLONYY-oyKHDdFtwElyhQsMHV0n4o1ZtriWX9xKFyJcMMWmvKIICJDkTPVkeD4HWTXFzyO7CslG5IOVOU2XFjaQ1CtsItbwN9JWeeC6nNUoMLDuXe-UAwZRfQRS89ur74on5oAHCgH5hHYLmTlze5_Y__9zN3AviY0N9aoG9d4Bkkr8jSIq_Ecja5v9JziuEdsSQ14ka4VsLikhO7wS-65vxIjj74B0BwAjtfaJ-KoD-x_" alt="پنل مدیریت آموزشی" className="w-full h-72 object-cover rounded" />
              </div>
            </div>
            <div id="tab-panel-report" hidden className="grid grid-cols-12 gap-gutter-xl items-center bg-card-white border border-border-subtle rounded-lg p-gutter-xl">
              <div className="col-span-5 flex flex-col gap-gutter-md">
                <h3 data-design-text-token="headline-md" className="font-headline text-headline-md text-navy">
                  گزارش دقیق حضور و غیاب
                </h3>
                <ul className="flex flex-col gap-gutter-md">
                  <li className="flex items-start gap-gutter-sm">
                    <span className="material-symbols-outlined text-[20px] text-jade-deep mt-0.5">
                      check_circle
                    </span>
                    {" "}
                    <span className="font-body text-body-md text-text-primary">
                      ثبت خودکار زمان ورود، خروج و مدت حضور هر دانش‌پذیر
                    </span>
                  </li>
                  <li className="flex items-start gap-gutter-sm">
                    <span className="material-symbols-outlined text-[20px] text-jade-deep mt-0.5">
                      check_circle
                    </span>
                    {" "}
                    <span className="font-body text-body-md text-text-primary">
                      خروجی اکسل و PDF آماده برای بایگانی مدارس و دانشگاه‌ها
                    </span>
                  </li>
                  <li className="flex items-start gap-gutter-sm">
                    <span className="material-symbols-outlined text-[20px] text-jade-deep mt-0.5">
                      check_circle
                    </span>
                    {" "}
                    <span className="font-body text-body-md text-text-primary">
                      اطلاع‌رسانی پیامکی غیبت به والدین یا سرپرست آموزشی
                    </span>
                  </li>
                </ul>
              </div>
              <div className="col-span-7 bg-warm-white border border-border-subtle rounded-md p-gutter-md">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrA2WE8upME4u8y7z4GvoULzc0O5as4SRbPpl9BOrMkqKICepiU9gH4uq9i-gSjh9BmeA6PCnvYGgFiozf33Svqi_DK3kN_hw_BeeUjRVzV0lQP255BqJ84z6zxyXEpK6NNPTIIx6WTseMB-mlphdnrYM9q52DOJmrjvHCVg0ikw3x7qBOmqAjPnIjCiI4jENGkzrs3xdKHreFMb_BDH3SMv-TYfd3I8IuiNgDlCjl3MDEVPwDrBZXPxq3JszIo" alt="گزارش حضور و غیاب" className="w-full h-72 object-cover rounded" />
              </div>
            </div>
          </div>
        </section>
        <section id="modes" className="bg-warm-white py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-xs max-w-xl">
              <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-navy">
                سه ابزار اصلی در یک پلتفرم
              </h2>
              <p data-design-text-token="body-lg" className="font-body text-body-lg text-light-on-surface-variant">
                از کلاس‌های روزانه مدرسه تا وبینارهای تخصصی و آزمون‌های رسمی.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-gutter-lg items-stretch">
              <article className="bg-card-white border border-border-subtle rounded-md overflow-hidden flex flex-col h-full">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrB5MsqHoysgaVh4QxBE2Hu2nuLFy98VMb_W7v6uUxjIw95cz97LHyGejaMy70ZdpMIl_RmEWIqJw2JXrqOaYgpW65T645ovmxKln1_rE4VvoAR6uaiu33HKBTAyTv92TlC_SKFZjfFlo7DrU3zd20lpW9_w_mwZU6hQgSr1hVRsqF0mM-xW7IACdNeNjYc5a-oX8-I8dl63XJ7W3uLNfF-rhFiwEz1KTkUYWeoyxsxoWLFMIzEVzf0Beu-JiA" alt="کلاس آنلاین تعاملی" className="w-full h-52 object-cover" />
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                  <h3 data-design-text-token="title-lg" className="font-title text-title-lg text-navy">
                    کلاس آنلاین تعاملی
                  </h3>
                  <p className="font-body text-body-md text-text-primary">
                    برگزاری جلسات زنده با تخته سفید، اشتراک‌گذاری فایل، گروه‌بندی و ضبط خودکار.
                  </p>
                  <Link to="/platform" className="font-label text-label-lg text-jade-deep hover:underline mt-auto pt-gutter-sm inline-flex items-center gap-1">
                    <span>
                      آشنایی با کلاس آنلاین
                    </span>
                    {" "}
                    <span className="material-symbols-outlined text-[18px]">
                      arrow_back
                    </span>
                  </Link>
                </div>
              </article>
              <article className="bg-card-white border border-border-subtle rounded-md overflow-hidden flex flex-col h-full">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrArKYJOiwKCo_5UF06FKlcYGttipQtEnZaCsvQIX0i2uyJTiDZRnrIHlXEDpL9PjGG9DMvNzbzxK7dWsARzrh1M-42AuZlYcJwm4YU6Lm10JmqCyPvNtnUJWbt4ba2uFyN8L9v18Sz48Kz0QbLgRJGOijrxoksgR4rjqzvOsbT6fPgoD5HiPYjyhzGvYQ1rryLGwnqaLwlRLc_082iVbfBSuu2QgDLetqSTWndvZLRi0Q33DNVolC-FI3DE" alt="آزمون آنلاین هوشمند" className="w-full h-52 object-cover" />
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                  <h3 data-design-text-token="title-lg" className="font-title text-title-lg text-navy">
                    آزمون آنلاین هوشمند
                  </h3>
                  <p className="font-body text-body-md text-text-primary">
                    طراحی سوالات تستی و تشریحی، زمان‌بندی دقیق، تصحیح خودکار و کارنامه تحلیلی.
                  </p>
                  <a href="#" className="font-label text-label-lg text-jade-deep hover:underline mt-auto pt-gutter-sm inline-flex items-center gap-1" onClick={(e) => e.preventDefault()}>
                    <span>
                      آشنایی با آزمون‌ساز
                    </span>
                    {" "}
                    <span className="material-symbols-outlined text-[18px]">
                      arrow_back
                    </span>
                  </a>
                </div>
              </article>
              <article className="bg-card-white border border-border-subtle rounded-md overflow-hidden flex flex-col h-full">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrAYdGVvo1NIxT0RzXWm4biVx5EBL5I7Qjf2mdi4gILZkXNxV4rrW6Sae27sBYGN4TcAlAQdZUyjEKOXtictn2U_JoFOW_bAtRQPTTF8g31CtwVFFss8ji57X84k3V0ShWcuI3fUNxL9ug1GQsH6rDa_s2k3bYqBQCFH7B3AMurhkA2u6EmzR6Uh1MdexB_gW9uRpF9twtIsp5ivFlvD12BgEcDYjWave_nZdFy7wONoo0onCCvgAw" alt="وبینار و رویداد آنلاین" className="w-full h-52 object-cover" />
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                  <h3 data-design-text-token="title-lg" className="font-title text-title-lg text-navy">
                    وبینار و همایش آنلاین
                  </h3>
                  <p className="font-body text-body-md text-text-primary">
                    صفحه ثبت‌نام اختصاصی، مدیریت سخنرانان، پرسش و پاسخ و ارسال گواهینامه حضور.
                  </p>
                  <a href="#" className="font-label text-label-lg text-jade-deep hover:underline mt-auto pt-gutter-sm inline-flex items-center gap-1" onClick={(e) => e.preventDefault()}>
                    <span>
                      آشنایی با وبینار
                    </span>
                    {" "}
                    <span className="material-symbols-outlined text-[18px]">
                      arrow_back
                    </span>
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section id="classroom" className="bg-navy text-light-on-primary py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-xs max-w-2xl">
              <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-light-on-primary">
                داخل محیط کلاس چه می‌گذرد؟
              </h2>
              <p data-design-text-token="body-lg" className="font-body text-body-lg text-pale-green">
                فضایی آرام، منظم و بدون حواس‌پرتی برای تمرکز کامل مدرس و دانش‌آموز.
              </p>
            </div>
            <div className="bg-text-primary rounded-lg border border-light-on-primary/15 p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between pb-gutter-sm border-b border-light-on-primary/10">
                <span className="font-title text-title-md text-light-on-primary">
                  کلاس ریاضی مهندسی — اتاق اصلی
                </span>
                <div className="flex items-center gap-gutter-sm">
                  <span className="px-2.5 py-1 rounded bg-jade-deep text-light-on-secondary font-label text-label-md">
                    در حال ضبط
                  </span>
                  {" "}
                  <span className="px-2.5 py-1 rounded bg-light-on-primary/10 text-pale-green font-label text-label-md tabular-nums">
                    ۴۲:۱۸
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-12 gap-gutter-md min-h-[260px]">
                <div className="col-span-9 bg-navy rounded-md border border-light-on-primary/10 p-gutter-lg flex flex-col justify-between">
                  <div className="flex items-center justify-between text-pale-green">
                    <span className="font-label text-label-md">
                      اشتراک‌گذاری صفحه و تخته سفید
                    </span>
                    {" "}
                    <span className="material-symbols-outlined text-[20px]">
                      fullscreen
                    </span>
                  </div>
                  <div className="my-auto grid grid-cols-3 gap-gutter-md">
                    <div className="bg-light-on-primary/5 border border-light-on-primary/10 rounded p-gutter-md">
                      <span className="font-label text-label-md text-matte-gold">
                        نمودار ۱
                      </span>
                      <p className="font-body text-body-md text-light-on-primary mt-1">
                        تحلیل همگرایی تابع
                      </p>
                    </div>
                    <div className="bg-light-on-primary/5 border border-light-on-primary/10 rounded p-gutter-md">
                      <span className="font-label text-label-md text-matte-gold">
                        نمودار ۲
                      </span>
                      <p className="font-body text-body-md text-light-on-primary mt-1">
                        مثال کاربردی فصل سوم
                      </p>
                    </div>
                    <div className="bg-light-on-primary/5 border border-light-on-primary/10 rounded p-gutter-md">
                      <span className="font-label text-label-md text-matte-gold">
                        تمرین
                      </span>
                      <p className="font-body text-body-md text-light-on-primary mt-1">
                        حل گروهی در اتاقک‌ها
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-center gap-gutter-md pt-gutter-sm border-t border-light-on-primary/10">
                    <span className="w-9 h-9 rounded-full bg-light-on-primary/10 flex items-center justify-center">
                      <span className="material-symbols-outlined text-[18px]">
                        mic
                      </span>
                    </span>
                    {" "}
                    <span className="w-9 h-9 rounded-full bg-light-on-primary/10 flex items-center justify-center">
                      <span className="material-symbols-outlined text-[18px]">
                        videocam
                      </span>
                    </span>
                    {" "}
                    <span className="w-9 h-9 rounded-full bg-jade-deep flex items-center justify-center">
                      <span className="material-symbols-outlined text-[18px]">
                        present_to_all
                      </span>
                    </span>
                    {" "}
                    <span className="w-9 h-9 rounded-full bg-light-on-primary/10 flex items-center justify-center">
                      <span className="material-symbols-outlined text-[18px]">
                        pan_tool
                      </span>
                    </span>
                  </div>
                </div>
                <div className="col-span-3 flex flex-col gap-gutter-sm">
                  <div className="bg-navy rounded-md border border-light-on-primary/10 p-gutter-md flex-1">
                    <span className="font-label text-label-md text-matte-gold">
                      نظرسنجی زنده
                    </span>
                    <p className="font-body text-body-md text-light-on-primary mt-2">
                      آیا برای حل تمرین آماده هستید؟
                    </p>
                  </div>
                  <div className="bg-navy rounded-md border border-light-on-primary/10 p-gutter-md">
                    <span className="font-label text-label-md text-pale-green">
                      اتاقک‌های گروهی فعال
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-5 gap-gutter-md">
              <div className="bg-light-on-primary/10 border border-light-on-primary/15 rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                <span className="material-symbols-outlined text-[24px] text-matte-gold">
                  draw
                </span>
                <h3 className="font-title text-title-md text-light-on-primary">
                  تخته سفید
                </h3>
                <p className="font-body text-body-md text-pale-green">
                  نگارش همزمان روی اسلاید و PDF
                </p>
              </div>
              <div className="bg-light-on-primary/10 border border-light-on-primary/15 rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                <span className="material-symbols-outlined text-[24px] text-matte-gold">
                  screen_share
                </span>
                <h3 className="font-title text-title-md text-light-on-primary">
                  اشتراک صفحه
                </h3>
                <p className="font-body text-body-md text-pale-green">
                  نمایش پنجره، تب یا کل صفحه‌نمایش
                </p>
              </div>
              <div className="bg-light-on-primary/10 border border-light-on-primary/15 rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                <span className="material-symbols-outlined text-[24px] text-matte-gold">
                  poll
                </span>
                <h3 className="font-title text-title-md text-light-on-primary">
                  نظرسنجی
                </h3>
                <p className="font-body text-body-md text-pale-green">
                  سنجش فوری درک مطلب در کلاس
                </p>
              </div>
              <div className="bg-light-on-primary/10 border border-light-on-primary/15 rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                <span className="material-symbols-outlined text-[24px] text-matte-gold">
                  workspaces
                </span>
                <h3 className="font-title text-title-md text-light-on-primary">
                  گروه‌بندی
                </h3>
                <p className="font-body text-body-md text-pale-green">
                  تقسیم دانش‌آموزان به اتاقک‌های کار
                </p>
              </div>
              <div className="bg-light-on-primary/10 border border-light-on-primary/15 rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                <span className="material-symbols-outlined text-[24px] text-matte-gold">
                  fact_check
                </span>
                <h3 className="font-title text-title-md text-light-on-primary">
                  حضور و غیاب
                </h3>
                <p className="font-body text-body-md text-pale-green">
                  ثبت خودکار ورود و مدت حضور
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-warm-white py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-xs max-w-xl">
              <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-navy">
                پیش و پس از کلاس، همه چیز منظم است
              </h2>
              <p data-design-text-token="body-lg" className="font-body text-body-lg text-light-on-surface-variant">
                پیگیری تکالیف، ثبت نمرات و آرشیو جلسات ضبط‌شده در یک پرونده کلاسی.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-gutter-lg items-stretch">
              <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between">
                  <span className="font-title text-title-lg text-navy">
                    تکالیف کلاسی
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-jade-deep">
                    assignment
                  </span>
                </div>
                <div className="bg-warm-white border border-border-subtle rounded p-3 flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-lg text-navy">
                      پروژه طراحی وایرفریم
                    </span>
                    {" "}
                    <span className="px-2 py-0.5 rounded-full bg-jade-tint text-jade-deep font-label text-label-md">
                      تحویل شده
                    </span>
                  </div>
                  <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                    مهلت ارسال: ۲۰ آذر ۱۴۰۵
                  </span>
                </div>
                <p className="font-body text-body-md text-text-primary mt-auto">
                  ارسال فایل، نمره‌دهی و ثبت بازخورد متنی یا صوتی روی هر تمرین.
                </p>
              </div>
              <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between">
                  <span className="font-title text-title-lg text-navy">
                    کارنامه و نمرات
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-jade-deep">
                    grading
                  </span>
                </div>
                <div className="bg-warm-white border border-border-subtle rounded p-3 flex flex-col gap-2">
                  <div className="flex items-center justify-between font-body text-body-md">
                    <span className="text-navy">
                      آزمون میان‌ترم
                    </span>
                    {" "}
                    <span className="font-title text-title-md text-jade-deep tabular-nums">
                      ۱۸.۵ از ۲۰
                    </span>
                  </div>
                  <div className="flex items-center justify-between font-body text-body-md">
                    <span className="text-navy">
                      نمره کل تمرین‌ها
                    </span>
                    {" "}
                    <span className="font-title text-title-md text-navy tabular-nums">
                      ۱۹ از ۲۰
                    </span>
                  </div>
                </div>
                <p className="font-body text-body-md text-text-primary mt-auto">
                  محاسبه خودکار میانگین نمرات و نمایش شفاف برای دانشجو و والدین.
                </p>
              </div>
              <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between">
                  <span className="font-title text-title-lg text-navy">
                    آرشیو جلسات ضبط‌شده
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-jade-deep">
                    video_library
                  </span>
                </div>
                <div className="bg-warm-white border border-border-subtle rounded p-3 flex items-center justify-between">
                  <div>
                    <p className="font-label text-label-lg text-navy">
                      جلسه پنجم: دیزاین‌سیستم
                    </p>
                    <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                      ۱۵ آذر • ۰۱:۲۲:۰۰
                    </span>
                  </div>
                  <span className="material-symbols-outlined text-jade-deep text-[24px]">
                    play_circle
                  </span>
                </div>
                <p className="font-body text-body-md text-text-primary mt-auto">
                  ذخیره خودکار در فضای ابری با قابلیت جست‌وجو و مرور سریع.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-pale-green py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
            <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-navy">
              مناسب برای هر مقیاس آموزشی
            </h2>
            <div className="grid grid-cols-3 gap-gutter-lg items-stretch">
              <article className="bg-card-white border border-border-subtle rounded-md overflow-hidden flex flex-col h-full">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrC4fq6q-z93-MI3iioJ4jaEv2KUSZl0Kb2LWlR-1DD4xTds5-tg1mg6WCCJkWx8DQDfnqIhes3IErar_wn_IlQuGUbILOyRdF9dUcdWfWv5x5RpY1X1hdabt9TMxp73hjPc1XB7CD2pc62_Hq_oeNa9UXR63N8wwfnDXkaPfRCTH5fQSVx29nEqJLmQ_WhRmuH9x2WcysRW3FIUUtn3AMO_PRCeQO7OMZzz9izkPi58U4jDTXSP" alt="اساتید و مدرسان مستقل" className="w-full h-52 object-cover" />
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                  <h3 className="font-title text-title-lg text-navy">
                    اساتید و مدرسان مستقل
                  </h3>
                  <p className="font-body text-body-md text-text-primary">
                    فروش دوره، برگزاری کلاس‌های خصوصی و گروهی و ارائه گواهینامه با برند شخصی.
                  </p>
                </div>
              </article>
              <article className="bg-card-white border border-border-subtle rounded-md overflow-hidden flex flex-col h-full">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrDQ9OEQBcJj5VCoyvzflrYNahTm6BDe4_EFcdGmeIVbuioP0ZwGGj1hRdnHLCXjvPejFepnqY4Bb2NoruByX2sOzjmrCiVgsvmFXHJ3aD5LihPDLqswnaCPZkesr_Ky2LlszJ0puDOAoUhY3KfZhlAXOjB9siJ4HmR_dKIksRW6fxROnFSrRRkLlfN0AE5aKsQkJi95GJGa-lRhgx6VE_bAILgf2E96ckRCcWA1PggHtmCehtOLXjkUeAZ3A_Vk" alt="مدارس و آموزشگاه‌ها" className="w-full h-52 object-cover" />
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                  <h3 className="font-title text-title-lg text-navy">
                    مدارس و آموزشگاه‌ها
                  </h3>
                  <p className="font-body text-body-md text-text-primary">
                    مدیریت چند پایه و کلاس همزمان، گزارش به والدین و برگزاری آزمون‌های دوره‌ای.
                  </p>
                </div>
              </article>
              <article className="bg-card-white border border-border-subtle rounded-md overflow-hidden flex flex-col h-full">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrA-NLeDPJxipO13wXDecRdoLK83vm0OET_N3F6-ssVwRacLlfBD5iahHI6LF1RcFk_YGk0HnFUQuWThZ9ks0cr3TuqQoIrkHiONRP_6geJFCQbxQbUYX1wsYVon0U_1NzJ04neawS-AinY4pkJ4Dgk4GM25EM0iEVYjTNHGHKTbYn9x-vAAVRTt0envJqQOiMNaKTQTRYwcjwIj5RxZH6xl6eHlwyExl29ve9gK0aCeW9FXENady8Wy7EERoJjCtAYcSw" alt="دانشگاه‌ها و مراکز آموزش عالی" className="w-full h-52 object-cover" />
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                  <h3 className="font-title text-title-lg text-navy">
                    دانشگاه‌ها و موسسات
                  </h3>
                  <p className="font-body text-body-md text-text-primary">
                    پشتیبانی از کلاس‌های پرجمعیت، یکپارچگی با سامانه آموزشی و آرشیو امن جلسات.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section id="pricing" className="bg-warm-white py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-xs">
              <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-navy">
                تعرفه شفاف متناسب با تعداد کاربران شما
              </h2>
              <p data-design-text-token="body-lg" className="font-body text-body-lg text-light-on-surface-variant">
                تعداد کاربران همزمان و مدت اشتراک را انتخاب کنید تا هزینه دقیق نمایش داده شود.
              </p>
            </div>
            <div className="grid grid-cols-12 gap-gutter-xl items-start">
              <div className="col-span-7 bg-card-white border border-border-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-xl">
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between">
                    <label htmlFor="user-slider" className="font-title text-title-md text-navy">
                      ظرفیت کاربران همزمان
                    </label>
                    {" "}
                    <span id="user-count-label" className="px-3 py-1 rounded-full bg-pale-green text-navy font-title text-title-md tabular-nums">
                      ۱۰۰ کاربر
                    </span>
                  </div>
                  <input id="user-slider" type="range" min="25" max="500" step="25" defaultValue="100" onInput={(e) => runInline("updatePricing()", e)} className="w-full accent-jade-deep cursor-pointer" />
                  <div className="flex items-center justify-between font-label text-label-md text-light-on-surface-variant tabular-nums">
                    <span>
                      ۲۵ کاربر
                    </span>
                    {" "}
                    <span>
                      ۱۰۰ کاربر
                    </span>
                    {" "}
                    <span>
                      ۲۵۰ کاربر
                    </span>
                    {" "}
                    <span>
                      ۵۰۰ کاربر
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-gutter-md pt-gutter-lg border-t border-border-subtle">
                  <span className="font-title text-title-md text-navy">
                    مدت اشتراک
                  </span>
                  <div className="grid grid-cols-4 gap-gutter-sm">
                    <button type="button" onClick={(e) => runInline("setDuration(1, this)", e)} className="dur-btn py-2.5 rounded-md border border-border-subtle bg-warm-white text-navy font-label text-label-lg">
                      ۱ ماهه
                    </button>
                    {" "}
                    <button type="button" onClick={(e) => runInline("setDuration(3, this)", e)} className="dur-btn py-2.5 rounded-md border border-border-subtle bg-warm-white text-navy font-label text-label-lg">
                      ۳ ماهه
                    </button>
                    {" "}
                    <button type="button" onClick={(e) => runInline("setDuration(6, this)", e)} className="dur-btn py-2.5 rounded-md border border-border-subtle bg-warm-white text-navy font-label text-label-lg">
                      ۶ ماهه
                    </button>
                    {" "}
                    <button type="button" onClick={(e) => runInline("setDuration(12, this)", e)} className="dur-btn py-2.5 rounded-md bg-navy text-light-on-primary font-label text-label-lg">
                      ۱۲ ماهه (۲۰٪ تخفیف)
                    </button>
                  </div>
                </div>
              </div>
              <div className="col-span-5 sticky top-28 bg-card-white border-2 border-navy rounded-lg p-gutter-xl flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between">
                  <span className="font-title text-title-lg text-navy">
                    خلاصه تعرفه انتخابی
                  </span>
                  {" "}
                  <span className="px-2.5 py-0.5 rounded-full bg-gold-tint text-navy font-label text-label-md">
                    پیشنهاد سالانه
                  </span>
                </div>
                <div className="flex items-baseline gap-gutter-sm">
                  <span id="price-display" className="font-display text-display-lg text-navy tabular-nums">
                    ۲,۴۰۰,۰۰۰
                  </span>
                  {" "}
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    تومان / ماهانه
                  </span>
                </div>
                <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-text-primary pt-gutter-sm border-t border-border-subtle">
                  <li className="flex items-center gap-gutter-sm">
                    <span className="material-symbols-outlined text-[18px] text-jade-deep">
                      check
                    </span>
                    <span>
                      ضبط ابری نامحدود در طول اشتراک
                    </span>
                  </li>
                  <li className="flex items-center gap-gutter-sm">
                    <span className="material-symbols-outlined text-[18px] text-jade-deep">
                      check
                    </span>
                    <span>
                      آزمون‌ساز و حضور و غیاب خودکار
                    </span>
                  </li>
                  <li className="flex items-center gap-gutter-sm">
                    <span className="material-symbols-outlined text-[18px] text-jade-deep">
                      check
                    </span>
                    <span>
                      پشتیبانی تلفنی و تیکت اختصاصی
                    </span>
                  </li>
                </ul>
                <button type="button" className="w-full py-3.5 rounded-md bg-light-secondary text-light-on-secondary hover:bg-navy transition-colors font-label text-label-lg mt-gutter-sm">
                  شروع رایگان ۱۴ روزه
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-pale-green py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg grid grid-cols-12 gap-gutter-xl items-center">
            <div className="col-span-6 flex flex-col gap-gutter-lg">
              <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-navy">
                اولین کلاس خود را بسازید
              </h2>
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-start gap-gutter-md bg-card-white border border-border-subtle rounded-md p-gutter-md">
                  <span className="w-8 h-8 rounded-full bg-navy text-light-on-primary flex items-center justify-center font-title text-title-md shrink-0 tabular-nums">
                    ۱
                  </span>
                  <div>
                    <h3 className="font-title text-title-md text-navy">
                      ثبت‌نام و انتخاب فضای آموزشی
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      حساب خود را در کمتر از دو دقیقه بسازید و نام مدرسه یا آکادمی را وارد کنید.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-gutter-md bg-card-white border border-border-subtle rounded-md p-gutter-md">
                  <span className="w-8 h-8 rounded-full bg-navy text-light-on-primary flex items-center justify-center font-title text-title-md shrink-0 tabular-nums">
                    ۲
                  </span>
                  <div>
                    <h3 className="font-title text-title-md text-navy">
                      تعریف کلاس و بارگذاری منابع
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      زمان جلسات را تنظیم کنید و فایل‌های درسی را در کلاس قرار دهید.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-gutter-md bg-card-white border border-border-subtle rounded-md p-gutter-md">
                  <span className="w-8 h-8 rounded-full bg-navy text-light-on-primary flex items-center justify-center font-title text-title-md shrink-0 tabular-nums">
                    ۳
                  </span>
                  <div>
                    <h3 className="font-title text-title-md text-navy">
                      دعوت از دانش‌آموزان با لینک
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      لینک اختصاصی کلاس را در گروه یا پیامک برای شرکت‌کنندگان بفرستید.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-gutter-md bg-card-white border border-border-subtle rounded-md p-gutter-md">
                  <span className="w-8 h-8 rounded-full bg-navy text-light-on-primary flex items-center justify-center font-title text-title-md shrink-0 tabular-nums">
                    ۴
                  </span>
                  <div>
                    <h3 className="font-title text-title-md text-navy">
                      شروع تدریس و دریافت گزارش
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      کلاس را برگزار کنید و پس از پایان، لیست حضور و فایل ضبط‌شده را ببینید.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-span-6">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrCZCcA-hlnIt0bHmYAwIhmYjv0HEr8lymxOaeGSwIJoVIUkSFz6qblZFWSCuZBMlCHxXUnvw64urZ-Z4PF8VGRr56v4nzI4l-AclbhvP-R2ppEmAohQGZDBzbz4nafIeiSRLgbiXi4DNKCNn3tZr0PKXQWjOj02eo5KSgC5ow_9_6C7KK1zIZhaPVqOnvlneZqSmUAgU_6IcPlmMdQIUC9Y3C0SPMwV076a6ByYHd8eY88ogj9flNUIg6oKkw" alt="مدرس در حال آماده‌سازی کلاس آنلاین" className="w-full h-[460px] object-cover rounded-lg border border-border-subtle" />
            </div>
          </div>
        </section>
        <section id="faq" className="bg-warm-white py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg grid grid-cols-12 gap-gutter-xl items-start">
            <div className="col-span-4 flex flex-col gap-gutter-md">
              <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-navy">
                سوالات متداول
              </h2>
              <p data-design-text-token="body-md" className="font-body text-body-md text-light-on-surface-variant">
                پاسخ پرسش‌های رایج درباره راه‌اندازی کلاس آنلاین و امکانات پلتفرم.
              </p>
              <div className="bg-pale-green border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-sm mt-gutter-sm">
                <h3 className="font-title text-title-md text-navy">
                  پاسخ سوالتان را پیدا نکردید؟
                </h3>
                <p className="font-body text-body-md text-text-primary">
                  تیم پشتیبانی ما آماده پاسخ‌گویی به شما است.
                </p>
                <a href="#" className="inline-flex items-center justify-center px-gutter-md py-2.5 rounded bg-navy text-light-on-primary font-label text-label-lg mt-1" onClick={(e) => e.preventDefault()}>
                  گفت‌وگو با پشتیبانی
                </a>
              </div>
            </div>
            <div className="col-span-8 flex flex-col gap-gutter-sm">
              <div className="bg-card-white border border-border-subtle rounded-md overflow-hidden">
                <button type="button" onClick={(e) => runInline("toggleFaq('faq-1')", e)} className="w-full p-gutter-lg flex items-center justify-between text-right">
                  <span className="font-title text-title-md text-navy">
                    آیا دانش‌آموزان برای ورود به کلاس نیاز به نصب برنامه دارند؟
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-jade-deep">
                    expand_more
                  </span>
                </button>
                <div id="faq-1" className="px-gutter-lg pb-gutter-lg font-body text-body-md text-text-primary border-t border-border-subtle pt-gutter-md">
                  خیر، آکادمی نوین کاملاً تحت وب اجرا می‌شود و روی مرورگرهای موبایل، تبلت و کامپیوتر بدون نیاز به نصب اپلیکیشن کار می‌کند.
                </div>
              </div>
              <div className="bg-card-white border border-border-subtle rounded-md overflow-hidden">
                <button type="button" onClick={(e) => runInline("toggleFaq('faq-2')", e)} className="w-full p-gutter-lg flex items-center justify-between text-right">
                  <span className="font-title text-title-md text-navy">
                    امکان استفاده با دامنه و لوگوی اختصاصی مدرسه وجود دارد؟
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-navy">
                    chevron_left
                  </span>
                </button>
                <div id="faq-2" hidden className="px-gutter-lg pb-gutter-lg font-body text-body-md text-text-primary border-t border-border-subtle pt-gutter-md">
                  بله، در پلن‌های سازمانی می‌توانید سامانه را با نام، لوگو و دامنه اختصاصی مجموعه خود فعال کنید.
                </div>
              </div>
              <div className="bg-card-white border border-border-subtle rounded-md overflow-hidden">
                <button type="button" onClick={(e) => runInline("toggleFaq('faq-3')", e)} className="w-full p-gutter-lg flex items-center justify-between text-right">
                  <span className="font-title text-title-md text-navy">
                    کلاس‌های ضبط‌شده تا چه مدت نگهداری می‌شوند؟
                  </span>
                  {" "}
                  <span className="material-symbols-outlined text-navy">
                    chevron_left
                  </span>
                </button>
                <div id="faq-3" hidden className="px-gutter-lg pb-gutter-lg font-body text-body-md text-text-primary border-t border-border-subtle pt-gutter-md">
                  تمام جلسات ضبط‌شده در طول دوره اشتراک شما در فضای ابری با دسترسی رمزنگاری‌شده نگهداری می‌شوند و قابل دانلود هستند.
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-pale-green py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg">
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-xl flex items-center justify-between gap-gutter-xl">
              <div className="flex flex-col gap-gutter-sm max-w-xl">
                <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg text-navy">
                  کلاس بعدی‌تان را همین‌جا برگزار کنید
                </h2>
                <p data-design-text-token="body-lg" className="font-body text-body-lg text-light-on-surface-variant">
                  با ۱۴ روز دسترسی رایگان، تمام ابزارهای کلاس آنلاین، آزمون و مدیریت آموزش را آزمایش کنید.
                </p>
              </div>
              <div className="flex items-center gap-gutter-md shrink-0">
                <a href="#pricing" className="px-gutter-xl py-3.5 rounded-md bg-light-secondary text-light-on-secondary hover:bg-navy transition-colors font-label text-label-lg">
                  شروع رایگان
                </a>
                {" "}
                <a href="#overview" className="px-gutter-lg py-3.5 rounded-md border border-border-subtle text-navy hover:bg-pale-green transition-colors font-label text-label-lg">
                  مشاهده دمو
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-navy text-light-on-primary pt-section-sm pb-gutter-xl">
        <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-12 gap-gutter-lg pb-gutter-xl border-b border-light-on-primary/15">
            <div className="col-span-4 flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-9 h-9 rounded bg-jade-deep text-light-on-secondary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">
                    school
                  </span>
                </span>
                {" "}
                <span className="font-title text-title-lg text-light-on-primary">
                  آکادمی نوین
                </span>
              </div>
              <p className="font-body text-body-md text-pale-green max-w-xs">
                پلتفرم یکپارچه کلاس آنلاین، آزمون و مدیریت آموزش برای مدرسان، مدارس و دانشگاه‌ها.
              </p>
              <div className="flex items-center gap-gutter-sm pt-1">
                <a href="#" aria-label="تلگرام" className="w-9 h-9 rounded-full bg-light-on-primary/10 flex items-center justify-center text-pale-green hover:text-light-on-primary" onClick={(e) => e.preventDefault()}>
                  <span className="material-symbols-outlined text-[18px]">
                    send
                  </span>
                </a>
                {" "}
                <a href="#" aria-label="لینکدین" className="w-9 h-9 rounded-full bg-light-on-primary/10 flex items-center justify-center text-pale-green hover:text-light-on-primary" onClick={(e) => e.preventDefault()}>
                  <span className="material-symbols-outlined text-[18px]">
                    work
                  </span>
                </a>
                {" "}
                <a href="#" aria-label="اینستاگرام" className="w-9 h-9 rounded-full bg-light-on-primary/10 flex items-center justify-center text-pale-green hover:text-light-on-primary" onClick={(e) => e.preventDefault()}>
                  <span className="material-symbols-outlined text-[18px]">
                    photo_camera
                  </span>
                </a>
              </div>
            </div>
            <div className="col-span-2 flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-light-on-primary mb-1">
                دسترسی سریع
              </h3>
              <Link to="/platform" className="font-body text-body-md text-pale-green hover:underline">
                کلاس آنلاین
              </Link>
              {" "}
              <Link to="/courses" className="font-body text-body-md text-pale-green hover:underline">
                دوره‌ها
              </Link>
              {" "}
              <Link to="/platform" className="font-body text-body-md text-pale-green hover:underline">
                تعرفه‌ها
              </Link>
              {" "}
              <Link to="/about" className="font-body text-body-md text-pale-green hover:underline">
                درباره ما
              </Link>
            </div>
            <div className="col-span-2 flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-light-on-primary mb-1">
                خدمات
              </h3>
              <Link to="/platform" className="font-body text-body-md text-pale-green hover:underline">
                مدارس و آموزشگاه‌ها
              </Link>
              {" "}
              <Link to="/platform" className="font-body text-body-md text-pale-green hover:underline">
                دانشگاه‌ها
              </Link>
              {" "}
              <Link to="/platform" className="font-body text-body-md text-pale-green hover:underline">
                آزمون آنلاین
              </Link>
              {" "}
              <Link to="/platform" className="font-body text-body-md text-pale-green hover:underline">
                وبینار
              </Link>
            </div>
            <div className="col-span-2 flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-light-on-primary mb-1">
                تماس با ما
              </h3>
              <p className="font-body text-body-md text-pale-green tabular-nums">
                ۰۲۱-۸۸۴۵۱۲۰۰
              </p>
              <p className="font-body text-body-md text-pale-green">
                تهران، خیابان سهروردی
              </p>
            </div>
            <div className="col-span-2 flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-light-on-primary mb-1">
                نماد اعتماد
              </h3>
              <div className="bg-card-white/10 border border-light-on-primary/20 rounded-md p-3 flex items-center justify-center gap-2 text-pale-green">
                <span className="material-symbols-outlined text-[24px] text-matte-gold">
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
            <div className="flex items-center gap-gutter-lg">
              <a href="#" className="font-label text-label-md hover:underline" onClick={(e) => e.preventDefault()}>
                قوانین استفاده
              </a>
              {" "}
              <a href="#" className="font-label text-label-md hover:underline" onClick={(e) => e.preventDefault()}>
                حریم خصوصی
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
