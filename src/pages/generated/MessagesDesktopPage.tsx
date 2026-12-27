import { Link } from 'react-router-dom'
import { useLegacyScript } from '../../lib/legacy'
import DashboardSidebar from '../../components/DashboardSidebar'

const SCRIPT = "document.querySelectorAll('.delete-msg').forEach(btn => {\n      btn.addEventListener('click', () => {\n        btn.closest('.self-end').remove();\n      });\n    });\n    document.getElementById('send-msg').addEventListener('click', () => {\n      const inp = document.getElementById('msg-input');\n      if (!inp.value.trim()) return;\n      const div = document.createElement('div');\n      div.className = 'self-end max-w-md flex flex-col items-end gap-1.5';\n      div.innerHTML = `<div class=\"bg-navy text-light-on-primary rounded-lg p-gutter-md\"><p class=\"font-body text-body-md\">${inp.value}</p></div>`;\n      document.getElementById('chat-feed').appendChild(div);\n      inp.value = '';\n    });"

export default function MessagesDesktopPage() {
  useLegacyScript(SCRIPT)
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
              پیام‌ها
            </span>
          </nav>
          <div className="flex items-center gap-gutter-md">
            <div className="relative w-72">
              <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute right-3 top-1/2 -translate-y-1/2">
                search
              </span>
              {" "}
              <input type="search" placeholder="جست‌وجو در پیام‌ها..." className="w-full pr-9 pl-3 py-2 rounded bg-warm-white border border-border-subtle font-body text-body-md" />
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
        <main className="flex-1 p-gutter-lg flex flex-col">
          <div className="flex-1 bg-card-white border border-border-subtle rounded-lg grid grid-cols-12 overflow-hidden min-h-[700px]">
            <section className="col-span-3 border-l border-border-subtle flex flex-col">
              <div className="p-gutter-md border-b border-border-subtle flex flex-col gap-gutter-sm">
                <h1 className="font-title text-title-lg text-navy">
                  گفتگوها
                </h1>
                <div className="relative">
                  <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute right-3 top-1/2 -translate-y-1/2">
                    search
                  </span>
                  {" "}
                  <input type="search" placeholder="جست‌وجو..." className="w-full pr-9 pl-3 py-1.5 rounded bg-warm-white border border-border-subtle font-body text-body-md" />
                </div>
                <div className="grid grid-cols-2 gap-1 bg-warm-white p-1 rounded border border-border-subtle">
                  <button type="button" data-tab="all" className="msg-tab py-1 rounded bg-jade-deep text-light-on-secondary font-label text-label-md">
                    همه (۲)
                  </button>
                  {" "}
                  <button type="button" data-tab="group" className="msg-tab py-1 rounded font-label text-label-md text-light-on-surface-variant">
                    گروهی و خصوصی
                  </button>
                </div>
              </div>
              <div className="flex-1 divide-y divide-border-subtle overflow-y-auto">
                <button type="button" className="w-full text-right p-gutter-md bg-jade-tint/60 flex items-start gap-gutter-sm">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrBMoXUvukUs7JCVPauNW1zpyXAV7OxSKnmBRXV7AZD2EcVB77kVaNrXVySKzm9goxTwdIbNxCLezMhSK9F3jL8qxNey6kateP2Uf07JxRknUypi1cD1e_iWL0L8IMvXc40VfDnXuYpoVo8TOqkltccCtwNqFY0BDqfCXmsdrAyX9VsyMufimYr3vZ1UpwOooC3Ug0UrG9nSoPElgsqhhiTM4-aJa8KQWz2dA3lJPGbCmY4aHW0s" alt="دکتر سارا محمدی" className="w-10 h-10 rounded-full object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-lg text-navy">
                        دکتر سارا محمدی
                      </span>
                      {" "}
                      <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                        ۱۴:۲۰
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <span className="font-body text-body-md text-text-primary truncate">
                        فایل راهنمای توکن‌ها را بررسی کنید.
                      </span>
                      {" "}
                      <span className="w-5 h-5 rounded-full bg-jade-deep text-light-on-secondary font-label text-label-sm flex items-center justify-center tabular-nums shrink-0">
                        ۱
                      </span>
                    </div>
                  </div>
                </button>
                {" "}
                <button type="button" className="w-full text-right p-gutter-md hover:bg-warm-white flex items-start gap-gutter-sm">
                  <span className="w-10 h-10 rounded-full bg-navy text-light-on-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">
                      groups
                    </span>
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-lg text-navy">
                        گروه طراحی سیستم
                      </span>
                      {" "}
                      <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                        ۱۲:۰۵
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <span className="font-body text-body-md text-light-on-surface-variant truncate">
                        مهسا: سوال درباره حالت تاریک...
                      </span>
                      {" "}
                      <span className="w-5 h-5 rounded-full bg-matte-gold text-navy font-label text-label-sm flex items-center justify-center tabular-nums shrink-0">
                        ۲
                      </span>
                    </div>
                  </div>
                </button>
                {" "}
                <button type="button" className="w-full text-right p-gutter-md hover:bg-warm-white flex items-start gap-gutter-sm">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrBWIjD9uMbZLF-3ziZ_Jv_MNtzHEp8YtyZHHIe8eGWxxIXMRtY-2m-O93VwHG-Br3DYcFOhuSJbmKw9ZesG0kzoVxAtu0mkUM4QDzmZ28Dgawa3IaBsnKGBTnoIbumiljna1wKwNf3fRfeHwL9Xk5ynOb9JYAtTnlqGWibyDxyOlmKyG4ySErBXj_Q_rUVOm_vqUch5Ddqnw2mWCcJLVsnBbVef-9Mzop1Rm81xI8-RVRA0RtqY2n8bol2C" alt="کیانوش راد" className="w-10 h-10 rounded-full object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-lg text-navy">
                        کیانوش راد
                      </span>
                      {" "}
                      <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                        دیروز
                      </span>
                    </div>
                    <p className="font-body text-body-md text-light-on-surface-variant truncate mt-1">
                      پاسخ تمرین ری‌اکت تایید شد.
                    </p>
                  </div>
                </button>
                {" "}
                <button type="button" className="w-full text-right p-gutter-md hover:bg-warm-white flex items-start gap-gutter-sm">
                  <span className="w-10 h-10 rounded-full bg-pale-green text-navy flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[20px]">
                      support_agent
                    </span>
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-lg text-navy">
                        پشتیبانی آموزشی
                      </span>
                      {" "}
                      <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                        ۲۰ آذر
                      </span>
                    </div>
                    <p className="font-body text-body-md text-light-on-surface-variant truncate mt-1">
                      درخواست گواهی دوره ثبت شد.
                    </p>
                  </div>
                </button>
              </div>
            </section>
            <section className="col-span-6 border-l border-border-subtle flex flex-col bg-warm-white">
              <div className="bg-card-white border-b border-border-subtle px-gutter-lg py-3 flex items-center justify-between">
                <div className="flex items-center gap-gutter-sm">
                  <img src="https://lh3.googleusercontent.com/aida/ALJJyrBMoXUvukUs7JCVPauNW1zpyXAV7OxSKnmBRXV7AZD2EcVB77kVaNrXVySKzm9goxTwdIbNxCLezMhSK9F3jL8qxNey6kateP2Uf07JxRknUypi1cD1e_iWL0L8IMvXc40VfDnXuYpoVo8TOqkltccCtwNqFY0BDqfCXmsdrAyX9VsyMufimYr3vZ1UpwOooC3Ug0UrG9nSoPElgsqhhiTM4-aJa8KQWz2dA3lJPGbCmY4aHW0s" alt="دکتر سارا محمدی" className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <h2 className="font-title text-title-md text-navy">
                      دکتر سارا محمدی
                    </h2>
                    <span className="font-label text-label-sm text-jade-deep">
                      آنلاین • مدرس طراحی سیستم در فیگما
                    </span>
                  </div>
                </div>
                <button type="button" aria-label="اطلاعات گفتگو" className="w-9 h-9 rounded border border-border-subtle text-navy hover:bg-pale-green flex items-center justify-center">
                  <span className="material-symbols-outlined text-[18px]">
                    info
                  </span>
                </button>
              </div>
              <div id="chat-feed" className="flex-1 p-gutter-lg flex flex-col gap-gutter-md overflow-y-auto">
                <div className="self-center px-3 py-1 rounded-full bg-pale-green font-label text-label-sm text-navy tabular-nums">
                  امروز ۲۳ آذر ۱۴۰۵
                </div>
                <div className="self-start max-w-md flex flex-col gap-1.5">
                  <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-md flex flex-col gap-2">
                    <p className="font-body text-body-md text-text-primary">
                      سلام پارسا، فایل راهنمای توکن‌های رنگ برای تمرین سوم آماده شد. لطفاً قبل از کلاس امروز مرور کنید.
                    </p>
                    <div className="bg-pale-green rounded p-2.5 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-[20px] text-jade-deep">
                          description
                        </span>
                        {" "}
                        <span className="font-label text-label-md text-navy">
                          DesignTokens_v2.pdf
                        </span>
                      </div>
                      <a href="#" className="font-label text-label-md text-jade-deep hover:underline" onClick={(e) => e.preventDefault()}>
                        دریافت
                      </a>
                    </div>
                  </div>
                  <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                    ۱۴:۱۸
                  </span>
                </div>
                <div className="self-start max-w-sm flex flex-col gap-1.5">
                  <div className="bg-card-white border border-border-subtle rounded-lg p-2 flex flex-col gap-2">
                    <img src="https://lh3.googleusercontent.com/aida/ALJJyrD_JWhHXsbKu5DOG5muT6CRUXGHxsHwazk1qt8fqg_6BRdP0KyxDZqLfhPEMNsXCECRXkk0cx9FqmtcDL6C5KMASy2Q4-n06cUNIzKyaUnDH0cptossWurIu-FKM5zLdUrapfDJiBdfiJQURci4-FvxdsYW6pKg57MSGKAnoJrIQ_0_ZxsiUMORgHeEpa4v3pZDzkFfRmdXJk_fEBFXTxQdtOTuOZkIoFOtYnF0vPZIUl0PcvkGWg" alt="نمونه ساختار گرید" className="w-full h-36 object-cover rounded" />
                    <p className="font-body text-body-md text-text-primary px-1">
                      این نمونه ساختار صفحه برای بخش کارنامه هم قابل استفاده است.
                    </p>
                  </div>
                  <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                    ۱۴:۲۰
                  </span>
                </div>
                <div className="self-end max-w-md flex flex-col items-end gap-1.5">
                  <div className="bg-navy text-light-on-primary rounded-lg p-gutter-md flex flex-col gap-2">
                    <p className="font-body text-body-md">
                      سلام استاد، فایل را دریافت کردم. تا ساعت ۱۶ تمرین را تکمیل و ارسال می‌کنم.
                    </p>
                    <div className="flex items-center justify-end gap-2 text-pale-green font-label text-label-sm">
                      <span className="tabular-nums">
                        ۱۴:۲۴
                      </span>
                      {" "}
                      <button type="button" className="delete-msg hover:text-matte-gold flex items-center gap-0.5" title="حذف پیام">
                        <span className="material-symbols-outlined text-[15px]">
                          delete
                        </span>
                        {" "}
                        <span>
                          حذف
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-card-white border-t border-border-subtle p-gutter-md flex items-center gap-gutter-sm">
                <button type="button" aria-label="پیوست فایل" className="w-10 h-10 rounded border border-border-subtle text-navy hover:bg-pale-green flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]">
                    attach_file
                  </span>
                </button>
                {" "}
                <input id="msg-input" type="text" placeholder="پیام خود را بنویسید..." className="flex-1 min-w-0 rounded bg-warm-white border border-border-subtle px-3 py-2 font-body text-body-md" />
                {" "}
                <button type="button" id="send-msg" className="px-4 py-2 rounded bg-jade-deep text-light-on-secondary hover:bg-jade font-label text-label-lg flex items-center gap-1.5 shrink-0">
                  <span className="material-symbols-outlined text-[18px]">
                    send
                  </span>
                  {" "}
                  <span>
                    ارسال
                  </span>
                </button>
              </div>
            </section>
            <aside className="col-span-3 bg-card-white p-gutter-md flex flex-col gap-gutter-lg">
              <div className="flex flex-col items-center text-center gap-2 pb-gutter-md border-b border-border-subtle">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrBMoXUvukUs7JCVPauNW1zpyXAV7OxSKnmBRXV7AZD2EcVB77kVaNrXVySKzm9goxTwdIbNxCLezMhSK9F3jL8qxNey6kateP2Uf07JxRknUypi1cD1e_iWL0L8IMvXc40VfDnXuYpoVo8TOqkltccCtwNqFY0BDqfCXmsdrAyX9VsyMufimYr3vZ1UpwOooC3Ug0UrG9nSoPElgsqhhiTM4-aJa8KQWz2dA3lJPGbCmY4aHW0s" alt="دکتر سارا محمدی" className="w-16 h-16 rounded-full object-cover" />
                <h3 className="font-title text-title-md text-navy">
                  دکتر سارا محمدی
                </h3>
                <span className="font-label text-label-md text-light-on-surface-variant">
                  مدرس طراحی محصول
                </span>
              </div>
              <div className="flex flex-col gap-gutter-sm">
                <h4 className="font-label text-label-lg text-navy">
                  اعضای گفتگو (۲)
                </h4>
                <div className="flex items-center justify-between p-2 rounded bg-warm-white">
                  <span className="font-label text-label-md text-navy">
                    دکتر سارا محمدی
                  </span>
                  {" "}
                  <span className="px-2 py-0.5 rounded-full bg-jade-tint text-jade-deep font-label text-label-sm">
                    مدرس
                  </span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-warm-white">
                  <span className="font-label text-label-md text-navy">
                    پارسا کریمی (شما)
                  </span>
                  {" "}
                  <span className="px-2 py-0.5 rounded-full bg-pale-green text-navy font-label text-label-sm">
                    دانش‌پذیر
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-gutter-sm">
                <h4 className="font-label text-label-lg text-navy">
                  فایل‌های اشتراکی
                </h4>
                <a href="#" className="p-2.5 rounded bg-pale-green flex items-center justify-between hover:border-jade-deep border border-transparent" onClick={(e) => e.preventDefault()}>
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="material-symbols-outlined text-[18px] text-jade-deep">
                      picture_as_pdf
                    </span>
                    {" "}
                    <span className="font-label text-label-md text-navy truncate">
                      DesignTokens_v2.pdf
                    </span>
                  </div>
                  <span className="material-symbols-outlined text-[16px] text-navy">
                    download
                  </span>
                </a>
                {" "}
                <a href="#" className="p-2.5 rounded bg-warm-white border border-border-subtle flex items-center justify-between" onClick={(e) => e.preventDefault()}>
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="material-symbols-outlined text-[18px] text-navy">
                      image
                    </span>
                    {" "}
                    <span className="font-label text-label-md text-navy truncate">
                      Grid_Spec.jpg
                    </span>
                  </div>
                  <span className="material-symbols-outlined text-[16px] text-navy">
                    download
                  </span>
                </a>
              </div>
            </aside>
          </div>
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
