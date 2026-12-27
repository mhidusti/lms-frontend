import { Link } from 'react-router-dom'

export default function AboutMobilePage() {
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-[884px] flex flex-col">
      <div className="bg-jade-deep text-light-on-secondary py-2 px-gutter-md text-center">
        <p className="font-label text-label-md">
          ۲۰٪ تخفیف ثبت‌نام ترم زمستان ۱۴۰۵ تا ۲۵ آذر
        </p>
      </div>
      <header className="sticky top-0 z-40 bg-card-white border-b border-border-subtle">
        <div className="px-gutter-md h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-gutter-sm">
            <span className="w-9 h-9 rounded bg-navy text-light-on-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">
                school
              </span>
            </span>
            {" "}
            <span className="font-title text-title-md text-navy">
              آکادمی نوین
            </span>
          </Link>
          {" "}
          <button type="button" aria-label="منو" className="w-9 h-9 rounded border border-border-subtle text-navy flex items-center justify-center">
            <span className="material-symbols-outlined text-[20px]">
              menu
            </span>
          </button>
        </div>
      </header>
      <main className="flex-1">
        <section className="bg-navy text-light-on-primary py-gutter-xl px-gutter-md flex flex-col gap-gutter-md">
          <h1 className="font-display text-display-lg-mobile text-light-on-primary">
            آموزش باکیفیت را به اندازه یک کلیک ساده می‌کنیم.
          </h1>
          <img src="https://lh3.googleusercontent.com/aida/ALJJyrA-NLeDPJxipO13wXDecRdoLK83vm0OET_N3F6-ssVwRacLlfBD5iahHI6LF1RcFk_YGk0HnFUQuWThZ9ks0cr3TuqQoIrkHiONRP_6geJFCQbxQbUYX1wsYVon0U_1NzJ04neawS-AinY4pkJ4Dgk4GM25EM0iEVYjTNHGHKTbYn9x-vAAVRTt0envJqQOiMNaKTQTRYwcjwIj5RxZH6xl6eHlwyExl29ve9gK0aCeW9FXENady8Wy7EERoJjCtAYcSw" alt="درباره آکادمی نوین" className="w-full h-48 object-cover rounded-md" />
        </section>
        <section className="bg-warm-white py-section-sm px-gutter-md flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm text-navy">
            داستان ما
          </h2>
          <p className="font-body text-body-md text-text-primary">
            آکادمی نوین از سال ۱۳۹۹ برای توانمندسازی مدرسان و مدارس در برگزاری کلاس‌های آنلاین پایدار شکل گرفت.
          </p>
          <img src="https://lh3.googleusercontent.com/aida/ALJJyrCZCcA-hlnIt0bHmYAwIhmYjv0HEr8lymxOaeGSwIJoVIUkSFz6qblZFWSCuZBMlCHxXUnvw64urZ-Z4PF8VGRr56v4nzI4l-AclbhvP-R2ppEmAohQGZDBzbz4nafIeiSRLgbiXi4DNKCNn3tZr0PKXQWjOj02eo5KSgC5ow_9_6C7KK1zIZhaPVqOnvlneZqSmUAgU_6IcPlmMdQIUC9Y3C0SPMwV076a6ByYHd8eY88ogj9flNUIg6oKkw" alt="داستان ما" className="w-full h-44 object-cover rounded-md" />
        </section>
        <section className="bg-pale-green py-section-sm px-gutter-md flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-sm text-navy">
            ماموریت و ارزش‌ها
          </h2>
          <div className="bg-navy text-light-on-primary rounded-md p-gutter-md">
            <span className="font-label text-label-md text-matte-gold">
              ماموریت
            </span>
            <p className="font-body text-body-md text-pale-green mt-1">
              فناوری آموزشی در خدمت گفتگو، تمرین و رشد واقعی.
            </p>
          </div>
          <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md">
            <span className="font-label text-label-md text-jade-deep">
              چشم‌انداز
            </span>
            <p className="font-body text-body-md text-navy mt-1">
              ساخت استاندارد آموزش آنلاین فارسی برای مدارس و دانشگاه‌ها.
            </p>
          </div>
        </section>
        <section className="bg-warm-white py-section-sm px-gutter-md flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-sm text-navy">
            مسیر رشد
          </h2>
          <div className="grid grid-cols-2 gap-gutter-sm">
            <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md">
              <span className="font-title text-title-md text-jade-deep tabular-nums">
                ۱۳۹۹
              </span>
              <p className="font-body text-body-md text-navy">
                هسته اولیه کلاس
              </p>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md">
              <span className="font-title text-title-md text-jade-deep tabular-nums">
                ۱۴۰۱
              </span>
              <p className="font-body text-body-md text-navy">
                آزمون‌ساز هوشمند
              </p>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md">
              <span className="font-title text-title-md text-jade-deep tabular-nums">
                ۱۴۰۳
              </span>
              <p className="font-body text-body-md text-navy">
                پلتفرم جامع LMS
              </p>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md">
              <span className="font-title text-title-md text-jade-deep tabular-nums">
                ۱۴۰۵
              </span>
              <p className="font-body text-body-md text-navy">
                نسل جدید کلاس
              </p>
            </div>
          </div>
        </section>
        <section className="bg-pale-green py-section-sm px-gutter-md flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm text-navy">
            تیم راهبری
          </h2>
          <div className="grid grid-cols-2 gap-gutter-sm">
            <div className="bg-card-white border border-border-subtle rounded-md overflow-hidden">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrC4fq6q-z93-MI3iioJ4jaEv2KUSZl0Kb2LWlR-1DD4xTds5-tg1mg6WCCJkWx8DQDfnqIhes3IErar_wn_IlQuGUbILOyRdF9dUcdWfWv5x5RpY1X1hdabt9TMxp73hjPc1XB7CD2pc62_Hq_oeNa9UXR63N8wwfnDXkaPfRCTH5fQSVx29nEqJLmQ_WhRmuH9x2WcysRW3FIUUtn3AMO_PRCeQO7OMZzz9izkPi58U4jDTXSP" alt="امیرحسین کریمی" className="w-full h-32 object-cover" />
              <div className="p-3">
                <h3 className="font-title text-title-md text-navy">
                  امیرحسین کریمی
                </h3>
                <span className="font-label text-label-md text-light-on-surface-variant">
                  مدیر فنی
                </span>
              </div>
            </div>
            <div className="bg-card-white border border-border-subtle rounded-md overflow-hidden">
              <img src="https://lh3.googleusercontent.com/aida/ALJJyrBMoXUvukUs7JCVPauNW1zpyXAV7OxSKnmBRXV7AZD2EcVB77kVaNrXVySKzm9goxTwdIbNxCLezMhSK9F3jL8qxNey6kateP2Uf07JxRknUypi1cD1e_iWL0L8IMvXc40VfDnXuYpoVo8TOqkltccCtwNqFY0BDqfCXmsdrAyX9VsyMufimYr3vZ1UpwOooC3Ug0UrG9nSoPElgsqhhiTM4-aJa8KQWz2dA3lJPGbCmY4aHW0s" alt="دکتر سارا محمدی" className="w-full h-32 object-cover" />
              <div className="p-3">
                <h3 className="font-title text-title-md text-navy">
                  دکتر سارا محمدی
                </h3>
                <span className="font-label text-label-md text-light-on-surface-variant">
                  مدیر طراحی
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-warm-white py-section-sm px-gutter-md">
          <div className="bg-card-white border border-border-subtle rounded-md p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-sm text-navy">
              آماده همکاری هستید؟
            </h2>
            <Link to="/contact" className="w-full py-3 rounded bg-light-secondary text-light-on-secondary text-center font-label text-label-lg">
              تماس با ما
            </Link>
          </div>
        </section>
      </main>
      <footer className="bg-navy text-light-on-primary py-gutter-xl px-gutter-md flex flex-col gap-gutter-md">
        <span className="font-title text-title-md text-light-on-primary">
          آکادمی نوین
        </span>
        <p className="font-label text-label-md text-pale-green">
          © ۱۴۰۵ آکادمی نوین. تمامی حقوق محفوظ است.
        </p>
      </footer>
    </div>
  )
}
