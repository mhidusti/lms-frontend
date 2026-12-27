import { Link } from 'react-router-dom'

export default function LogoutDesktopPage() {
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-screen flex flex-col">
      <header className="bg-card-white border-b border-border-subtle">
        <div className="max-w-[1200px] mx-auto px-gutter-lg h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-gutter-sm">
            <span className="w-10 h-10 rounded bg-navy text-light-on-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-[22px]">
                school
              </span>
            </span>
            {" "}
            <span className="font-title text-title-lg text-navy">
              آکادمی نوین
            </span>
          </Link>
          <div className="flex items-center gap-gutter-lg">
            <Link to="/" className="font-label text-label-lg text-light-on-surface-variant hover:text-navy flex items-center gap-1">
              <span className="material-symbols-outlined text-[18px]">
                arrow_forward
              </span>
              {" "}
              <span>
                بازگشت به سایت
              </span>
            </Link>
            {" "}
            <Link to="/register/1" className="px-gutter-md py-2 rounded border border-navy text-navy hover:bg-pale-green font-label text-label-lg">
              ثبت‌نام
            </Link>
          </div>
        </div>
      </header>
      <main className="flex-1 flex items-center py-section-sm">
        <div className="max-w-[1200px] mx-auto px-gutter-lg w-full grid grid-cols-12 gap-gutter-xl items-stretch">
          <div className="col-span-6 bg-card-white border border-border-subtle rounded-lg p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <span className="w-14 h-14 rounded-full bg-jade-tint text-jade-deep flex items-center justify-center">
                <span className="material-symbols-outlined text-[28px]">
                  logout
                </span>
              </span>
              <h1 className="font-headline text-headline-lg text-navy">
                با موفقیت از حساب کاربری خارج شدید
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                نشست شما در این دستگاه بسته شد. تمام پیشرفت دوره‌ها و تمرین‌های شما به‌صورت ایمن ذخیره شده‌اند.
              </p>
              <div className="flex flex-col gap-gutter-sm pt-gutter-sm">
                <Link to="/login" className="w-full py-3 rounded bg-jade-deep text-light-on-secondary hover:bg-navy font-label text-label-lg text-center">
                  ورود مجدد به حساب
                </Link>
                {" "}
                <Link to="/" className="w-full py-3 rounded bg-pale-green text-navy hover:bg-jade-tint font-label text-label-lg text-center">
                  بازگشت به صفحه اصلی سایت
                </Link>
              </div>
            </div>
            <div className="pt-gutter-md border-t border-border-subtle flex items-center justify-between text-light-on-surface-variant">
              <Link to="/contact" className="font-label text-label-md text-jade-deep hover:underline">
                سوالی دارید؟
              </Link>
              {" "}
              <span className="font-label text-label-md tabular-nums">
                پشتیبانی: ۰۲۱-۸۸۴۵۱۲۰۰
              </span>
            </div>
          </div>
          <div className="col-span-6 bg-navy text-light-on-primary rounded-lg p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <span className="self-start px-3 py-1 rounded-full bg-matte-gold text-navy font-label text-label-md">
                تا دیدار بعدی
              </span>
              <h2 className="font-headline text-headline-lg text-light-on-primary">
                یادگیری مستمر حتی در چند دقیقه روزانه
              </h2>
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrAYdGVvo1NIxT0RzXWm4biVx5EBL5I7Qjf2mdi4gILZkXNxV4rrW6Sae27sBYGN4TcAlAQdZUyjEKOXtictn2U_JoFOW_bAtRQPTTF8g31CtwVFFss8ji57X84k3V0ShWcuI3fUNxL9ug1GQsH6rDa_s2k3bYqBQCFH7B3AMurhkA2u6EmzR6Uh1MdexB_gW9uRpF9twtIsp5ivFlvD12BgEcDYjWave_nZdFy7wONoo0onCCvgAw" alt="وبینارهای آکادمی نوین" className="w-full h-56 object-cover rounded-md border border-light-on-primary/20" />
            </div>
            <ul className="flex flex-col gap-gutter-sm">
              <li className="flex items-center gap-gutter-sm font-body text-body-md text-pale-green">
                <span className="material-symbols-outlined text-[20px] text-matte-gold">
                  event
                </span>
                {" "}
                <span>
                  وبینارهای رایگان آخر هفته در تقویم آموزشی
                </span>
              </li>
              <li className="flex items-center gap-gutter-sm font-body text-body-md text-pale-green">
                <span className="material-symbols-outlined text-[20px] text-matte-gold">
                  bookmark
                </span>
                {" "}
                <span>
                  ذخیره خودکار آخرین دقیقه مشاهده ویدیوها
                </span>
              </li>
              <li className="flex items-center gap-gutter-sm font-body text-body-md text-pale-green">
                <span className="material-symbols-outlined text-[20px] text-matte-gold">
                  verified
                </span>
                {" "}
                <span>
                  دسترسی همیشگی به گواهینامه‌های صادرشده
                </span>
              </li>
            </ul>
          </div>
        </div>
      </main>
      <footer className="bg-card-white border-t border-border-subtle py-4 px-gutter-lg">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between text-light-on-surface-variant">
          <p className="font-label text-label-md">
            © ۱۴۰۵ آکادمی نوین
          </p>
          <div className="flex items-center gap-gutter-lg">
            <a href="#" className="font-label text-label-md hover:text-navy" onClick={(e) => e.preventDefault()}>
              قوانین و مقررات
            </a>
            {" "}
            <a href="#" className="font-label text-label-md hover:text-navy" onClick={(e) => e.preventDefault()}>
              حریم خصوصی
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
