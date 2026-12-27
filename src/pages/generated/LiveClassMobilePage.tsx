

export default function LiveClassMobilePage() {
  return (
    <div className="bg-navy text-light-on-primary font-body min-h-[884px] flex flex-col">
      <header className="h-14 bg-navy border-b border-light-on-primary/15 px-gutter-md flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded-full bg-light-error text-light-on-error font-label text-label-sm">
            زنده
          </span>
          {" "}
          <span className="font-title text-title-md text-light-on-primary">
            طراحی سیستم
          </span>
        </div>
        <span className="font-label text-label-md text-pale-green tabular-nums">
          ۰۱:۱۲:۴۵ • ۲۸ نفر
        </span>
      </header>
      <main className="flex-1 p-gutter-md flex flex-col gap-gutter-sm">
        <div className="relative rounded-md overflow-hidden bg-warm-white text-navy h-56 p-gutter-md flex flex-col items-center justify-center">
          <span className="font-label text-label-md text-jade-deep">
            اسلاید ۷ از ۱۸
          </span>
          <h1 className="font-title text-title-lg text-navy text-center mt-1">
            معماری توکن‌های رنگ در فیگما
          </h1>
          <div className="absolute bottom-2 left-2 w-24 h-20 rounded overflow-hidden border-2 border-jade-deep">
            <img src="https://lh3.googleusercontent.com/aida/ALJJyrBMoXUvukUs7JCVPauNW1zpyXAV7OxSKnmBRXV7AZD2EcVB77kVaNrXVySKzm9goxTwdIbNxCLezMhSK9F3jL8qxNey6kateP2Uf07JxRknUypi1cD1e_iWL0L8IMvXc40VfDnXuYpoVo8TOqkltccCtwNqFY0BDqfCXmsdrAyX9VsyMufimYr3vZ1UpwOooC3Ug0UrG9nSoPElgsqhhiTM4-aJa8KQWz2dA3lJPGbCmY4aHW0s" alt="مدرس" className="w-full h-full object-cover" />
          </div>
        </div>
        <section className="flex-1 bg-card-white text-text-primary rounded-t-xl p-gutter-md flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between border-b border-border-subtle pb-2">
            <span className="font-title text-title-md text-navy">
              گفتگوی زنده
            </span>
            {" "}
            <span className="font-label text-label-md text-jade-deep tabular-nums">
              ۲۸ حاضر
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <div className="bg-warm-white rounded p-2">
              <span className="font-label text-label-md text-jade-deep">
                دکتر محمدی:
              </span>
              {" "}
              <span className="font-body text-body-md">
                فایل تمرین در بخش فایل‌هاست.
              </span>
            </div>
            <div className="bg-warm-white rounded p-2">
              <span className="font-label text-label-md text-navy">
                مهسا:
              </span>
              {" "}
              <span className="font-body text-body-md">
                ممنون استاد!
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            <input type="text" placeholder="پیام..." className="flex-1 rounded bg-warm-white border border-border-subtle px-3 py-2 font-body text-body-md" />
            {" "}
            <button type="button" className="px-3 rounded bg-jade-deep text-light-on-secondary font-label text-label-md">
              ارسال
            </button>
          </div>
        </section>
      </main>
      <footer className="h-16 bg-navy border-t border-light-on-primary/15 px-gutter-md flex items-center justify-around">
        <button type="button" aria-label="میکروفون" className="w-10 h-10 rounded-full bg-light-on-primary/15 flex items-center justify-center">
          <span className="material-symbols-outlined text-[20px]">
            mic_off
          </span>
        </button>
        {" "}
        <button type="button" aria-label="دوربین" className="w-10 h-10 rounded-full bg-jade-deep flex items-center justify-center">
          <span className="material-symbols-outlined text-[20px]">
            videocam
          </span>
        </button>
        {" "}
        <button type="button" aria-label="بلند کردن دست" className="w-10 h-10 rounded-full bg-matte-gold text-navy flex items-center justify-center">
          <span className="material-symbols-outlined text-[20px]">
            front_hand
          </span>
        </button>
        {" "}
        <button type="button" aria-label="خروج" className="w-10 h-10 rounded-full bg-light-error flex items-center justify-center">
          <span className="material-symbols-outlined text-[20px]">
            call_end
          </span>
        </button>
      </footer>
    </div>
  )
}
