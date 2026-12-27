import { Link } from 'react-router-dom'
import { AnnouncementBar, SiteFooter, SiteHeader } from '../../components/PublicChrome'

export default function AboutDesktopPage() {
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-screen flex flex-col">
      <AnnouncementBar />
      <SiteHeader />
      <main className="flex-1">
        <section className="bg-navy text-light-on-primary py-section-sm">
          <div className="max-w-[1200px] mx-auto px-gutter-lg grid grid-cols-12 gap-gutter-xl items-center">
            <div className="col-span-6 flex flex-col gap-gutter-md">
              <nav aria-label="مسیر صفحه" className="flex items-center gap-gutter-sm text-pale-green">
                <Link to="/" className="font-label text-label-md hover:underline">
                  خانه
                </Link>
                {" "}
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  chevron_left
                </span>
                {" "}
                <span className="font-label text-label-md text-matte-gold">
                  درباره ما
                </span>
              </nav>
              <h1 className="font-display text-display-lg text-light-on-primary">
                آموزش باکیفیت را به اندازه یک کلیک ساده و دسترس‌پذیر می‌کنیم.
              </h1>
            </div>
            <div className="col-span-6">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrA-NLeDPJxipO13wXDecRdoLK83vm0OET_N3F6-ssVwRacLlfBD5iahHI6LF1RcFk_YGk0HnFUQuWThZ9ks0cr3TuqQoIrkHiONRP_6geJFCQbxQbUYX1wsYVon0U_1NzJ04neawS-AinY4pkJ4Dgk4GM25EM0iEVYjTNHGHKTbYn9x-vAAVRTt0envJqQOiMNaKTQTRYwcjwIj5RxZH6xl6eHlwyExl29ve9gK0aCeW9FXENady8Wy7EERoJjCtAYcSw" alt="تیم و فضای آموزشی آکادمی نوین" className="w-full h-80 object-cover rounded-lg border border-light-on-primary/20" />
            </div>
          </div>
        </section>
        <section className="bg-warm-white py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg grid grid-cols-12 gap-gutter-xl items-center">
            <div className="col-span-6">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrCZCcA-hlnIt0bHmYAwIhmYjv0HEr8lymxOaeGSwIJoVIUkSFz6qblZFWSCuZBMlCHxXUnvw64urZ-Z4PF8VGRr56v4nzI4l-AclbhvP-R2ppEmAohQGZDBzbz4nafIeiSRLgbiXi4DNKCNn3tZr0PKXQWjOj02eo5KSgC5ow_9_6C7KK1zIZhaPVqOnvlneZqSmUAgU_6IcPlmMdQIUC9Y3C0SPMwV076a6ByYHd8eY88ogj9flNUIg6oKkw" alt="داستان شکل‌گیری آکادمی نوین" className="w-full h-80 object-cover rounded-lg border border-border-subtle" />
            </div>
            <div className="col-span-6 flex flex-col gap-gutter-md">
              <span className="font-label text-label-md text-jade-deep">
                داستان ما
              </span>
              <h2 className="font-headline text-headline-lg text-navy">
                از یک کلاس کوچک آنلاین تا پلتفرم جامع آموزش
              </h2>
              <p className="font-body text-body-lg text-text-primary">
                آکادمی نوین در سال ۱۳۹۹ با هدف رفع دغدغه مدرسان و مدارس برای برگزاری کلاس‌های پایدار، منظم و فارسی شکل گرفت. امروز این مجموعه کنار صدها مدرس و ده‌ها مرکز آموزشی ایستاده است تا یادگیری را از هر نقطه‌ای ممکن کند.
              </p>
            </div>
          </div>
        </section>
        <section className="bg-pale-green py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg grid grid-cols-12 gap-gutter-lg items-stretch">
            <div className="col-span-7 bg-navy text-light-on-primary rounded-lg p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-md text-matte-gold">
                  ماموریت ما
                </span>
                <h2 className="font-headline text-headline-lg text-light-on-primary">
                  توانمندسازی مدرسان و فراگیران با ابزارهای دقیق و بدون پیچیدگی
                </h2>
                <p className="font-body text-body-lg text-pale-green">
                  ما باور داریم فناوری آموزشی باید در پس‌زمینه قرار بگیرد تا تمام تمرکز کلاس روی گفتگو، تمرین و رشد واقعی باشد.
                </p>
              </div>
              <div className="pt-gutter-md border-t border-light-on-primary/15 flex items-center gap-gutter-lg font-label text-label-lg text-pale-green">
                <span>
                  دسترس‌پذیری
                </span>
                {" "}
                <span>
                  •
                </span>
                {" "}
                <span>
                  شفافیت آموزشی
                </span>
                {" "}
                <span>
                  •
                </span>
                {" "}
                <span>
                  پشتیبانی مستمر
                </span>
              </div>
            </div>
            <div className="col-span-5 flex flex-col gap-gutter-lg">
              <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-sm flex-1">
                <span className="font-label text-label-md text-jade-deep">
                  چشم‌انداز
                </span>
                <h3 className="font-title text-title-lg text-navy">
                  ساخت استاندارد آموزش آنلاین فارسی
                </h3>
                <p className="font-body text-body-md text-text-primary">
                  ایجاد شبکه‌ای یکپارچه که در آن هر مدرسه، دانشگاه یا مدرس مستقل بتواند آکادمی اختصاصی خود را مدیریت کند.
                </p>
              </div>
              <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-xl flex flex-col gap-gutter-sm flex-1">
                <span className="font-label text-label-md text-jade-deep">
                  ارزش‌های محوری
                </span>
                <h3 className="font-title text-title-lg text-navy">
                  کیفیت محتوا، احترام به زمان و صداقت
                </h3>
                <p className="font-body text-body-md text-text-primary">
                  طراحی آرام، پشتیبانی پاسخ‌گو و تعهد به پایداری در لحظه‌های حساس برگزاری کلاس و آزمون.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-warm-white py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
            <h2 className="font-headline text-headline-lg text-navy">
              مسیر رشد آکادمی نوین
            </h2>
            <div className="grid grid-cols-4 gap-gutter-lg">
              <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-jade-deep tabular-nums">
                  ۱۳۹۹
                </span>
                <h3 className="font-title text-title-md text-navy">
                  شروع هسته اولیه
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  راه‌اندازی اولین اتاق کلاس آنلاین بومی با پشتیبانی از تخته سفید فارسی.
                </p>
              </div>
              <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-jade-deep tabular-nums">
                  ۱۴۰۱
                </span>
                <h3 className="font-title text-title-md text-navy">
                  اضافه شدن آزمون‌ساز
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  ارائه ماژول آزمون آنلاین و کارنامه خودکار برای مدارس و آموزشگاه‌ها.
                </p>
              </div>
              <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-jade-deep tabular-nums">
                  ۱۴۰۳
                </span>
                <h3 className="font-title text-title-md text-navy">
                  پلتفرم جامع LMS
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  یکپارچه‌سازی فروش دوره، گواهینامه آنلاین و پنل مدیریت چندنقشی.
                </p>
              </div>
              <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-jade-deep tabular-nums">
                  ۱۴۰۵
                </span>
                <h3 className="font-title text-title-md text-navy">
                  نسل جدید کلاس هوشمند
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  بازطراحی کامل تجربه کاربری با تمرکز بر سرعت، سادگی و کارایی موبایل.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-pale-green py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg text-navy">
                تیم راهبری آکادمی نوین
              </h2>
              <p className="font-body text-body-lg text-text-primary">
                افرادی که پشت صحنه کیفیت آموزش و پایداری پلتفرم را تضمین می‌کنند.
              </p>
            </div>
            <div className="grid grid-cols-4 gap-gutter-lg">
              <article className="bg-card-white border border-border-subtle rounded-md overflow-hidden">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrC4fq6q-z93-MI3iioJ4jaEv2KUSZl0Kb2LWlR-1DD4xTds5-tg1mg6WCCJkWx8DQDfnqIhes3IErar_wn_IlQuGUbILOyRdF9dUcdWfWv5x5RpY1X1hdabt9TMxp73hjPc1XB7CD2pc62_Hq_oeNa9UXR63N8wwfnDXkaPfRCTH5fQSVx29nEqJLmQ_WhRmuH9x2WcysRW3FIUUtn3AMO_PRCeQO7OMZzz9izkPi58U4jDTXSP" alt="امیرحسین کریمی" className="w-full h-56 object-cover" />
                <div className="p-gutter-md">
                  <h3 className="font-title text-title-md text-navy">
                    امیرحسین کریمی
                  </h3>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    هم‌بنیان‌گذار و مدیر فنی
                  </span>
                </div>
              </article>
              <article className="bg-card-white border border-border-subtle rounded-md overflow-hidden">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrBMoXUvukUs7JCVPauNW1zpyXAV7OxSKnmBRXV7AZD2EcVB77kVaNrXVySKzm9goxTwdIbNxCLezMhSK9F3jL8qxNey6kateP2Uf07JxRknUypi1cD1e_iWL0L8IMvXc40VfDnXuYpoVo8TOqkltccCtwNqFY0BDqfCXmsdrAyX9VsyMufimYr3vZ1UpwOooC3Ug0UrG9nSoPElgsqhhiTM4-aJa8KQWz2dA3lJPGbCmY4aHW0s" alt="دکتر سارا محمدی" className="w-full h-56 object-cover" />
                <div className="p-gutter-md">
                  <h3 className="font-title text-title-md text-navy">
                    دکتر سارا محمدی
                  </h3>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    مدیر طراحی محصول
                  </span>
                </div>
              </article>
              <article className="bg-card-white border border-border-subtle rounded-md overflow-hidden">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrAEc85XfWOBhPgFNyJBqczlioMeL5hCEvrVmmEMkPh6FfHYDIfDUT8IHw6NcLDvSCzgsA4fWQb_QdnmTTsGBYd7P0xqQP_smQTTSwIMlfsy4yIhqPafKQwTM2mpd0AJgj8eYi-ldEZp0Lzj7VLabKWhLmzqFeFUdYCqMT8muJeSjhIuXuQAbtvfj50fAqFWIJGG8v0E0-_gOANDV7P1An1ibv_236chqDioB49hY-6YvASE4W6t2llZ" alt="مریم حسینی" className="w-full h-56 object-cover" />
                <div className="p-gutter-md">
                  <h3 className="font-title text-title-md text-navy">
                    مریم حسینی
                  </h3>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    مدیر آموزش و محتوا
                  </span>
                </div>
              </article>
              <article className="bg-card-white border border-border-subtle rounded-md overflow-hidden">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrBWIjD9uMbZLF-3ziZ_Jv_MNtzHEp8YtyZHHIe8eGWxxIXMRtY-2m-O93VwHG-Br3DYcFOhuSJbmKw9ZesG0kzoVxAtu0mkUM4QDzmZ28Dgawa3IaBsnKGBTnoIbumiljna1wKwNf3fRfeHwL9Xk5ynOb9JYAtTnlqGWibyDxyOlmKyG4ySErBXj_Q_rUVOm_vqUch5Ddqnw2mWCcJLVsnBbVef-9Mzop1Rm81xI8-RVRA0RtqY2n8bol2C" alt="کیانوش بهرامی" className="w-full h-56 object-cover" />
                <div className="p-gutter-md">
                  <h3 className="font-title text-title-md text-navy">
                    کیانوش بهرامی
                  </h3>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    مدیر عملیات و پشتیبانی
                  </span>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="bg-warm-white py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-headline-md text-navy text-center">
              سازمان‌ها و مراکز آموزشی همکار
            </h2>
            <div className="grid grid-cols-5 gap-gutter-md">
              <div className="bg-card-white border border-border-subtle rounded-md py-gutter-lg px-gutter-md text-center font-title text-title-md text-navy">
                دانشگاه صنعتی
              </div>
              <div className="bg-card-white border border-border-subtle rounded-md py-gutter-lg px-gutter-md text-center font-title text-title-md text-navy">
                مجتمع آموزشی فردا
              </div>
              <div className="bg-card-white border border-border-subtle rounded-md py-gutter-lg px-gutter-md text-center font-title text-title-md text-navy">
                پژوهشکده فناوری
              </div>
              <div className="bg-card-white border border-border-subtle rounded-md py-gutter-lg px-gutter-md text-center font-title text-title-md text-navy">
                آموزشگاه زبان مهر
              </div>
              <div className="bg-card-white border border-border-subtle rounded-md py-gutter-lg px-gutter-md text-center font-title text-title-md text-navy">
                مرکز مهارت‌آموزی
              </div>
            </div>
          </div>
        </section>
        <section id="about-cta" className="bg-pale-green py-section-lg">
          <div className="max-w-[1200px] mx-auto px-gutter-lg">
            <div className="bg-card-white border border-border-subtle rounded-lg p-gutter-xl flex items-center justify-between gap-gutter-xl">
              <div className="flex flex-col gap-gutter-sm max-w-xl">
                <h2 className="font-headline text-headline-md text-navy">
                  آماده همکاری یا راه‌اندازی آکادمی خود هستید؟
                </h2>
                <p className="font-body text-body-lg text-light-on-surface-variant">
                  با تیم ما در ارتباط باشید یا همین حالا دوره‌های تخصصی را مرور کنید.
                </p>
              </div>
              <div className="flex items-center gap-gutter-md shrink-0">
                <Link to="/contact" className="px-gutter-xl py-3.5 rounded bg-light-secondary text-light-on-secondary hover:bg-navy font-label text-label-lg">
                  تماس با ما
                </Link>
                {" "}
                <Link to="/courses" className="px-gutter-lg py-3.5 rounded border border-border-subtle text-navy hover:bg-pale-green font-label text-label-lg">
                  مشاهده دوره‌ها
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
