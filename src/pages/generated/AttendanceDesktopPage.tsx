import { Link } from 'react-router-dom'
import DashboardSidebar from '../../components/DashboardSidebar'

export default function AttendanceDesktopPage() {
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-screen flex">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-20 bg-card-white border-b border-border-subtle px-gutter-lg flex items-center justify-between gap-gutter-lg sticky top-0 z-30">
          <nav aria-label="مسیر صفحه" className="flex items-center gap-2 font-label text-label-md text-light-on-surface-variant">
            <span>
              پنل دانش‌پذیر
            </span>
            {" "}
            <span className="material-symbols-outlined text-[16px]">
              chevron_left
            </span>
            {" "}
            <span className="text-navy font-label text-label-lg">
              حضور و غیاب
            </span>
          </nav>
          <div className="flex items-center gap-gutter-md">
            <div className="relative w-72">
              <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute right-3 top-1/2 -translate-y-1/2">
                search
              </span>
              {" "}
              <input type="search" placeholder="جست‌وجو در جلسات..." className="w-full pr-9 pl-3 py-2 rounded bg-warm-white border border-border-subtle font-body text-body-md" />
            </div>
            <button type="button" aria-label="اعلان‌ها" className="relative w-10 h-10 rounded-full border border-border-subtle text-navy hover:bg-pale-green flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">
                notifications
              </span>
              {" "}
              <span className="absolute -top-1 -left-1 w-5 h-5 rounded-full bg-matte-gold text-navy font-label text-label-sm flex items-center justify-center tabular-nums">
                ۳
              </span>
            </button>
            {" "}
            <button type="button" aria-label="پیام‌ها" className="relative w-10 h-10 rounded-full border border-border-subtle text-navy hover:bg-pale-green flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">
                mail
              </span>
              {" "}
              <span className="absolute -top-1 -left-1 w-5 h-5 rounded-full bg-jade-deep text-light-on-secondary font-label text-label-sm flex items-center justify-center tabular-nums">
                ۲
              </span>
            </button>
            <div className="flex items-center gap-gutter-sm pr-gutter-sm border-r border-border-subtle">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrC4fq6q-z93-MI3iioJ4jaEv2KUSZl0Kb2LWlR-1DD4xTds5-tg1mg6WCCJkWx8DQDfnqIhes3IErar_wn_IlQuGUbILOyRdF9dUcdWfWv5x5RpY1X1hdabt9TMxp73hjPc1XB7CD2pc62_Hq_oeNa9UXR63N8wwfnDXkaPfRCTH5fQSVx29nEqJLmQ_WhRmuH9x2WcysRW3FIUUtn3AMO_PRCeQO7OMZzz9izkPi58U4jDTXSP" alt="پارسا کریمی" className="w-9 h-9 rounded-full object-cover" />
              <div className="flex flex-col">
                <span className="font-label text-label-lg text-navy">
                  پارسا کریمی
                </span>
                {" "}
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  دانش‌پذیر
                </span>
              </div>
            </div>
          </div>
        </header>
        <main className="flex-1 p-gutter-lg flex flex-col gap-gutter-lg">
          <section className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex items-center justify-between gap-gutter-lg">
            <div>
              <h1 className="font-headline text-headline-sm text-navy">
                تاریخچه حضور و غیاب
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant">
                گزارش دقیق حضور شما در کلاس‌های زنده ترم پاییز ۱۴۰۵
              </p>
            </div>
            <div className="flex items-center gap-gutter-md">
              <select aria-label="انتخاب دوره" className="rounded bg-warm-white border border-border-subtle px-3 py-2 font-label text-label-lg text-navy">
                <option>
                  همه دوره‌ها
                </option>
                <option>
                  طراحی سیستم در فیگما
                </option>
                <option>
                  معماری کامپوننت ری‌اکت
                </option>
                <option>
                  مبانی پایتون
                </option>
              </select>
              {" "}
              <select aria-label="انتخاب ترم" className="rounded bg-warm-white border border-border-subtle px-3 py-2 font-label text-label-lg text-navy">
                <option>
                  ترم پاییز ۱۴۰۵
                </option>
                <option>
                  ترم تابستان ۱۴۰۵
                </option>
              </select>
            </div>
          </section>
          <section className="grid grid-cols-4 gap-gutter-lg">
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex items-center justify-between">
              <div>
                <span className="font-label text-label-md text-light-on-surface-variant">
                  حاضر
                </span>
                <p className="font-headline text-headline-md text-jade-deep tabular-nums mt-1">
                  ۲۸ جلسه
                </p>
              </div>
              <span className="w-11 h-11 rounded-md bg-jade-tint text-jade-deep flex items-center justify-center">
                <span className="material-symbols-outlined text-[22px]">
                  check_circle
                </span>
              </span>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex items-center justify-between">
              <div>
                <span className="font-label text-label-md text-light-on-surface-variant">
                  با تاخیر
                </span>
                <p className="font-headline text-headline-md text-navy tabular-nums mt-1">
                  ۳ جلسه
                </p>
              </div>
              <span className="w-11 h-11 rounded-md bg-gold-tint text-navy flex items-center justify-center">
                <span className="material-symbols-outlined text-[22px]">
                  schedule
                </span>
              </span>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex items-center justify-between">
              <div>
                <span className="font-label text-label-md text-light-on-surface-variant">
                  غایب
                </span>
                <p className="font-headline text-headline-md text-light-error tabular-nums mt-1">
                  ۱ جلسه
                </p>
              </div>
              <span className="w-11 h-11 rounded-md bg-warm-white border border-light-error/30 text-light-error flex items-center justify-center">
                <span className="material-symbols-outlined text-[22px]">
                  cancel
                </span>
              </span>
            </div>
            <div className="bg-navy text-light-on-primary rounded-lg p-gutter-lg flex items-center justify-between">
              <div>
                <span className="font-label text-label-md text-pale-green">
                  نرخ حضور کل
                </span>
                <p className="font-headline text-headline-md text-matte-gold tabular-nums mt-1">
                  ۹۴٪
                </p>
              </div>
              <span className="w-11 h-11 rounded-md bg-light-on-primary/10 text-matte-gold flex items-center justify-center">
                <span className="material-symbols-outlined text-[22px]">
                  insights
                </span>
              </span>
            </div>
          </section>
          <section className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-lg text-navy">
                نمودار حضور ماهانه (ترم پاییز ۱۴۰۵)
              </h2>
              <div className="flex items-center gap-gutter-md font-label text-label-md">
                <span className="flex items-center gap-1.5 text-navy">
                  <span className="w-3 h-3 rounded bg-jade-deep"></span>
                  حاضر
                </span>
                {" "}
                <span className="flex items-center gap-1.5 text-navy">
                  <span className="w-3 h-3 rounded bg-matte-gold"></span>
                  تاخیر
                </span>
                {" "}
                <span className="flex items-center gap-1.5 text-navy">
                  <span className="w-3 h-3 rounded bg-light-error"></span>
                  غایب
                </span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-gutter-xl pt-gutter-md">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between font-label text-label-md">
                  <span className="text-navy">
                    مهر ۱۴۰۵
                  </span>
                  <span className="text-jade-deep tabular-nums">
                    ۹۶٪ حضور
                  </span>
                </div>
                <div className="w-full h-4 rounded-full bg-pale-green overflow-hidden flex">
                  <div className="bg-jade-deep h-full" style={{ width: "90%" }}></div>
                  <div className="bg-matte-gold h-full" style={{ width: "6%" }}></div>
                  <div className="bg-light-error h-full" style={{ width: "4%" }}></div>
                </div>
                <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                  ۱۰ حاضر • ۱ تاخیر • ۰ غایب
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between font-label text-label-md">
                  <span className="text-navy">
                    آبان ۱۴۰۵
                  </span>
                  <span className="text-jade-deep tabular-nums">
                    ۹۲٪ حضور
                  </span>
                </div>
                <div className="w-full h-4 rounded-full bg-pale-green overflow-hidden flex">
                  <div className="bg-jade-deep h-full" style={{ width: "84%" }}></div>
                  <div className="bg-matte-gold h-full" style={{ width: "8%" }}></div>
                  <div className="bg-light-error h-full" style={{ width: "8%" }}></div>
                </div>
                <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                  ۱۰ حاضر • ۱ تاخیر • ۱ غایب
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between font-label text-label-md">
                  <span className="text-navy">
                    آذر ۱۴۰۵
                  </span>
                  <span className="text-jade-deep tabular-nums">
                    ۹۵٪ حضور
                  </span>
                </div>
                <div className="w-full h-4 rounded-full bg-pale-green overflow-hidden flex">
                  <div className="bg-jade-deep h-full" style={{ width: "88%" }}></div>
                  <div className="bg-matte-gold h-full" style={{ width: "12%" }}></div>
                </div>
                <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                  ۸ حاضر • ۱ تاخیر • ۰ غایب
                </span>
              </div>
            </div>
          </section>
          <section className="bg-card-white border border-border-subtle rounded-lg overflow-hidden">
            <div className="p-gutter-lg border-b border-border-subtle flex items-center justify-between">
              <h2 className="font-title text-title-lg text-navy">
                فهرست جلسات
              </h2>
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                نمایش ۵ جلسه اخیر از ۳۲ جلسه
              </span>
            </div>
            <table className="w-full text-right border-collapse">
              <thead className="bg-pale-green text-navy font-label text-label-lg">
                <tr>
                  <th className="py-3 px-gutter-lg">
                    تاریخ
                  </th>
                  <th className="py-3 px-gutter-md">
                    دوره
                  </th>
                  <th className="py-3 px-gutter-md">
                    عنوان جلسه
                  </th>
                  <th className="py-3 px-gutter-md">
                    ساعت ورود
                  </th>
                  <th className="py-3 px-gutter-lg">
                    وضعیت
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle font-body text-body-md">
                <tr>
                  <td className="py-3.5 px-gutter-lg tabular-nums">
                    ۲۱ آذر ۱۴۰۵
                  </td>
                  <td className="py-3.5 px-gutter-md font-label text-label-lg text-navy">
                    مبانی پایتون
                  </td>
                  <td className="py-3.5 px-gutter-md">
                    جلسه ۹: کار با کتابخانه Pandas
                  </td>
                  <td className="py-3.5 px-gutter-md tabular-nums">
                    ۱۰:۰۲
                  </td>
                  <td className="py-3.5 px-gutter-lg">
                    <span className="px-3 py-1 rounded-full bg-jade-tint text-jade-deep font-label text-label-md">
                      حاضر
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-gutter-lg tabular-nums">
                    ۱۹ آذر ۱۴۰۵
                  </td>
                  <td className="py-3.5 px-gutter-md font-label text-label-lg text-navy">
                    طراحی سیستم در فیگما
                  </td>
                  <td className="py-3.5 px-gutter-md">
                    جلسه ۹: کامپوننت‌های تعاملی
                  </td>
                  <td className="py-3.5 px-gutter-md tabular-nums">
                    ۱۶:۱۴
                  </td>
                  <td className="py-3.5 px-gutter-lg">
                    <span className="px-3 py-1 rounded-full bg-gold-tint text-navy font-label text-label-md">
                      با تاخیر (۱۴ دقیقه)
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-gutter-lg tabular-nums">
                    ۱۷ آذر ۱۴۰۵
                  </td>
                  <td className="py-3.5 px-gutter-md font-label text-label-lg text-navy">
                    معماری کامپوننت ری‌اکت
                  </td>
                  <td className="py-3.5 px-gutter-md">
                    جلسه ۷: مدیریت وضعیت با Context
                  </td>
                  <td className="py-3.5 px-gutter-md tabular-nums">
                    ۱۸:۳۰
                  </td>
                  <td className="py-3.5 px-gutter-lg">
                    <span className="px-3 py-1 rounded-full bg-jade-tint text-jade-deep font-label text-label-md">
                      حاضر
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-gutter-lg tabular-nums">
                    ۱۵ آذر ۱۴۰۵
                  </td>
                  <td className="py-3.5 px-gutter-md font-label text-label-lg text-navy">
                    مدیریت محصول
                  </td>
                  <td className="py-3.5 px-gutter-md">
                    جلسه ۶: تدوین نقشه راه محصول
                  </td>
                  <td className="py-3.5 px-gutter-md tabular-nums">
                    —
                  </td>
                  <td className="py-3.5 px-gutter-lg">
                    <span className="px-3 py-1 rounded-full bg-light-error text-light-on-error font-label text-label-md">
                      غایب
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-gutter-lg tabular-nums">
                    ۱۲ آذر ۱۴۰۵
                  </td>
                  <td className="py-3.5 px-gutter-md font-label text-label-lg text-navy">
                    طراحی سیستم در فیگما
                  </td>
                  <td className="py-3.5 px-gutter-md">
                    جلسه ۸: شبکه‌بندی و ریسپانسیو
                  </td>
                  <td className="py-3.5 px-gutter-md tabular-nums">
                    ۱۵:۵۸
                  </td>
                  <td className="py-3.5 px-gutter-lg">
                    <span className="px-3 py-1 rounded-full bg-jade-tint text-jade-deep font-label text-label-md">
                      حاضر
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </section>
        </main>
        <footer className="bg-card-white border-t border-border-subtle px-gutter-lg py-4 flex items-center justify-between text-light-on-surface-variant">
          <div className="flex items-center gap-gutter-lg font-label text-label-md">
            <Link to="/contact" className="hover:text-navy">
              پشتیبانی
            </Link>
            {" "}
            <a href="#" className="hover:text-navy" onClick={(e) => e.preventDefault()}>
              راهنما
            </a>
            {" "}
            <a href="#" className="hover:text-navy" onClick={(e) => e.preventDefault()}>
              قوانین و مقررات
            </a>
          </div>
          <span className="font-label text-label-md tabular-nums">
            نسخه ۲.۴.۰
          </span>
        </footer>
      </div>
    </div>
  )
}
