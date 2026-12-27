import { Link } from 'react-router-dom'

export default function ContactMobilePage() {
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
        <section className="bg-navy text-light-on-primary py-gutter-xl px-gutter-md flex flex-col gap-gutter-xs">
          <h1 className="font-display text-display-lg-mobile text-light-on-primary">
            تماس و پشتیبانی
          </h1>
          <p className="font-body text-body-md text-pale-green">
            پاسخ‌گویی سریع به سوالات آموزشی و سازمانی.
          </p>
        </section>
        <section className="bg-warm-white py-section-sm px-gutter-md grid grid-cols-2 gap-gutter-sm">
          <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md">
            <span className="font-label text-label-md text-jade-deep">
              تلفن
            </span>
            <p className="font-title text-title-md text-navy tabular-nums">
              ۰۲۱-۸۸۴۵۱۲۰۰
            </p>
          </div>
          <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md">
            <span className="font-label text-label-md text-jade-deep">
              ساعات کاری
            </span>
            <p className="font-title text-title-md text-navy">
              ۹ تا ۱۸
            </p>
          </div>
        </section>
        <section className="bg-pale-green py-section-sm px-gutter-md flex flex-col gap-gutter-md">
          <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-sm text-navy">
              ارسال پیام
            </h2>
            <input type="text" placeholder="نام و نام خانوادگی" className="w-full rounded border border-border-subtle bg-warm-white px-3 py-2 text-body-md" />
            {" "}
            <input type="text" placeholder="شماره تماس یا ایمیل" className="w-full rounded border border-border-subtle bg-warm-white px-3 py-2 text-body-md" />
            {" "}
            <textarea rows={3} placeholder="متن پیام..." className="w-full rounded border border-border-subtle bg-warm-white px-3 py-2 text-body-md" />
            {" "}
            <button type="button" className="w-full py-3 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg">
              ارسال پیام
            </button>
          </div>
          <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md">
            <h3 className="font-title text-title-md text-navy">
              دفتر مرکزی تهران
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              خیابان سهروردی شمالی، پلاک ۱۲۴
            </p>
          </div>
        </section>
        <section className="bg-warm-white py-section-sm px-gutter-md flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-sm text-navy">
            واحدهای مرتبط
          </h2>
          <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex justify-between">
            <span className="font-title text-title-md text-navy">
              فروش سازمانی
            </span>
            {" "}
            <span className="font-label text-label-md text-jade-deep tabular-nums">
              داخلی ۱۰۱
            </span>
          </div>
          <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex justify-between">
            <span className="font-title text-title-md text-navy">
              پشتیبانی فنی
            </span>
            {" "}
            <span className="font-label text-label-md text-jade-deep tabular-nums">
              داخلی ۱۰۲
            </span>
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
    </div>
  )
}
