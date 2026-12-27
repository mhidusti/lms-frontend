import DashboardSidebar from '../../components/DashboardSidebar'

export default function GradesDesktopPage() {
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-screen flex">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-20 bg-card-white border-b border-border-subtle px-gutter-lg flex items-center justify-between sticky top-0 z-30">
          <nav className="flex items-center gap-2 font-label text-label-md text-light-on-surface-variant">
            <span>
              پنل دانش‌پذیر
            </span>
            {" "}
            <span className="material-symbols-outlined text-[16px]">
              chevron_left
            </span>
            {" "}
            <span className="text-navy font-label text-label-lg">
              نمرات و کارنامه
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
          <div className="flex items-center justify-between">
            <h1 className="font-headline text-headline-lg text-navy">
              نمرات و کارنامه تحصیلی
            </h1>
            <div className="flex items-center gap-gutter-sm">
              <select className="rounded bg-card-white border border-border-subtle px-4 py-2.5 font-label text-label-lg">
                <option>
                  ترم پاییز ۱۴۰۵
                </option>
                <option>
                  ترم تابستان ۱۴۰۵
                </option>
              </select>
              {" "}
              <button type="button" className="px-gutter-lg py-2.5 rounded bg-navy text-light-on-primary hover:bg-jade-deep font-label text-label-lg flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">
                  download
                </span>
                {" "}
                <span>
                  دریافت کارنامه PDF
                </span>
              </button>
            </div>
          </div>
          <section className="grid grid-cols-3 gap-gutter-lg">
            <div className="bg-navy text-light-on-primary rounded-lg p-gutter-lg">
              <span className="font-label text-label-md text-pale-green">
                معدل کل ترم
              </span>
              <p className="font-display text-display-lg text-matte-gold tabular-nums mt-1">
                ۱۸.۶ از ۲۰
              </p>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg">
              <span className="font-label text-label-md text-light-on-surface-variant">
                وضعیت نهایی
              </span>
              <p className="font-headline text-headline-md text-jade-deep mt-2">
                قبول — ممتاز
              </p>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg">
              <span className="font-label text-label-md text-light-on-surface-variant">
                واحدهای گذرانده
              </span>
              <p className="font-headline text-headline-md text-navy tabular-nums mt-2">
                ۴ دوره فعال
              </p>
            </div>
          </section>
          <div className="grid grid-cols-12 gap-gutter-lg">
            <section className="col-span-6 bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="font-title text-title-lg text-navy">
                روند نمرات در ترم‌های اخیر
              </h2>
              <div className="h-40 flex items-end justify-between gap-gutter-lg border-b border-border-subtle pb-2">
                <div className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full bg-jade-tint rounded-t h-24"></div>
                  <span className="font-label text-label-md tabular-nums">
                    بهار ۱۴۰۵ (۱۷.۸)
                  </span>
                </div>
                <div className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full bg-jade-tint rounded-t h-28"></div>
                  <span className="font-label text-label-md tabular-nums">
                    تابستان ۱۴۰۵ (۱۸.۲)
                  </span>
                </div>
                <div className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full bg-jade-deep rounded-t h-32"></div>
                  <span className="font-label text-label-md text-navy tabular-nums">
                    پاییز ۱۴۰۵ (۱۸.۶)
                  </span>
                </div>
              </div>
            </section>
            <section className="col-span-6 bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
              <h2 className="font-title text-title-lg text-navy">
                عملکرد به تفکیک دوره
              </h2>
              <div className="flex flex-col gap-3">
                <div>
                  <div className="flex justify-between font-label text-label-md mb-1">
                    <span>
                      طراحی رابط و تجربه کاربری
                    </span>
                    <span className="tabular-nums text-jade-deep">
                      ۱۹.۲
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-pale-green">
                    <div className="h-full bg-jade-deep w-11/12 rounded-full"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between font-label text-label-md mb-1">
                    <span>
                      توسعه فرانت‌اند با React
                    </span>
                    <span className="tabular-nums text-jade-deep">
                      ۱۸.۴
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-pale-green">
                    <div className="h-full bg-jade-deep w-5/6 rounded-full"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between font-label text-label-md mb-1">
                    <span>
                      پایتون و تحلیل داده
                    </span>
                    <span className="tabular-nums text-navy">
                      ۱۸.۱
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-pale-green">
                    <div className="h-full bg-navy w-4/5 rounded-full"></div>
                  </div>
                </div>
              </div>
            </section>
          </div>
          <section className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-title text-title-lg text-navy">
              جدول نمرات آزمون‌ها و تکالیف
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-right">
                <thead className="bg-pale-green font-label text-label-md text-navy">
                  <tr>
                    <th className="p-3 rounded-r">
                      نام دوره
                    </th>
                    <th className="p-3">
                      تکالیف
                    </th>
                    <th className="p-3">
                      میان‌ترم
                    </th>
                    <th className="p-3">
                      نهایی
                    </th>
                    <th className="p-3 rounded-l">
                      وضعیت
                    </th>
                  </tr>
                </thead>
                <tbody className="font-body text-body-md divide-y divide-border-subtle tabular-nums">
                  <tr>
                    <td className="p-3 text-navy">
                      طراحی رابط و تجربه کاربری
                    </td>
                    <td className="p-3">
                      ۱۹.۵
                    </td>
                    <td className="p-3">
                      ۱۸.۵
                    </td>
                    <td className="p-3 text-jade-deep">
                      ۱۹.۲
                    </td>
                    <td className="p-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-jade-tint text-jade-deep font-label text-label-md">
                        قبول
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 text-navy">
                      توسعه فرانت‌اند با React
                    </td>
                    <td className="p-3">
                      ۱۸.۸
                    </td>
                    <td className="p-3">
                      ۱۸.۰
                    </td>
                    <td className="p-3 text-jade-deep">
                      ۱۸.۴
                    </td>
                    <td className="p-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-jade-tint text-jade-deep font-label text-label-md">
                        قبول
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 text-navy">
                      پایتون و تحلیل داده
                    </td>
                    <td className="p-3">
                      ۱۹.۰
                    </td>
                    <td className="p-3">
                      ۱۷.۵
                    </td>
                    <td className="p-3 text-navy">
                      ۱۸.۱
                    </td>
                    <td className="p-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-jade-tint text-jade-deep font-label text-label-md">
                        قبول
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
          <section className="bg-pale-green border border-border-subtle rounded-lg p-gutter-lg flex items-center justify-between">
            <div>
              <h2 className="font-title text-title-lg text-navy">
                پیش‌نمایش کارنامه رسمی ترم پاییز ۱۴۰۵
              </h2>
              <p className="font-body text-body-md text-text-primary">
                شامل مهر دیجیتال آکادمی نوین و تاییدیه ریزنمرات برای ارائه به سازمان‌ها.
              </p>
            </div>
            <button type="button" className="px-gutter-lg py-2.5 rounded bg-card-white border border-border-subtle text-navy font-label text-label-lg">
              مشاهده پیش‌نمایش چاپ
            </button>
          </section>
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
