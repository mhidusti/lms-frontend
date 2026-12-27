import { Link } from 'react-router-dom'
import { useLegacyScript } from '../../lib/legacy'

const SCRIPT = "document.getElementById('toggle-conn-warn').addEventListener('click', () => {\n      const w = document.getElementById('conn-warning');\n      w.hidden = !w.hidden;\n    });\n    document.getElementById('open-submit-modal').addEventListener('click', () => {\n      document.getElementById('submit-modal').hidden = false;\n    });\n    document.getElementById('cancel-submit').addEventListener('click', () => {\n      document.getElementById('submit-modal').hidden = true;\n    });\n    const qBtns = document.querySelectorAll('.q-type');\n    const qPanels = document.querySelectorAll('.q-panel');\n    qBtns.forEach(btn => {\n      btn.addEventListener('click', () => {\n        qBtns.forEach(b => b.className = 'q-type px-3 py-1.5 rounded-full bg-pale-green text-navy font-label text-label-md');\n        btn.className = 'q-type px-3 py-1.5 rounded-full bg-navy text-light-on-primary font-label text-label-md';\n        qPanels.forEach(p => { p.hidden = p.id !== 'q-' + btn.dataset.q; });\n      });\n    });"

export default function ExamSessionDesktopPage() {
  useLegacyScript(SCRIPT)
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-screen flex flex-col">
      <header className="h-20 bg-navy text-light-on-primary px-gutter-lg flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-gutter-md">
          <span className="font-title text-title-lg text-light-on-primary">
            آزمون میان‌ترم طراحی تجربه کاربری
          </span>
          {" "}
          <span className="px-3 py-1 rounded-full bg-jade-deep text-light-on-secondary font-label text-label-md flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px]">
              cloud_done
            </span>
            {" "}
            <span>
              ذخیره خودکار انجام شد
            </span>
          </span>
        </div>
        <div className="flex items-center gap-gutter-md">
          <button type="button" id="toggle-conn-warn" className="px-3 py-1.5 rounded bg-light-on-primary/15 text-pale-green font-label text-label-md">
            شبیه‌سازی قطع اتصال
          </button>
          <div className="px-4 py-2 rounded bg-matte-gold text-navy font-title text-title-md tabular-nums flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[20px]">
              timer
            </span>
            {" "}
            <span>
              ۲۴:۱۸
            </span>
          </div>
        </div>
      </header>
      <div id="conn-warning" hidden className="bg-gold-tint border-b border-light-error text-light-error px-gutter-lg py-2.5 flex items-center justify-center gap-2 font-label text-label-lg">
        <span className="material-symbols-outlined text-[20px]">
          wifi_off
        </span>
        {" "}
        <span>
          اتصال اینترنت قطع شده است. پاسخ‌های شما در حافظه موقت دستگاه ذخیره می‌شود.
        </span>
      </div>
      <main className="flex-1 max-w-[1200px] mx-auto w-full p-gutter-lg grid grid-cols-12 gap-gutter-lg items-start">
        <section className="col-span-8 bg-card-white border border-border-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between border-b border-border-subtle pb-gutter-md">
            <div className="flex items-center gap-2">
              <button type="button" data-q="mc" className="q-type px-3 py-1.5 rounded-full bg-navy text-light-on-primary font-label text-label-md">
                سوال ۱: چهارگزینه‌ای
              </button>
              {" "}
              <button type="button" data-q="ms" className="q-type px-3 py-1.5 rounded-full bg-pale-green text-navy font-label text-label-md">
                سوال ۲: چندانتخابی
              </button>
              {" "}
              <button type="button" data-q="tf" className="q-type px-3 py-1.5 rounded-full bg-pale-green text-navy font-label text-label-md">
                سوال ۳: صحیح/غلط
              </button>
              {" "}
              <button type="button" data-q="essay" className="q-type px-3 py-1.5 rounded-full bg-pale-green text-navy font-label text-label-md">
                سوال ۴: تشریحی
              </button>
            </div>
            <button type="button" className="px-3 py-1.5 rounded border border-matte-gold bg-gold-tint text-navy font-label text-label-md flex items-center gap-1">
              <span className="material-symbols-outlined text-[18px]">
                flag
              </span>
              {" "}
              <span>
                نشان‌گذاری سوال
              </span>
            </button>
          </div>
          <div id="q-mc" className="q-panel flex flex-col gap-gutter-md">
            <h1 className="font-title text-title-lg text-navy">
              ۱. مهم‌ترین مزیت استفاده از توکن‌های معنایی رنگ در دیزاین سیستم چیست؟
            </h1>
            <div className="flex flex-col gap-gutter-sm">
              <label className="p-gutter-md rounded-md border-2 border-jade-deep bg-jade-tint flex items-center gap-3 cursor-pointer">
                <input type="radio" name="q1" defaultChecked className="text-jade-deep" />
                {" "}
                <span className="font-body text-body-lg text-navy">
                  جداسازی نقش رنگ از مقدار ثابت برای پشتیبانی آسان از تم‌های مختلف
                </span>
              </label>
              {" "}
              <label className="p-gutter-md rounded-md border border-border-subtle bg-warm-white flex items-center gap-3 cursor-pointer">
                <input type="radio" name="q1" className="text-jade-deep" />
                {" "}
                <span className="font-body text-body-lg text-text-primary">
                  افزایش تعداد رنگ‌های تزئینی در هر صفحه
                </span>
              </label>
              {" "}
              <label className="p-gutter-md rounded-md border border-border-subtle bg-warm-white flex items-center gap-3 cursor-pointer">
                <input type="radio" name="q1" className="text-jade-deep" />
                {" "}
                <span className="font-body text-body-lg text-text-primary">
                  حذف نیاز به بررسی کنتراست متن و پس‌زمینه
                </span>
              </label>
            </div>
          </div>
          <div id="q-ms" hidden className="q-panel flex flex-col gap-gutter-md">
            <h2 className="font-title text-title-lg text-navy">
              ۲. کدام موارد جزو اصول تایپوگرافی استاندارد در رابط کاربری فارسی هستند؟ (چند گزینه)
            </h2>
            <div className="flex flex-col gap-gutter-sm">
              <label className="p-gutter-md rounded-md border border-jade-deep bg-jade-tint flex items-center gap-3">
                <input type="checkbox" defaultChecked className="rounded text-jade-deep" />
                <span className="font-body text-body-lg text-navy">
                  استفاده از ارقام فارسی هم‌عرض در جداول
                </span>
              </label>
              {" "}
              <label className="p-gutter-md rounded-md border border-jade-deep bg-jade-tint flex items-center gap-3">
                <input type="checkbox" defaultChecked className="rounded text-jade-deep" />
                <span className="font-body text-body-lg text-navy">
                  تنظیم جهت راست‌به‌چپ روی سند
                </span>
              </label>
              {" "}
              <label className="p-gutter-md rounded-md border border-border-subtle bg-warm-white flex items-center gap-3">
                <input type="checkbox" className="rounded text-jade-deep" />
                <span className="font-body text-body-lg text-text-primary">
                  استفاده از فونت‌های تمام‌بزرگ انگلیسی
                </span>
              </label>
            </div>
          </div>
          <div id="q-tf" hidden className="q-panel flex flex-col gap-gutter-md">
            <h2 className="font-title text-title-lg text-navy">
              ۳. حداقل نسبت کنتراست استاندارد برای متن‌های عادی برابر ۴.۵ به ۱ است.
            </h2>
            <div className="grid grid-cols-2 gap-gutter-md">
              <label className="p-gutter-lg rounded-md border-2 border-jade-deep bg-jade-tint flex items-center gap-3">
                <input type="radio" name="q3" defaultChecked className="text-jade-deep" />
                <span className="font-title text-title-md text-navy">
                  صحیح
                </span>
              </label>
              {" "}
              <label className="p-gutter-lg rounded-md border border-border-subtle bg-warm-white flex items-center gap-3">
                <input type="radio" name="q3" className="text-jade-deep" />
                <span className="font-title text-title-md text-navy">
                  غلط
                </span>
              </label>
            </div>
          </div>
          <div id="q-essay" hidden className="q-panel flex flex-col gap-gutter-md">
            <h2 className="font-title text-title-lg text-navy">
              ۴. تفاوت تست کاربردپذیری تعدیل‌شده و بدون ناظر را در دو پاراگراف توضیح دهید.
            </h2>
            <textarea rows={5} placeholder="پاسخ تشریحی خود را بنویسید..." className="w-full rounded-md bg-warm-white border border-border-subtle p-4 font-body text-body-md" />
          </div>
          <div className="pt-gutter-md border-t border-border-subtle flex items-center justify-between">
            <button type="button" className="px-gutter-lg py-2.5 rounded border border-border-subtle text-navy hover:bg-pale-green font-label text-label-lg">
              سوال قبلی
            </button>
            <div className="flex items-center gap-gutter-sm">
              <button type="button" className="px-gutter-lg py-2.5 rounded bg-pale-green text-navy font-label text-label-lg">
                سوال بعدی
              </button>
              {" "}
              <button type="button" id="open-submit-modal" className="px-gutter-xl py-2.5 rounded bg-jade-deep text-light-on-secondary hover:bg-navy font-label text-label-lg">
                پایان و ثبت آزمون
              </button>
            </div>
          </div>
        </section>
        <aside className="col-span-4 bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
          <h2 className="font-title text-title-md text-navy">
            نقشه سوالات (۲۰ سوال)
          </h2>
          <div className="grid grid-cols-5 gap-2 tabular-nums font-label text-label-md">
            <span className="h-10 rounded bg-jade-deep text-light-on-secondary flex items-center justify-center">
              ۱
            </span>
            {" "}
            <span className="h-10 rounded bg-jade-deep text-light-on-secondary flex items-center justify-center">
              ۲
            </span>
            {" "}
            <span className="h-10 rounded bg-gold-tint border border-matte-gold text-navy flex items-center justify-center">
              ۳
            </span>
            {" "}
            <span className="h-10 rounded bg-navy text-light-on-primary flex items-center justify-center">
              ۴
            </span>
            {" "}
            <span className="h-10 rounded bg-warm-white border border-border-subtle text-navy flex items-center justify-center">
              ۵
            </span>
            {" "}
            <span className="h-10 rounded bg-warm-white border border-border-subtle text-navy flex items-center justify-center">
              ۶
            </span>
            {" "}
            <span className="h-10 rounded bg-warm-white border border-border-subtle text-navy flex items-center justify-center">
              ۷
            </span>
            {" "}
            <span className="h-10 rounded bg-warm-white border border-border-subtle text-navy flex items-center justify-center">
              ۸
            </span>
            {" "}
            <span className="h-10 rounded bg-warm-white border border-border-subtle text-navy flex items-center justify-center">
              ۹
            </span>
            {" "}
            <span className="h-10 rounded bg-warm-white border border-border-subtle text-navy flex items-center justify-center">
              ۱۰
            </span>
          </div>
          <div className="flex flex-col gap-1.5 pt-2 border-t border-border-subtle font-label text-label-md text-light-on-surface-variant">
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-jade-deep"></span>
              {" "}
              پاسخ‌داده‌شده (۲)
            </span>
            {" "}
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-gold-tint border border-matte-gold"></span>
              {" "}
              نشان‌دار (۱)
            </span>
            {" "}
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-warm-white border border-border-subtle"></span>
              {" "}
              بی‌پاسخ (۱۷)
            </span>
          </div>
        </aside>
      </main>
      <div id="submit-modal" hidden className="fixed inset-0 bg-navy/75 z-50 flex items-center justify-center p-4">
        <div className="bg-card-white rounded-lg p-gutter-xl max-w-md w-full flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm text-navy">
            ثبت نهایی آزمون؟
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            پس از ثبت نهایی، امکان بازگشت و تغییر پاسخ‌ها وجود ندارد.
          </p>
          <div className="flex justify-end gap-2">
            <button type="button" id="cancel-submit" className="px-4 py-2 rounded border border-border-subtle text-navy font-label text-label-lg">
              ادامه آزمون
            </button>
            {" "}
            <Link to="/dashboard/exams/result" className="px-4 py-2 rounded bg-jade-deep text-light-on-secondary font-label text-label-lg">
              تایید و ثبت نهایی
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
