import DashboardSidebar from '../../components/DashboardSidebar'

export default function ExamResultDesktopPage() {
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-screen flex">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-20 bg-card-white border-b border-border-subtle px-gutter-lg flex items-center justify-between sticky top-0 z-30">
          <nav className="flex items-center gap-2 font-label text-label-md text-light-on-surface-variant">
            <span>
              آزمون‌ها
            </span>
            {" "}
            <span className="material-symbols-outlined text-[16px]">
              chevron_left
            </span>
            {" "}
            <span className="text-navy font-label text-label-lg">
              نتیجه آزمون
            </span>
          </nav>
          <div className="flex items-center gap-2">
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrC4fq6q-z93-MI3iioJ4jaEv2KUSZl0Kb2LWlR-1DD4xTds5-tg1mg6WCCJkWx8DQDfnqIhes3IErar_wn_IlQuGUbILOyRdF9dUcdWfWv5x5RpY1X1hdabt9TMxp73hjPc1XB7CD2pc62_Hq_oeNa9UXR63N8wwfnDXkaPfRCTH5fQSVx29nEqJLmQ_WhRmuH9x2WcysRW3FIUUtn3AMO_PRCeQO7OMZzz9izkPi58U4jDTXSP" alt="پارسا کریمی" className="w-9 h-9 rounded-full object-cover" />
            {" "}
            <span className="font-label text-label-lg text-navy">
              پارسا کریمی
            </span>
          </div>
        </header>
        <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg">
          <section className="bg-navy text-light-on-primary rounded-lg p-gutter-xl flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <span className="self-start px-3 py-1 rounded-full bg-jade-deep text-light-on-secondary font-label text-label-md">
                قبول‌شده
              </span>
              <h1 className="font-headline text-headline-lg text-light-on-primary">
                نتیجه آزمون میان‌ترم طراحی تجربه کاربری
              </h1>
              <p className="font-body text-body-md text-pale-green tabular-nums">
                تاریخ شرکت: ۲۳ آذر ۱۴۰۵ • مدت زمان صرف‌شده: ۲۵ دقیقه
              </p>
            </div>
            <div className="bg-light-on-primary/10 rounded-lg px-gutter-xl py-gutter-md text-center">
              <span className="font-label text-label-md text-pale-green">
                نمره نهایی
              </span>
              <p className="font-display text-display-lg text-matte-gold tabular-nums">
                ۱۸.۵ / ۲۰
              </p>
            </div>
          </section>
          <section className="grid grid-cols-3 gap-gutter-lg">
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg">
              <span className="font-label text-label-md text-light-on-surface-variant">
                پاسخ صحیح
              </span>
              <p className="font-headline text-headline-md text-jade-deep tabular-nums mt-1">
                ۱۷ سوال
              </p>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg">
              <span className="font-label text-label-md text-light-on-surface-variant">
                پاسخ نادرست
              </span>
              <p className="font-headline text-headline-md text-light-error tabular-nums mt-1">
                ۲ سوال
              </p>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg">
              <span className="font-label text-label-md text-light-on-surface-variant">
                در حال بررسی تشریحی
              </span>
              <p className="font-headline text-headline-md text-navy tabular-nums mt-1">
                ۱ سوال
              </p>
            </div>
          </section>
          <div className="grid grid-cols-12 gap-gutter-lg items-start">
            <section className="col-span-8 bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="font-title text-title-lg text-navy">
                مرور پاسخ‌های صحیح
              </h2>
              <div className="p-gutter-md rounded bg-jade-tint border border-jade-deep flex flex-col gap-1">
                <span className="font-label text-label-md text-jade-deep">
                  سوال ۱ • صحیح
                </span>
                <p className="font-title text-title-md text-navy">
                  مزیت توکن‌های معنایی رنگ چیست؟
                </p>
                <span className="font-body text-body-md text-text-primary">
                  پاسخ شما: جداسازی نقش رنگ از مقدار ثابت
                </span>
              </div>
              <div className="p-gutter-md rounded bg-gold-tint border border-light-error flex flex-col gap-1">
                <span className="font-label text-label-md text-light-error">
                  سوال ۶ • نادرست
                </span>
                <p className="font-title text-title-md text-navy">
                  کدام واحد فاصله‌گذاری در گرید ۸px استاندارد نیست؟
                </p>
                <span className="font-body text-body-md text-navy">
                  پاسخ صحیح: ۱۳px
                </span>
              </div>
            </section>
            <aside className="col-span-4 bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
              <h2 className="font-title text-title-md text-navy">
                یادداشت مدرس
              </h2>
              <div className="flex items-center gap-3">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrBMoXUvukUs7JCVPauNW1zpyXAV7OxSKnmBRXV7AZD2EcVB77kVaNrXVySKzm9goxTwdIbNxCLezMhSK9F3jL8qxNey6kateP2Uf07JxRknUypi1cD1e_iWL0L8IMvXc40VfDnXuYpoVo8TOqkltccCtwNqFY0BDqfCXmsdrAyX9VsyMufimYr3vZ1UpwOooC3Ug0UrG9nSoPElgsqhhiTM4-aJa8KQWz2dA3lJPGbCmY4aHW0s" alt="دکتر سارا محمدی" className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="font-title text-title-md text-navy">
                    دکتر سارا محمدی
                  </p>
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    ۲۳ آذر ۱۴۰۵
                  </span>
                </div>
              </div>
              <p className="font-body text-body-md text-text-primary bg-pale-green p-3 rounded">
                عملکرد بسیار خوبی در بخش توکن‌های رنگ داشتید. برای سوال ۶ بخش گرید را مرور کنید.
              </p>
            </aside>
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
    </div>
  )
}
