import { useNavigate } from 'react-router-dom'
import DashboardSidebar from '../../components/DashboardSidebar'

export default function AssignmentDetailsDesktopPage() {
  const navigate = useNavigate()
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-screen flex">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-20 bg-card-white border-b border-border-subtle px-gutter-lg flex items-center justify-between gap-gutter-lg sticky top-0 z-30">
          <nav className="flex items-center gap-2 font-label text-label-md text-light-on-surface-variant">
            <span>
              تکالیف
            </span>
            {" "}
            <span className="material-symbols-outlined text-[16px]">
              chevron_left
            </span>
            {" "}
            <span className="text-navy font-label text-label-lg">
              تمرین ۳: توکن‌های رنگ در فیگما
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
          <section className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-md text-jade-deep">
                دوره: طراحی رابط و تجربه کاربری جامع
              </span>
              <h1 className="font-headline text-headline-md text-navy">
                تمرین ۳: طراحی توکن‌های رنگ و تایپوگرافی در فیگما
              </h1>
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                مهلت ارسال: ۲۵ آذر ۱۴۰۵ ساعت ۲۳:۵۹
              </span>
            </div>
            <span className="px-4 py-1.5 rounded-full bg-gold-tint text-navy font-label text-label-lg">
              در انتظار ارسال نهایی
            </span>
          </section>
          <div className="grid grid-cols-12 gap-gutter-lg items-start">
            <div className="col-span-8 flex flex-col gap-gutter-lg">
              <section className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                <h2 className="font-title text-title-lg text-navy">
                  شرح تکلیف و فایل راهنما
                </h2>
                <p className="font-body text-body-md text-text-primary leading-relaxed">
                  لطفاً در فایل فیگمای پیوست‌شده، پالت رنگ اصلی و ثانویه را با توکن‌های معنایی (Surface, On-Surface, Primary) تعریف کرده و خروجی را در قالب فایل fig یا PDF بارگذاری نمایید.
                </p>
                <div className="p-3 rounded bg-pale-green flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[20px] text-jade-deep">
                      attach_file
                    </span>
                    <span className="font-label text-label-lg text-navy">
                      Design_Tokens_Template.fig
                    </span>
                  </div>
                  <a href="#" className="font-label text-label-md text-jade-deep hover:underline" onClick={(e) => e.preventDefault()}>
                    دانلود فایل مدرس
                  </a>
                </div>
              </section>
              <section className="bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                <h2 className="font-title text-title-lg text-navy">
                  پاسخ و بارگذاری فایل
                </h2>
                <textarea rows={4} placeholder="توضیحات یا لینک فایل فیگما را اینجا بنویسید..." className="w-full rounded bg-warm-white border border-border-subtle p-3 font-body text-body-md" />
                {" "}
                <div className="border-2 border-dashed border-jade-deep rounded-lg p-gutter-lg bg-pale-green/50 flex flex-col items-center text-center gap-2">
                  <span className="material-symbols-outlined text-[32px] text-jade-deep">
                    cloud_upload
                  </span>
                  <p className="font-label text-label-lg text-navy">
                    فایل خود را اینجا بکشید و رها کنید یا انتخاب نمایید
                  </p>
                  <span className="font-label text-label-md text-light-on-surface-variant">
                    حداکثر حجم: ۲۵ مگابایت (PDF, ZIP, FIG)
                  </span>
                </div>
                <div className="p-3 rounded bg-warm-white border border-border-subtle flex items-center justify-between gap-gutter-md">
                  <div className="flex-1 flex flex-col gap-1">
                    <div className="flex justify-between font-label text-label-md">
                      <span className="text-navy">
                        Parsa_Tokens_v1.pdf
                      </span>
                      <span className="text-jade-deep tabular-nums">
                        ۱۰۰٪ (۳.۴ مگابایت)
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-pale-green">
                      <div className="h-full bg-jade-deep w-full rounded-full"></div>
                    </div>
                  </div>
                  <button type="button" aria-label="حذف فایل" className="text-light-error hover:bg-gold-tint p-1.5 rounded">
                    <span className="material-symbols-outlined text-[20px]">
                      delete
                    </span>
                  </button>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <button type="button" className="px-gutter-lg py-2.5 rounded border border-border-subtle text-navy font-label text-label-lg">
                    ذخیره پیش‌نویس
                  </button>
                  {" "}
                  <button type="button" className="px-gutter-xl py-2.5 rounded bg-jade-deep text-light-on-secondary hover:bg-navy font-label text-label-lg" onClick={() => navigate("/dashboard/assignments")}>
                    ارسال نهایی تکلیف
                  </button>
                </div>
              </section>
            </div>
            <aside className="col-span-4 bg-card-white border border-border-subtle rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="font-title text-title-lg text-navy">
                وضعیت و بازخورد مدرس
              </h2>
              <div className="p-3 rounded bg-pale-green flex flex-col gap-1">
                <span className="font-label text-label-md text-jade-deep">
                  امکان ویرایش تا پیش از مهلت
                </span>
                {" "}
                <span className="font-body text-body-md text-navy">
                  پس از ارسال نهایی، تا تاریخ ۲۵ آذر می‌توانید فایل را جایگزین کنید.
                </span>
              </div>
              <div className="border-t border-border-subtle pt-gutter-md flex flex-col gap-2">
                <div className="flex justify-between font-label text-label-md">
                  <span className="text-light-on-surface-variant">
                    تاریخ ارسال:
                  </span>
                  <span className="text-navy">
                    هنوز ارسال نشده
                  </span>
                </div>
                <div className="flex justify-between font-label text-label-md">
                  <span className="text-light-on-surface-variant">
                    نمره:
                  </span>
                  <span className="text-navy tabular-nums">
                    — / ۲۰
                  </span>
                </div>
                <div className="p-3 rounded bg-warm-white border border-border-subtle font-body text-body-md text-light-on-surface-variant">
                  بازخورد مدرس پس از تصحیح در این بخش نمایش داده می‌شود.
                </div>
              </div>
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
