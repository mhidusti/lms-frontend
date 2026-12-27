import { Link } from 'react-router-dom'
import DashboardSidebar from '../../components/DashboardSidebar'

export default function ExamsDesktopPage() {
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-screen flex">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-20 bg-card-white border-b border-border-subtle px-gutter-lg flex items-center justify-between gap-gutter-lg sticky top-0 z-30">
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
              آزمون‌ها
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
              <span className="self-start px-3 py-1 rounded-full bg-matte-gold text-navy font-label text-label-md">
                آزمون فعال
              </span>
              <h1 className="font-headline text-headline-lg text-light-on-primary">
                آزمون میان‌ترم طراحی تجربه کاربری
              </h1>
              <p className="font-body text-body-md text-pale-green tabular-nums">
                مهلت شرکت: تا ۲۸ آذر ۱۴۰۵ • ۳۰ دقیقه • ۲۰ سوال
              </p>
            </div>
            <Link to="/login" className="px-gutter-xl py-3 rounded bg-jade-deep text-light-on-secondary hover:bg-jade font-label text-label-lg">
              ورود به اطلاعات آزمون
            </Link>
          </section>
          <div className="flex items-center gap-2">
            <button type="button" className="px-4 py-2 rounded-full bg-navy text-light-on-primary font-label text-label-lg tabular-nums">
              فعال (۱)
            </button>
            {" "}
            <button type="button" className="px-4 py-2 rounded-full bg-card-white border border-border-subtle text-navy font-label text-label-lg tabular-nums">
              پیش‌رو (۲)
            </button>
            {" "}
            <button type="button" className="px-4 py-2 rounded-full bg-card-white border border-border-subtle text-navy font-label text-label-lg tabular-nums">
              برگزارشده (۵)
            </button>
          </div>
          <section className="grid grid-cols-3 gap-gutter-lg">
            <div className="bg-card-white border border-jade-deep rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-jade-tint text-jade-deep font-label text-label-md">
                  فعال
                </span>
                <h2 className="font-title text-title-lg text-navy mt-2">
                  آزمون میان‌ترم طراحی UI/UX
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant tabular-nums mt-1">
                  ۲۰ سوال • ۳۰ دقیقه • تا ۲۸ آذر
                </p>
              </div>
              <Link to="/exam/take" className="w-full py-2.5 rounded bg-jade-deep text-light-on-secondary text-center font-label text-label-lg">
                شروع آزمون
              </Link>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-pale-green text-navy font-label text-label-md">
                  پیش‌رو
                </span>
                <h2 className="font-title text-title-lg text-navy mt-2">
                  آزمونک معماری React
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant tabular-nums mt-1">
                  ۱۵ سوال • ۲۰ دقیقه • ۱ دی ۱۴۰۵
                </p>
              </div>
              <span className="w-full py-2.5 rounded bg-warm-white text-light-on-surface-variant text-center font-label text-label-lg">
                زمان شروع نرسیده
              </span>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-pale-green text-navy font-label text-label-md">
                  پیش‌رو
                </span>
                <h2 className="font-title text-title-lg text-navy mt-2">
                  آزمون عملی پایتون و داده
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant tabular-nums mt-1">
                  ۱۰ سوال • ۴۵ دقیقه • ۵ دی ۱۴۰۵
                </p>
              </div>
              <span className="w-full py-2.5 rounded bg-warm-white text-light-on-surface-variant text-center font-label text-label-lg">
                زمان شروع نرسیده
              </span>
            </div>
          </section>
          <section className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-title text-title-lg text-navy">
              تاریخچه آزمون‌های برگزارشده
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-right">
                <thead className="bg-pale-green font-label text-label-md text-navy">
                  <tr>
                    <th className="p-3 rounded-r">
                      عنوان آزمون
                    </th>
                    <th className="p-3">
                      دوره
                    </th>
                    <th className="p-3">
                      تاریخ
                    </th>
                    <th className="p-3">
                      نمره
                    </th>
                    <th className="p-3 rounded-l">
                      عملیات
                    </th>
                  </tr>
                </thead>
                <tbody className="font-body text-body-md divide-y divide-border-subtle">
                  <tr>
                    <td className="p-3 text-navy">
                      آزمونک ۴: اصول تایپوگرافی
                    </td>
                    <td className="p-3">
                      طراحی UI/UX
                    </td>
                    <td className="p-3 tabular-nums">
                      ۱۵ آذر ۱۴۰۵
                    </td>
                    <td className="p-3 text-jade-deep tabular-nums">
                      ۱۹ از ۲۰
                    </td>
                    <td className="p-3">
                      <Link to="/dashboard/grades" className="text-jade-deep font-label text-label-md hover:underline">
                        مشاهده کارنامه
                      </Link>
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 text-navy">
                      آزمونک ۳: هوک‌های پایه
                    </td>
                    <td className="p-3">
                      توسعه React
                    </td>
                    <td className="p-3 tabular-nums">
                      ۱۰ آذر ۱۴۰۵
                    </td>
                    <td className="p-3 text-jade-deep tabular-nums">
                      ۱۸ از ۲۰
                    </td>
                    <td className="p-3">
                      <Link to="/dashboard/grades" className="text-jade-deep font-label text-label-md hover:underline">
                        مشاهده کارنامه
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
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
