import { Link } from 'react-router-dom'

export default function ClassEndedDesktopPage() {
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-screen flex flex-col">
      <header className="h-20 bg-card-white border-b border-border-subtle px-gutter-lg flex items-center justify-between">
        <div className="flex items-center gap-gutter-md">
          <a href="#" className="w-10 h-10 rounded bg-navy text-light-on-primary flex items-center justify-center" onClick={(e) => e.preventDefault()}>
            <span className="material-symbols-outlined text-[22px]">
              school
            </span>
          </a>
          {" "}
          <span className="font-title text-title-lg text-navy">
            طراحی سیستم در فیگما — جلسه ۱۰
          </span>
        </div>
        <Link to="/dashboard" className="px-gutter-md py-2 rounded bg-navy text-light-on-primary font-label text-label-lg">
          بازگشت به داشبورد
        </Link>
      </header>
      <main className="flex-1 py-section-sm">
        <div className="max-w-[960px] mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
          <section className="bg-navy text-light-on-primary rounded-lg p-gutter-xl flex items-center justify-between gap-gutter-lg">
            <div className="flex flex-col gap-2">
              <span className="self-start px-3 py-1 rounded-full bg-jade-deep text-light-on-secondary font-label text-label-md">
                پایان جلسه
              </span>
              <h1 className="font-headline text-headline-lg text-light-on-primary">
                کلاس امروز با موفقیت به پایان رسید
              </h1>
              <p className="font-body text-body-lg text-pale-green tabular-nums">
                مدت زمان برگزاری: ۱ ساعت و ۲۴ دقیقه • تاریخ: ۲۳ آذر ۱۴۰۵
              </p>
            </div>
            <span className="w-16 h-16 rounded-full bg-light-on-primary/10 text-matte-gold flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[36px]">
                task_alt
              </span>
            </span>
          </section>
          <section className="grid grid-cols-3 gap-gutter-lg">
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg">
              <span className="font-label text-label-md text-light-on-surface-variant">
                وضعیت حضور شما
              </span>
              <p className="font-title text-title-lg text-jade-deep mt-1">
                حاضر (کامل)
              </p>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg">
              <span className="font-label text-label-md text-light-on-surface-variant">
                مدت حضور
              </span>
              <p className="font-title text-title-lg text-navy tabular-nums mt-1">
                ۸۲ دقیقه
              </p>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg">
              <span className="font-label text-label-md text-light-on-surface-variant">
                مشارکت و گفتگو
              </span>
              <p className="font-title text-title-lg text-navy tabular-nums mt-1">
                ۴ پیام، ۱ پرسش
              </p>
            </div>
          </section>
          <div className="grid grid-cols-12 gap-gutter-lg">
            <section className="col-span-7 bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="font-title text-title-lg text-navy">
                ویدیو ضبط‌شده و فایل‌های جلسه
              </h2>
              <div className="p-gutter-md rounded-md bg-pale-green flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[24px] text-jade-deep">
                    play_circle
                  </span>
                  <div>
                    <p className="font-title text-title-md text-navy">
                      ویدیو کامل جلسه ۱۰
                    </p>
                    <span className="font-label text-label-md text-light-on-surface-variant">
                      در حال پردازش (آماده تا ۱۰ دقیقه دیگر)
                    </span>
                  </div>
                </div>
                <Link to="/dashboard/recordings" className="font-label text-label-lg text-jade-deep">
                  مشاهده آرشیو
                </Link>
              </div>
              <div className="p-gutter-md rounded-md bg-warm-white border border-border-subtle flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[24px] text-navy">
                    description
                  </span>
                  <div>
                    <p className="font-title text-title-md text-navy">
                      اسلایدهای طراحی سیستم (PDF)
                    </p>
                    <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                      ۴.۲ مگابایت
                    </span>
                  </div>
                </div>
                <a href="#" className="px-3 py-1.5 rounded bg-navy text-light-on-primary font-label text-label-md" onClick={(e) => e.preventDefault()}>
                  دریافت فایل
                </a>
              </div>
            </section>
            <section className="col-span-5 bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-md text-jade-deep">
                  جلسه بعدی این دوره
                </span>
                <h2 className="font-title text-title-lg text-navy">
                  تست کاربردپذیری و تحلیل بازخورد
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                  چهارشنبه ۲۵ آذر ۱۴۰۵ • ساعت ۱۶:۰۰
                </p>
              </div>
              <a href="#" className="w-full py-3 rounded bg-pale-green text-navy text-center font-label text-label-lg" onClick={(e) => e.preventDefault()}>
                افزودن به تقویم
              </a>
            </section>
          </div>
        </div>
      </main>
      <footer className="bg-card-white border-t border-border-subtle px-gutter-lg py-4 flex items-center justify-between text-light-on-surface-variant font-label text-label-md">
        <span>
          پشتیبانی • راهنما • قوانین
        </span>
        {" "}
        <span className="tabular-nums">
          نسخه ۲.۴.۰
        </span>
      </footer>
    </div>
  )
}
