import { Link } from 'react-router-dom'
import { useLegacyScript } from '../../lib/legacy'
import { AnnouncementBar, SiteFooter, SiteHeader } from '../../components/PublicChrome'

const SCRIPT = "const tabBtns = document.querySelectorAll('.tab-btn');\n    const tabPanels = document.querySelectorAll('.tab-panel');\n    const emptyState = document.getElementById('empty-state');\n    const toggleEmptyBtn = document.getElementById('toggle-empty-btn');\n    let isEmpty = false;\n\n    tabBtns.forEach(btn => {\n      btn.addEventListener('click', () => {\n        isEmpty = false;\n        emptyState.hidden = true;\n        toggleEmptyBtn.textContent = 'نمایش حالت بدون نتیجه';\n        tabBtns.forEach(b => {\n          b.className = 'tab-btn px-gutter-lg py-2.5 rounded-full bg-card-white border border-border-subtle text-navy hover:bg-pale-green font-label text-label-lg tabular-nums';\n        });\n        btn.className = 'tab-btn px-gutter-lg py-2.5 rounded-full bg-navy text-light-on-primary font-label text-label-lg tabular-nums';\n        tabPanels.forEach(p => { p.hidden = p.id !== 'tab-' + btn.dataset.tab; });\n      });\n    });\n\n    toggleEmptyBtn.addEventListener('click', () => {\n      isEmpty = !isEmpty;\n      if (isEmpty) {\n        tabPanels.forEach(p => { p.hidden = true; });\n        emptyState.hidden = false;\n        toggleEmptyBtn.textContent = 'بازگشت به نتایج';\n      } else {\n        emptyState.hidden = true;\n        document.getElementById('tab-courses').hidden = false;\n        toggleEmptyBtn.textContent = 'نمایش حالت بدون نتیجه';\n      }\n    });"

export default function SearchDesktopPage() {
  useLegacyScript(SCRIPT)
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-screen flex flex-col">
      <AnnouncementBar />
      <SiteHeader />
      <main className="flex-1">
        <section className="bg-navy text-light-on-primary py-section-sm">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-md">
            <h1 className="font-headline text-headline-lg text-light-on-primary">
              جست‌وجو در آکادمی نوین
            </h1>
            <div className="relative max-w-3xl">
              <div className="flex items-center bg-card-white rounded-md p-1.5 border border-border-subtle">
                <span className="material-symbols-outlined text-[22px] text-light-on-surface-variant mr-3">
                  search
                </span>
                {" "}
                <input id="search-input" type="search" defaultValue="طراحی محصول" className="w-full border-0 focus:ring-0 font-body text-body-lg text-navy bg-transparent px-3 py-2" />
                {" "}
                <button type="button" id="toggle-empty-btn" className="px-gutter-md py-2 rounded bg-pale-green text-navy font-label text-label-md shrink-0 hover:bg-jade-tint">
                  نمایش حالت بدون نتیجه
                </button>
              </div>
              <div className="mt-2 bg-card-white border border-border-subtle rounded-md p-gutter-sm text-text-primary flex items-center gap-gutter-sm flex-wrap">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  پیشنهادهای زنده:
                </span>
                {" "}
                <button type="button" className="px-3 py-1 rounded-full bg-pale-green text-navy font-label text-label-md hover:bg-jade-tint">
                  طراحی محصول و UI/UX
                </button>
                {" "}
                <button type="button" className="px-3 py-1 rounded-full bg-pale-green text-navy font-label text-label-md hover:bg-jade-tint">
                  دیزاین سیستم
                </button>
                {" "}
                <button type="button" className="px-3 py-1 rounded-full bg-pale-green text-navy font-label text-label-md hover:bg-jade-tint">
                  دکتر سارا محمدی
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-warm-white py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
            <div className="flex items-center justify-between border-b border-border-subtle pb-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <button type="button" data-tab="courses" className="tab-btn px-gutter-lg py-2.5 rounded-full bg-navy text-light-on-primary font-label text-label-lg tabular-nums">
                  دوره‌ها (۳)
                </button>
                {" "}
                <button type="button" data-tab="teachers" className="tab-btn px-gutter-lg py-2.5 rounded-full bg-card-white border border-border-subtle text-navy hover:bg-pale-green font-label text-label-lg tabular-nums">
                  اساتید (۲)
                </button>
                {" "}
                <button type="button" data-tab="articles" className="tab-btn px-gutter-lg py-2.5 rounded-full bg-card-white border border-border-subtle text-navy hover:bg-pale-green font-label text-label-lg tabular-nums">
                  مقالات (۲)
                </button>
              </div>
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                ۷ نتیجه برای «طراحی محصول»
              </span>
            </div>
            <div id="tab-courses" className="tab-panel grid grid-cols-3 gap-gutter-lg">
              <article className="bg-card-white border border-border-subtle rounded-lg overflow-hidden flex flex-col">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrDz7m5M-Jv7FdNhgNJOj_1x3x0wFTMu0Rbxi2CIEku53UlkceYl37tgRGe4GO5VferbsdxuI558YVoK3ZnP37ZW4mN1Tsqqz6uwdnBs8TVEbuNNDT69TDNoBLgG_Bg7pVQiVrI0_-nnwo-TNsPSAbcy71hKFZx5nVWxGKNFY-GYyGXpPrSiCr-LwNFY5UqeXlD77AgEznXMS2zriH9a50lflufl5pvypDLdQs96OH_ZviM4R00meA" alt="طراحی رابط و تجربه کاربری" className="w-full h-44 object-cover" />
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1 justify-between">
                  <div>
                    <span className="font-label text-label-md text-jade-deep">
                      طراحی محصول
                    </span>
                    <h3 className="font-title text-title-lg text-navy mt-1">
                      طراحی رابط و تجربه کاربری جامع (UI/UX)
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                      دکتر سارا محمدی • ۳۲ ساعت
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-gutter-sm border-t border-border-subtle">
                    <span className="font-title text-title-md text-navy tabular-nums">
                      ۲,۴۵۰,۰۰۰ تومان
                    </span>
                    {" "}
                    <Link to="/courses/product-design" className="font-label text-label-lg text-jade-deep hover:underline">
                      مشاهده دوره
                    </Link>
                  </div>
                </div>
              </article>
              <article className="bg-card-white border border-border-subtle rounded-lg overflow-hidden flex flex-col">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrCQsHpXOYlKvBQbRvaLONYY-oyKHDdFtwElyhQsMHV0n4o1ZtriWX9xKFyJcMMWmvKIICJDkTPVkeD4HWTXFzyO7CslG5IOVOU2XFjaQ1CtsItbwN9JWeeC6nNUoMLDuXe-UAwZRfQRS89ur74on5oAHCgH5hHYLmTlze5_Y__9zN3AviY0N9aoG9d4Bkkr8jSIq_Ecja5v9JziuEdsSQ14ka4VsLikhO7wS-65vxIjj74B0BwAjtfaJ-KoD-x_" alt="مدیریت محصول" className="w-full h-44 object-cover" />
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1 justify-between">
                  <div>
                    <span className="font-label text-label-md text-jade-deep">
                      مدیریت محصول
                    </span>
                    <h3 className="font-title text-title-lg text-navy mt-1">
                      استراتژی و نقشه راه مدیریت محصول
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                      رضا مرادی • ۲۴ ساعت
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-gutter-sm border-t border-border-subtle">
                    <span className="font-title text-title-md text-navy tabular-nums">
                      ۱,۹۸۰,۰۰۰ تومان
                    </span>
                    {" "}
                    <Link to="/courses/product-design" className="font-label text-label-lg text-jade-deep hover:underline">
                      مشاهده دوره
                    </Link>
                  </div>
                </div>
              </article>
              <article className="bg-card-white border border-border-subtle rounded-lg overflow-hidden flex flex-col">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrAc9roB5bQpu9pObrmT8hymD5M5BUeX8ZlangYs9VDIeGVu0MzxYwnKBXpwBF16gz1_Q_oioEmKdMRJe0cbgTTd8kHMuSi1Id20hw4SAB9z5isxe7OhGO6EoInoU8Huv62V7tgPh3rc5nPWQqg2zRI1h3hjfWjZzOxXOkEqz4y0AxliFEt6_k72xRLkeuhrOJjz2Tfhvsb8OivNf3K_K8KA0MyvDWfb9LdlhcmXTxzR2Yx-Qfd5tNCvMyJce5GjY16KaVY" alt="طراحی تجربه دیجیتال" className="w-full h-44 object-cover" />
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1 justify-between">
                  <div>
                    <span className="font-label text-label-md text-jade-deep">
                      طراحی محصول
                    </span>
                    <h3 className="font-title text-title-lg text-navy mt-1">
                      تحقیق کاربر و تست کاربردپذیری
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                      نرگس علوی • ۱۸ ساعت
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-gutter-sm border-t border-border-subtle">
                    <span className="font-title text-title-md text-navy tabular-nums">
                      ۱,۶۵۰,۰۰۰ تومان
                    </span>
                    {" "}
                    <Link to="/courses/product-design" className="font-label text-label-lg text-jade-deep hover:underline">
                      مشاهده دوره
                    </Link>
                  </div>
                </div>
              </article>
            </div>
            <div id="tab-teachers" hidden className="tab-panel grid grid-cols-2 gap-gutter-lg">
              <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex items-center gap-gutter-md">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrBMoXUvukUs7JCVPauNW1zpyXAV7OxSKnmBRXV7AZD2EcVB77kVaNrXVySKzm9goxTwdIbNxCLezMhSK9F3jL8qxNey6kateP2Uf07JxRknUypi1cD1e_iWL0L8IMvXc40VfDnXuYpoVo8TOqkltccCtwNqFY0BDqfCXmsdrAyX9VsyMufimYr3vZ1UpwOooC3Ug0UrG9nSoPElgsqhhiTM4-aJa8KQWz2dA3lJPGbCmY4aHW0s" alt="دکتر سارا محمدی" className="w-16 h-16 rounded-full object-cover shrink-0" />
                <div className="flex-1">
                  <h3 className="font-title text-title-lg text-navy">
                    دکتر سارا محمدی
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    مدیر طراحی محصول • ۴ دوره فعال
                  </p>
                </div>
                <Link to="/teachers/sara-mohammadi" className="px-gutter-md py-2 rounded bg-pale-green text-navy font-label text-label-lg">
                  مشاهده پروفایل
                </Link>
              </div>
              <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex items-center gap-gutter-md">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrD0JMOCKqqTgPSjwP0vNxwtMAtJmz2r5_d_6o47ROv1nzZ54S7WBcW4CsKfR7znaXi870maFhit-KcT4kaTjCYoQ4Y6hUyV9qrOhmzV3IiwsEZaiHhAf3Ws7kegkwJDRgGbyV6IHio3vZD9uMijLlFWIMQ6zokXyFhbIah4LHFtDZEJnBulMlBrG59wPrjLQ77EzuoKHpcHSux_vJxfpiRLE6GCR8Q0Td9dluZbONbnjhoM03Bx" alt="رضا مرادی" className="w-16 h-16 rounded-full object-cover shrink-0" />
                <div className="flex-1">
                  <h3 className="font-title text-title-lg text-navy">
                    رضا مرادی
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    مشاور ارشد محصول • ۳ دوره فعال
                  </p>
                </div>
                <Link to="/teachers/sara-mohammadi" className="px-gutter-md py-2 rounded bg-pale-green text-navy font-label text-label-lg">
                  مشاهده پروفایل
                </Link>
              </div>
            </div>
            <div id="tab-articles" hidden className="tab-panel grid grid-cols-2 gap-gutter-lg">
              <article className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-jade-deep">
                  طراحی محصول • ۱۸ آذر ۱۴۰۵
                </span>
                <h3 className="font-title text-title-lg text-navy">
                  ساخت دیزاین سیستم مقیاس‌پذیر برای محصولات فارسی
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  دکتر سارا محمدی • ۶ دقیقه مطالعه
                </p>
              </article>
              <article className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-jade-deep">
                  طراحی محصول • ۵ آذر ۱۴۰۵
                </span>
                <h3 className="font-title text-title-lg text-navy">
                  اصول طراحی پورتفولیو برای طراحان محصول تازه‌کار
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  نرگس علوی • ۵ دقیقه مطالعه
                </p>
              </article>
            </div>
            <div id="empty-state" hidden className="bg-card-white border border-border-subtle rounded-lg p-gutter-xl flex flex-col items-center text-center gap-gutter-md">
              <span className="w-16 h-16 rounded-full bg-pale-green text-navy flex items-center justify-center">
                <span className="material-symbols-outlined text-[32px]">
                  search_off
                </span>
              </span>
              <h2 className="font-headline text-headline-sm text-navy">
                نتیجه‌ای برای جست‌وجوی شما پیدا نشد
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-md">
                عبارت دیگری را امتحان کنید یا یکی از موضوعات پربازدید زیر را انتخاب کنید:
              </p>
              <div className="flex items-center gap-gutter-sm flex-wrap justify-center">
                <button type="button" className="px-4 py-2 rounded-full bg-pale-green text-navy font-label text-label-lg hover:bg-jade-tint">
                  برنامه‌نویسی پایتون
                </button>
                {" "}
                <button type="button" className="px-4 py-2 rounded-full bg-pale-green text-navy font-label text-label-lg hover:bg-jade-tint">
                  طراحی رابط کاربری
                </button>
                {" "}
                <button type="button" className="px-4 py-2 rounded-full bg-pale-green text-navy font-label text-label-lg hover:bg-jade-tint">
                  هوش مصنوعی
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
