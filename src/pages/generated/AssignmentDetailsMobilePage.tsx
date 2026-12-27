import { Link, useNavigate } from 'react-router-dom'

export default function AssignmentDetailsMobilePage() {
  const navigate = useNavigate()
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-[884px] flex flex-col pb-20">
      <header className="h-16 bg-card-white border-b border-border-subtle px-gutter-md flex items-center justify-between sticky top-0 z-30">
        <span className="font-title text-title-md text-navy">
          جزئیات تکلیف
        </span>
        {" "}
        <span className="px-2.5 py-1 rounded-full bg-gold-tint text-navy font-label text-label-md">
          در انتظار
        </span>
      </header>
      <main className="flex-1 p-gutter-md flex flex-col gap-gutter-md">
        <section className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex flex-col gap-2">
          <span className="font-label text-label-md text-jade-deep">
            طراحی UI/UX
          </span>
          <h1 className="font-title text-title-lg text-navy">
            تمرین ۳: توکن‌های رنگ در فیگما
          </h1>
          <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
            مهلت: ۲۵ آذر ۱۴۰۵ • ۲۰ نمره
          </span>
          <p className="font-body text-body-md text-text-primary">
            پالت رنگ اصلی و ثانویه را در فایل الگو تعریف و ارسال کنید.
          </p>
          <a href="#" className="p-2.5 rounded bg-pale-green text-jade-deep font-label text-label-md flex items-center justify-between" onClick={(e) => e.preventDefault()}>
            <span>
              Design_Tokens_Template.fig
            </span>
            <span>
              دانلود
            </span>
          </a>
        </section>
        <section className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex flex-col gap-gutter-sm">
          <h2 className="font-title text-title-md text-navy">
            پاسخ شما
          </h2>
          <textarea rows={3} placeholder="توضیحات..." className="w-full rounded bg-warm-white border border-border-subtle p-2.5 font-body text-body-md" />
          <div className="p-3 rounded bg-pale-green flex items-center justify-between">
            <span className="font-label text-label-md text-navy">
              Parsa_Tokens_v1.pdf (۱۰۰٪)
            </span>
            <span className="material-symbols-outlined text-[18px] text-light-error">
              delete
            </span>
          </div>
          <button type="button" className="w-full py-3 rounded bg-jade-deep text-light-on-secondary font-label text-label-lg" onClick={() => navigate("/dashboard/assignments")}>
            ارسال نهایی تکلیف
          </button>
        </section>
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
        <Link to="/dashboard/assignments" className="flex flex-col items-center justify-center gap-0.5 text-jade-deep">
          <span className="material-symbols-outlined text-[20px]">
            assignment
          </span>
          <span className="font-label text-label-sm">
            تکالیف
          </span>
        </Link>
        {" "}
        <Link to="/dashboard/exams" className="flex flex-col items-center justify-center gap-0.5 text-light-on-surface-variant">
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
