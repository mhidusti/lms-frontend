import { Link } from 'react-router-dom'

export default function ExamInfoMobilePage() {
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-[884px] flex flex-col pb-20">
      <header className="h-16 bg-card-white border-b border-border-subtle px-gutter-md flex items-center justify-between sticky top-0 z-30">
        <span className="font-title text-title-md text-navy">
          اطلاعات آزمون
        </span>
        {" "}
        <a href="#" className="font-label text-label-md text-jade-deep" onClick={(e) => e.preventDefault()}>
          بازگشت
        </a>
      </header>
      <main className="flex-1 p-gutter-md flex flex-col gap-gutter-md">
        <section className="bg-navy text-light-on-primary rounded-md p-gutter-md">
          <span className="font-label text-label-md text-matte-gold">
            طراحی UI/UX
          </span>
          <h1 className="font-title text-title-lg text-light-on-primary mt-1">
            آزمون میان‌ترم طراحی تجربه کاربری
          </h1>
        </section>
        <div className="grid grid-cols-2 gap-gutter-sm">
          <div className="bg-card-white border border-border-subtle rounded-md p-3">
            <span className="font-label text-label-md text-light-on-surface-variant">
              مدت آزمون
            </span>
            <p className="font-title text-title-md text-navy tabular-nums">
              ۳۰ دقیقه
            </p>
          </div>
          <div className="bg-card-white border border-border-subtle rounded-md p-3">
            <span className="font-label text-label-md text-light-on-surface-variant">
              تعداد سوال
            </span>
            <p className="font-title text-title-md text-navy tabular-nums">
              ۲۰ سوال
            </p>
          </div>
        </div>
        <section className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex flex-col gap-2">
          <h2 className="font-title text-title-md text-navy">
            قوانین آزمون
          </h2>
          <p className="font-body text-body-md text-text-primary">
            • ذخیره خودکار هر ۱۰ ثانیه فعال است.
          </p>
          <p className="font-body text-body-md text-text-primary">
            • پس از شروع امکان توقف زمان وجود ندارد.
          </p>
        </section>
        <div className="bg-pale-green rounded-md p-3 flex items-center gap-2 font-label text-label-md text-jade-deep">
          <span className="material-symbols-outlined text-[18px]">
            verified
          </span>
          {" "}
          <span>
            اتصال و مرورگر آماده است
          </span>
        </div>
        <Link to="/exam/take" className="w-full py-3 rounded bg-jade-deep text-light-on-secondary text-center font-label text-label-lg">
          شروع آزمون
        </Link>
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
