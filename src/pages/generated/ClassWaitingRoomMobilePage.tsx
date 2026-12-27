import { Link } from 'react-router-dom'

export default function ClassWaitingRoomMobilePage() {
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-[884px] flex flex-col">
      <header className="h-16 bg-card-white border-b border-border-subtle px-gutter-md flex items-center justify-between">
        <span className="font-title text-title-md text-navy">
          طراحی سیستم در فیگما
        </span>
        {" "}
        <Link to="/logout" className="font-label text-label-md text-jade-deep">
          خروج
        </Link>
      </header>
      <main className="flex-1 p-gutter-md flex flex-col gap-gutter-md">
        <div className="relative rounded-md overflow-hidden bg-navy h-56">
          <img src="https://lh3.googleusercontent.com/aida/ALJJyrC4fq6q-z93-MI3iioJ4jaEv2KUSZl0Kb2LWlR-1DD4xTds5-tg1mg6WCCJkWx8DQDfnqIhes3IErar_wn_IlQuGUbILOyRdF9dUcdWfWv5x5RpY1X1hdabt9TMxp73hjPc1XB7CD2pc62_Hq_oeNa9UXR63N8wwfnDXkaPfRCTH5fQSVx29nEqJLmQ_WhRmuH9x2WcysRW3FIUUtn3AMO_PRCeQO7OMZzz9izkPi58U4jDTXSP" alt="پیش‌نمایش دوربین" className="w-full h-full object-cover opacity-85" />
          <div className="absolute bottom-3 inset-x-3 flex justify-center gap-3">
            <button type="button" aria-label="میکروفون" className="w-10 h-10 rounded-full bg-jade-deep text-light-on-secondary flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">
                mic
              </span>
            </button>
            {" "}
            <button type="button" aria-label="دوربین" className="w-10 h-10 rounded-full bg-jade-deep text-light-on-secondary flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">
                videocam
              </span>
            </button>
          </div>
        </div>
        <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between bg-pale-green p-3 rounded">
            <span className="font-label text-label-md text-navy">
              اتصال پایدار (۲۸ms)
            </span>
            {" "}
            <span className="font-label text-label-md text-jade-deep tabular-nums">
              ۰۲:۱۵ تا شروع
            </span>
          </div>
          <select className="w-full rounded bg-warm-white border border-border-subtle font-body text-body-md py-2 px-3">
            <option>
              میکروفون پیش‌فرض
            </option>
          </select>
          {" "}
          <Link to="/class/join" className="w-full py-3 rounded bg-jade-deep text-light-on-secondary text-center font-label text-label-lg">
            ورود به کلاس زنده
          </Link>
        </div>
      </main>
      <footer className="bg-card-white border-t border-border-subtle px-gutter-md py-3 flex items-center justify-between text-light-on-surface-variant font-label text-label-md">
        <span>
          پشتیبانی کلاس
        </span>
        {" "}
        <span className="tabular-nums">
          نسخه ۲.۴.۰
        </span>
      </footer>
    </div>
  )
}
