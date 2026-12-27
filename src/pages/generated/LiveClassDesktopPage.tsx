import { useLegacyScript } from '../../lib/legacy'

const SCRIPT = "document.getElementById('toggle-reconn').addEventListener('click', () => {\n      const b = document.getElementById('reconn-banner');\n      b.hidden = !b.hidden;\n    });\n    document.getElementById('leave-btn').addEventListener('click', () => {\n      document.getElementById('leave-modal').hidden = false;\n    });\n    document.getElementById('cancel-leave').addEventListener('click', () => {\n      document.getElementById('leave-modal').hidden = true;\n    });\n    const sideBtns = document.querySelectorAll('.lc-side');\n    sideBtns.forEach(btn => {\n      btn.addEventListener('click', () => {\n        sideBtns.forEach(b => b.className = 'lc-side py-3 font-label text-label-lg text-light-on-surface-variant');\n        btn.className = 'lc-side py-3 font-label text-label-lg text-jade-deep border-b-2 border-jade-deep';\n        document.getElementById('side-chat').hidden = btn.dataset.side !== 'chat';\n        document.getElementById('side-users').hidden = btn.dataset.side !== 'users';\n      });\n    });"

export default function LiveClassDesktopPage() {
  useLegacyScript(SCRIPT)
  return (
    <div className="bg-navy text-light-on-primary font-body min-h-screen flex flex-col overflow-x-hidden">
      <header className="min-h-16 bg-navy border-b border-light-on-primary/15 px-gutter-md py-2 flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-gutter-sm">
          <span className="px-2 py-0.5 rounded-full bg-light-error text-light-on-error font-label text-label-md flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-light-on-error"></span>
            {" "}
            <span>
              زنده
            </span>
          </span>
          <h1 className="font-title text-title-md text-light-on-primary">
            طراحی سیستم در فیگما — جلسه ۱۰
          </h1>
          <span className="font-label text-label-md text-pale-green tabular-nums">
            ۰۱:۱۲:۴۵
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button type="button" data-mode="whiteboard" className="lc-mode px-2.5 py-1 rounded-full bg-jade-deep text-light-on-secondary font-label text-label-md">
            نمای تخته
          </button>
          {" "}
          <button type="button" data-mode="screenshare" className="lc-mode px-2.5 py-1 rounded-full bg-light-on-primary/10 text-pale-green font-label text-label-md">
            اشتراک صفحه
          </button>
          {" "}
          <button type="button" data-mode="teacher" className="lc-mode px-2.5 py-1 rounded-full bg-light-on-primary/10 text-pale-green font-label text-label-md">
            نمای مدرس
          </button>
          {" "}
          <button type="button" id="toggle-reconn" className="px-2.5 py-1 rounded-full bg-matte-gold text-navy font-label text-label-md">
            قطع اتصال
          </button>
        </div>
        <div className="flex items-center gap-gutter-sm text-pale-green">
          <span className="flex items-center gap-1 font-label text-label-md tabular-nums">
            <span className="material-symbols-outlined text-[18px]">
              group
            </span>
            {" "}
            ۲۸ نفر
          </span>
          {" "}
          <span className="flex items-center gap-1 font-label text-label-md text-pale-green">
            <span className="material-symbols-outlined text-[18px]">
              signal_cellular_alt
            </span>
            {" "}
            اتصال عالی
          </span>
        </div>
      </header>
      <div id="reconn-banner" hidden className="bg-matte-gold text-navy px-gutter-lg py-2 flex items-center justify-center gap-2 font-label text-label-lg">
        <span className="material-symbols-outlined text-[20px]">
          sync
        </span>
        {" "}
        <span>
          اتصال اینترنت ناپایدار است. در حال تلاش برای برقراری مجدد ارتباط...
        </span>
      </div>
      <div className="flex-1 grid grid-cols-12 gap-gutter-md p-gutter-md min-h-0">
        <div className="col-span-9 flex flex-col gap-gutter-md min-w-0">
          <div className="flex-1 bg-card-white text-text-primary rounded-lg border border-light-on-primary/20 relative overflow-hidden flex flex-col min-h-[420px]">
            <div className="bg-warm-white border-b border-border-subtle px-gutter-md py-2 flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-1.5 flex-wrap">
                <button type="button" aria-label="قلم" className="px-2.5 py-1 rounded bg-navy text-light-on-primary font-label text-label-md flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">
                    edit
                  </span>
                  <span>
                    قلم
                  </span>
                </button>
                {" "}
                <button type="button" aria-label="پاک‌کن" className="px-2.5 py-1 rounded bg-card-white border border-border-subtle text-navy font-label text-label-md flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">
                    ink_eraser
                  </span>
                  <span>
                    پاک‌کن
                  </span>
                </button>
                {" "}
                <span className="w-5 h-5 rounded-full bg-navy border-2 border-card-white cursor-pointer" title="سرمه‌ای"></span>
                {" "}
                <span className="w-5 h-5 rounded-full bg-jade-deep border-2 border-card-white cursor-pointer" title="یشمی"></span>
                {" "}
                <span className="w-5 h-5 rounded-full bg-matte-gold border-2 border-card-white cursor-pointer" title="طلایی"></span>
                {" "}
                <select aria-label="ضخامت قلم" className="rounded bg-card-white border border-border-subtle font-label text-label-md py-1 px-2">
                  <option>
                    ضخامت ۲px
                  </option>
                  <option>
                    ضخامت ۴px
                  </option>
                </select>
                {" "}
                <button type="button" className="px-2.5 py-1 rounded text-light-error hover:bg-gold-tint font-label text-label-md">
                  پاک کردن
                </button>
              </div>
              <button type="button" aria-label="تمام‌صفحه" className="w-8 h-8 rounded border border-border-subtle text-navy flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px]">
                  fullscreen
                </span>
              </button>
            </div>
            <div id="stage-whiteboard" className="flex-1 p-gutter-xl flex flex-col items-center justify-center gap-gutter-md bg-warm-white">
              <span className="px-3 py-1 rounded-full bg-jade-tint text-jade-deep font-label text-label-md">
                اسلاید ۷ از ۱۸
              </span>
              <h2 className="font-headline text-headline-lg text-navy">
                معماری توکن‌های رنگ در سیستم طراحی
              </h2>
              <div className="grid grid-cols-3 gap-gutter-md w-full max-w-2xl">
                <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md text-center">
                  <div className="w-full h-12 rounded bg-navy mb-2"></div>
                  <span className="font-label text-label-md text-navy">
                    Primary Navy
                  </span>
                </div>
                <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md text-center">
                  <div className="w-full h-12 rounded bg-jade-deep mb-2"></div>
                  <span className="font-label text-label-md text-navy">
                    Secondary Jade
                  </span>
                </div>
                <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md text-center">
                  <div className="w-full h-12 rounded bg-pale-green mb-2"></div>
                  <span className="font-label text-label-md text-navy">
                    Surface Alt
                  </span>
                </div>
              </div>
            </div>
            <div className="absolute bottom-4 left-4 w-52 h-32 rounded-md overflow-hidden border-2 border-jade-deep bg-navy">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrBMoXUvukUs7JCVPauNW1zpyXAV7OxSKnmBRXV7AZD2EcVB77kVaNrXVySKzm9goxTwdIbNxCLezMhSK9F3jL8qxNey6kateP2Uf07JxRknUypi1cD1e_iWL0L8IMvXc40VfDnXuYpoVo8TOqkltccCtwNqFY0BDqfCXmsdrAyX9VsyMufimYr3vZ1UpwOooC3Ug0UrG9nSoPElgsqhhiTM4-aJa8KQWz2dA3lJPGbCmY4aHW0s" alt="دکتر سارا محمدی" className="w-full h-full object-cover" />
              {" "}
              <span className="absolute bottom-1.5 right-1.5 px-2 py-0.5 rounded bg-navy/85 text-light-on-primary font-label text-label-sm">
                دکتر سارا محمدی (مدرس)
              </span>
            </div>
          </div>
          <div className="grid grid-cols-5 gap-gutter-sm">
            <div className="relative rounded-md overflow-hidden h-24 bg-light-on-primary/10 border border-jade-deep">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrC4fq6q-z93-MI3iioJ4jaEv2KUSZl0Kb2LWlR-1DD4xTds5-tg1mg6WCCJkWx8DQDfnqIhes3IErar_wn_IlQuGUbILOyRdF9dUcdWfWv5x5RpY1X1hdabt9TMxp73hjPc1XB7CD2pc62_Hq_oeNa9UXR63N8wwfnDXkaPfRCTH5fQSVx29nEqJLmQ_WhRmuH9x2WcysRW3FIUUtn3AMO_PRCeQO7OMZzz9izkPi58U4jDTXSP" alt="پارسا کریمی" className="w-full h-full object-cover" />
              {" "}
              <span className="absolute bottom-1 right-1 px-2 py-0.5 rounded bg-navy/80 text-light-on-primary font-label text-label-sm">
                شما
              </span>
            </div>
            <div className="relative rounded-md overflow-hidden h-24 bg-light-on-primary/10">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrAEc85XfWOBhPgFNyJBqczlioMeL5hCEvrVmmEMkPh6FfHYDIfDUT8IHw6NcLDvSCzgsA4fWQb_QdnmTTsGBYd7P0xqQP_smQTTSwIMlfsy4yIhqPafKQwTM2mpd0AJgj8eYi-ldEZp0Lzj7VLabKWhLmzqFeFUdYCqMT8muJeSjhIuXuQAbtvfj50fAqFWIJGG8v0E0-_gOANDV7P1An1ibv_236chqDioB49hY-6YvASE4W6t2llZ" alt="مهسا رضایی" className="w-full h-full object-cover" />
              {" "}
              <span className="absolute bottom-1 right-1 px-2 py-0.5 rounded bg-navy/80 text-light-on-primary font-label text-label-sm">
                مهسا رضایی
              </span>
            </div>
            <div className="relative rounded-md overflow-hidden h-24 bg-light-on-primary/10">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrBWIjD9uMbZLF-3ziZ_Jv_MNtzHEp8YtyZHHIe8eGWxxIXMRtY-2m-O93VwHG-Br3DYcFOhuSJbmKw9ZesG0kzoVxAtu0mkUM4QDzmZ28Dgawa3IaBsnKGBTnoIbumiljna1wKwNf3fRfeHwL9Xk5ynOb9JYAtTnlqGWibyDxyOlmKyG4ySErBXj_Q_rUVOm_vqUch5Ddqnw2mWCcJLVsnBbVef-9Mzop1Rm81xI8-RVRA0RtqY2n8bol2C" alt="کیانوش راد" className="w-full h-full object-cover" />
              {" "}
              <span className="absolute bottom-1 right-1 px-2 py-0.5 rounded bg-navy/80 text-light-on-primary font-label text-label-sm">
                علیرضا حسینی
              </span>
            </div>
            <div className="relative rounded-md overflow-hidden h-24 bg-light-on-primary/10">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrAgyp2XM5Imz754XdMrL9B74ijRQIay-LAU9D7CwCIacubagISoYsxsIUXNY-u6dJPEheGKRALP7EoYW8RnkbLjvVJpfTlIFD0-sYK6l1HqUYJ9zS0rjejvnRqqoq-vNQHtkxIHMq2qagh0RaY-sM1IPf_Hy6C5t9gJ9mIAPdHqqGCOW-oRVDsSEuJyEjNIGl1qygUHYk2e0SdICA2jp5zkr1Zd3p5VsG83Emb7X0_DzOHNfFqHb4nkiA" alt="نرگس علوی" className="w-full h-full object-cover" />
              {" "}
              <span className="absolute bottom-1 right-1 px-2 py-0.5 rounded bg-navy/80 text-light-on-primary font-label text-label-sm">
                نگار احمدی
              </span>
            </div>
            <div className="rounded-md h-24 bg-light-on-primary/10 flex flex-col items-center justify-center text-pale-green font-label text-label-md tabular-nums">
              <span>
                + ۲۴ دانش‌پذیر دیگر
              </span>
            </div>
          </div>
        </div>
        <aside className="col-span-3 bg-card-white text-text-primary rounded-lg flex flex-col overflow-hidden">
          <div className="grid grid-cols-2 border-b border-border-subtle">
            <button type="button" data-side="chat" className="lc-side py-3 font-label text-label-lg text-jade-deep border-b-2 border-jade-deep">
              گفتگوی زنده
            </button>
            {" "}
            <button type="button" data-side="users" className="lc-side py-3 font-label text-label-lg text-light-on-surface-variant tabular-nums">
              حاضرین (۲۸)
            </button>
          </div>
          <div id="side-chat" className="flex-1 p-gutter-md flex flex-col justify-between gap-gutter-sm">
            <div className="flex flex-col gap-gutter-sm overflow-y-auto">
              <div className="bg-warm-white rounded p-2.5">
                <span className="font-label text-label-md text-jade-deep">
                  دکتر سارا محمدی
                </span>
                <p className="font-body text-body-md text-navy">
                  فایل راهنمای توکن‌ها در گفتگو قرار گرفت.
                </p>
              </div>
              <div className="bg-pale-green rounded p-2.5 flex items-center justify-between">
                <span className="font-label text-label-md text-navy">
                  DesignTokens_v2.pdf
                </span>
                <a href="#" className="font-label text-label-md text-jade-deep" onClick={(e) => e.preventDefault()}>
                  دریافت
                </a>
              </div>
              <div className="bg-warm-white rounded p-2.5">
                <span className="font-label text-label-md text-navy">
                  مهسا رضایی
                </span>
                <p className="font-body text-body-md text-text-primary">
                  سلام استاد، در حالت تاریک هم همین نسبت رنگ حفظ می‌شود؟
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 pt-2 border-t border-border-subtle">
              <input type="text" placeholder="پیام خود را بنویسید..." className="flex-1 rounded bg-warm-white border border-border-subtle px-3 py-2 font-body text-body-md" />
              {" "}
              <button type="button" aria-label="ارسال" className="w-10 h-10 rounded bg-jade-deep text-light-on-secondary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[18px]">
                  send
                </span>
              </button>
            </div>
          </div>
          <div id="side-users" hidden className="flex-1 p-gutter-md flex flex-col gap-2">
            <div className="flex items-center justify-between p-2 rounded bg-warm-white">
              <span className="font-label text-label-lg text-navy">
                دکتر سارا محمدی (مدرس)
              </span>
              <span className="material-symbols-outlined text-[18px] text-jade-deep">
                mic
              </span>
            </div>
            <div className="flex items-center justify-between p-2 rounded bg-warm-white">
              <span className="font-label text-label-lg text-navy">
                پارسا کریمی (شما)
              </span>
              <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant">
                mic_off
              </span>
            </div>
            <div className="flex items-center justify-between p-2 rounded bg-warm-white">
              <span className="font-label text-label-lg text-navy">
                مهسا رضایی
              </span>
              <span className="material-symbols-outlined text-[18px] text-matte-gold">
                front_hand
              </span>
            </div>
          </div>
        </aside>
      </div>
      <footer className="min-h-20 bg-navy border-t border-light-on-primary/15 px-gutter-md py-2 flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <button type="button" className="px-3 py-2 rounded-full bg-light-on-primary/10 hover:bg-light-on-primary/20 text-light-on-primary font-label text-label-md flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[18px]">
              mic_off
            </span>
            <span>
              میکروفون
            </span>
          </button>
          {" "}
          <button type="button" className="px-3 py-2 rounded-full bg-jade-deep text-light-on-secondary font-label text-label-md flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[18px]">
              videocam
            </span>
            <span>
              دوربین
            </span>
          </button>
          {" "}
          <button type="button" className="px-3 py-2 rounded-full bg-light-on-primary/10 hover:bg-light-on-primary/20 text-light-on-primary font-label text-label-md flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[18px]">
              settings
            </span>
            <span>
              تنظیمات
            </span>
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" className="px-3 py-2 rounded-full bg-light-on-primary/10 hover:bg-light-on-primary/20 text-light-on-primary font-label text-label-md flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[18px]">
              screen_share
            </span>
            <span>
              اشتراک صفحه
            </span>
          </button>
          {" "}
          <button type="button" className="px-3 py-2 rounded-full bg-matte-gold text-navy font-label text-label-md flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[18px]">
              front_hand
            </span>
            <span>
              بلند کردن دست
            </span>
          </button>
        </div>
        <button type="button" id="leave-btn" className="px-4 py-2 rounded-full bg-light-error text-light-on-error font-label text-label-lg flex items-center gap-1.5">
          <span className="material-symbols-outlined text-[18px]">
            call_end
          </span>
          {" "}
          <span>
            خروج از کلاس
          </span>
        </button>
      </footer>
      <div id="leave-modal" hidden className="fixed inset-0 bg-navy/75 z-50 flex items-center justify-center p-4">
        <div className="bg-card-white text-text-primary rounded-lg p-gutter-xl max-w-md w-full flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm text-navy">
            خروج از کلاس زنده؟
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            می‌توانید تا پایان زمان کلاس دوباره به این جلسه برگردید.
          </p>
          <div className="flex items-center justify-end gap-gutter-sm">
            <button type="button" id="cancel-leave" className="px-4 py-2 rounded border border-border-subtle text-navy font-label text-label-lg">
              ماندن در کلاس
            </button>
            {" "}
            <a href="#" className="px-4 py-2 rounded bg-light-error text-light-on-error font-label text-label-lg" onClick={(e) => e.preventDefault()}>
              تایید خروج
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
