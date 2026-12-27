import { Link } from 'react-router-dom'

export default function ClassWaitingRoomDesktopPage() {
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-screen flex flex-col">
      <header className="h-20 bg-card-white border-b border-border-subtle px-gutter-lg flex items-center justify-between">
        <div className="flex items-center gap-gutter-md">
          <a href="#" className="w-10 h-10 rounded bg-navy text-light-on-primary flex items-center justify-center" onClick={(e) => e.preventDefault()}>
            <span className="material-symbols-outlined text-[22px]">
              school
            </span>
          </a>
          <div>
            <h1 className="font-title text-title-lg text-navy">
              کلاس زنده: طراحی سیستم در فیگما (جلسه ۱۰)
            </h1>
            <p className="font-label text-label-md text-light-on-surface-variant">
              مدرس: دکتر سارا محمدی
            </p>
          </div>
        </div>
        <Link to="/dashboard/courses/overview" className="px-gutter-md py-2 rounded border border-border-subtle text-navy hover:bg-pale-green font-label text-label-lg">
          بازگشت به دوره
        </Link>
      </header>
      <main className="flex-1 flex items-center py-section-sm">
        <div className="max-w-[1100px] mx-auto px-gutter-lg w-full grid grid-cols-12 gap-gutter-xl items-stretch">
          <section className="col-span-7 bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <div className="relative rounded-lg overflow-hidden bg-navy h-80">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrC4fq6q-z93-MI3iioJ4jaEv2KUSZl0Kb2LWlR-1DD4xTds5-tg1mg6WCCJkWx8DQDfnqIhes3IErar_wn_IlQuGUbILOyRdF9dUcdWfWv5x5RpY1X1hdabt9TMxp73hjPc1XB7CD2pc62_Hq_oeNa9UXR63N8wwfnDXkaPfRCTH5fQSVx29nEqJLmQ_WhRmuH9x2WcysRW3FIUUtn3AMO_PRCeQO7OMZzz9izkPi58U4jDTXSP" alt="پیش‌نمایش دوربین" className="w-full h-full object-cover opacity-85" />
              <div className="absolute bottom-4 inset-x-4 flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-navy/80 text-light-on-primary font-label text-label-md">
                  پارسا کریمی (شما)
                </span>
                <div className="flex items-center gap-2">
                  <button type="button" aria-label="میکروفون" className="w-11 h-11 rounded-full bg-jade-deep text-light-on-secondary flex items-center justify-center">
                    <span className="material-symbols-outlined text-[20px]">
                      mic
                    </span>
                  </button>
                  {" "}
                  <button type="button" aria-label="دوربین" className="w-11 h-11 rounded-full bg-jade-deep text-light-on-secondary flex items-center justify-center">
                    <span className="material-symbols-outlined text-[20px]">
                      videocam
                    </span>
                  </button>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-gutter-sm">
              <div className="flex flex-col gap-1">
                <label className="font-label text-label-md text-navy">
                  دوربین
                </label>
                {" "}
                <select className="rounded bg-warm-white border border-border-subtle font-body text-body-md py-2 px-3">
                  <option>
                    FaceTime HD Camera
                  </option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label text-label-md text-navy">
                  میکروفون
                </label>
                {" "}
                <select className="rounded bg-warm-white border border-border-subtle font-body text-body-md py-2 px-3">
                  <option>
                    میکروفون داخلی
                  </option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label text-label-md text-navy">
                  بلندگو
                </label>
                {" "}
                <select className="rounded bg-warm-white border border-border-subtle font-body text-body-md py-2 px-3">
                  <option>
                    خروجی پیش‌فرض
                  </option>
                </select>
              </div>
            </div>
          </section>
          <section className="col-span-5 bg-card-white border border-border-subtle rounded-lg p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <div className="bg-pale-green rounded-md p-gutter-md flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[22px] text-jade-deep">
                    wifi
                  </span>
                  <div>
                    <p className="font-title text-title-md text-navy">
                      وضعیت اتصال: پایدار
                    </p>
                    <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                      پینگ ۲۸ میلی‌ثانیه • صدا و تصویر آماده
                    </span>
                  </div>
                </div>
                <button type="button" className="px-3 py-1.5 rounded bg-card-white border border-border-subtle font-label text-label-md text-navy">
                  تست مجدد
                </button>
              </div>
              <div className="bg-navy text-light-on-primary rounded-md p-gutter-lg flex flex-col gap-2">
                <span className="font-label text-label-md text-matte-gold">
                  اتاق انتظار کلاس
                </span>
                <h2 className="font-headline text-headline-sm text-light-on-primary">
                  مدرس تا لحظاتی دیگر کلاس را آغاز می‌کند
                </h2>
                <p className="font-body text-body-md text-pale-green tabular-nums">
                  زمان باقی‌مانده تا شروع: ۰۲:۱۵ • ۲۴ دانش‌پذیر در انتظار
                </p>
              </div>
              <label className="flex items-center gap-2 font-body text-body-md text-text-primary">
                <input type="checkbox" defaultChecked className="rounded border-border-subtle text-jade-deep" />
                {" "}
                <span>
                  ورود با میکروفون بی‌صدا (Mute)
                </span>
              </label>
            </div>
            <Link to="/class/join" className="w-full py-3.5 rounded bg-jade-deep text-light-on-secondary hover:bg-navy text-center font-label text-label-lg">
              ورود به کلاس زنده
            </Link>
          </section>
        </div>
      </main>
      <footer className="bg-card-white border-t border-border-subtle px-gutter-lg py-4 flex items-center justify-between text-light-on-surface-variant font-label text-label-md">
        <span>
          پشتیبانی فنی کلاس آنلاین: ۰۲۱-۸۸۴۵۱۲۰۰
        </span>
        {" "}
        <span className="tabular-nums">
          نسخه ۲.۴.۰
        </span>
      </footer>
    </div>
  )
}
