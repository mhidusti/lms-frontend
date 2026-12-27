import { Link } from 'react-router-dom'

export default function ExamResultMobilePage() {
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-[884px] flex flex-col pb-20">
      <header className="h-16 bg-card-white border-b border-border-subtle px-gutter-md flex items-center justify-between sticky top-0 z-30">
        <span className="font-title text-title-md text-navy">
          نتیجه آزمون
        </span>
        {" "}
        <Link to="/dashboard/exams" className="font-label text-label-md text-jade-deep">
          آزمون‌ها
        </Link>
      </header>
      <main className="flex-1 p-gutter-md flex flex-col gap-gutter-md">
        <section className="bg-navy text-light-on-primary rounded-md p-gutter-md flex items-center justify-between">
          <div>
            <span className="font-label text-label-md text-pale-green">
              آزمون میان‌ترم UI/UX
            </span>
            <h1 className="font-title text-title-lg text-light-on-primary">
              وضعیت: قبول‌شده
            </h1>
          </div>
          <span className="font-headline text-headline-lg text-matte-gold tabular-nums">
            ۱۸.۵
          </span>
        </section>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="bg-card-white border border-border-subtle rounded p-2.5">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              صحیح
            </span>
            <p className="font-title text-title-md text-jade-deep tabular-nums">
              ۱۷
            </p>
          </div>
          <div className="bg-card-white border border-border-subtle rounded p-2.5">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              نادرست
            </span>
            <p className="font-title text-title-md text-light-error tabular-nums">
              ۲
            </p>
          </div>
          <div className="bg-card-white border border-border-subtle rounded p-2.5">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              تشریحی
            </span>
            <p className="font-title text-title-md text-navy tabular-nums">
              ۱
            </p>
          </div>
        </div>
        <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex flex-col gap-2">
          <h2 className="font-title text-title-md text-navy">
            یادداشت مدرس
          </h2>
          <p className="font-body text-body-md text-text-primary bg-pale-green p-3 rounded">
            عملکرد بسیار خوبی داشتید. بخش گرید را مرور کنید.
          </p>
        </div>
      </main>
      <nav aria-label="ناوبری پایین موبایل" className="fixed bottom-0 inset-x-0 h-16 bg-card-white border-t border-border-subtle grid grid-cols-5 items-center z-40">
        <Link to="/dashboard" className="flex flex-col items-center justify-center gap-0.5 text-light-on-surface-variant">
          <span className="material-symbols-outlined text-[20px]">
            dashboard
          </span>
          <span className="font-label text-label-sm">
            داشبورد
          </span>
        </Link>
        {" "}
        <Link to="/dashboard/courses" className="flex flex-col items-center justify-center gap-0.5 text-light-on-surface-variant">
          <span className="material-symbols-outlined text-[20px]">
            menu_book
          </span>
          <span className="font-label text-label-sm">
            دوره‌ها
          </span>
        </Link>
        {" "}
        <Link to="/dashboard/schedule" className="flex flex-col items-center justify-center gap-0.5 text-light-on-surface-variant">
          <span className="material-symbols-outlined text-[20px]">
            videocam
          </span>
          <span className="font-label text-label-sm">
            کلاس‌ها
          </span>
        </Link>
        {" "}
        <Link to="/dashboard/assignments" className="flex flex-col items-center justify-center gap-0.5 text-light-on-surface-variant">
          <span className="material-symbols-outlined text-[20px]">
            assignment
          </span>
          <span className="font-label text-label-sm">
            تکالیف
          </span>
        </Link>
        {" "}
        <Link to="/dashboard/exams" className="flex flex-col items-center justify-center gap-0.5 text-jade-deep">
          <span className="material-symbols-outlined text-[20px]">
            quiz
          </span>
          <span className="font-label text-label-sm">
            آزمون‌ها
          </span>
        </Link>
      </nav>
    </div>
  )
}
