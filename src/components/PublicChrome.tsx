import { Link, NavLink } from 'react-router-dom'

export function AnnouncementBar() {
  return (
    <div className="bg-jade-deep text-light-on-secondary py-2 px-gutter-lg">
      <div className="max-w-[1200px] mx-auto flex items-center justify-center gap-gutter-sm text-center">
        <span className="px-2 py-0.5 rounded-full bg-matte-gold text-navy font-label text-label-md">جدید</span>
        <p className="font-label text-label-lg">
          ثبت‌نام ترم زمستان ۱۴۰۵ با ۲۰٪ تخفیف ویژه تا ۲۵ آذر آغاز شد
        </p>
        <Link to="/courses" className="underline font-label text-label-lg hover:text-gold-tint">
          مشاهده دوره‌ها
        </Link>
      </div>
    </div>
  )
}

const NAV = [
  { to: '/', label: 'صفحه اصلی', end: true },
  { to: '/courses', label: 'دوره‌ها' },
  { to: '/search', label: 'دسته‌بندی‌ها' },
  { to: '/blog', label: 'وبلاگ' },
  { to: '/teachers', label: 'اساتید' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-card-white border-b border-border-subtle">
      <div className="max-w-[1200px] mx-auto px-gutter-lg h-20 flex items-center justify-between gap-gutter-lg">
        <div className="flex items-center gap-gutter-xl">
          <Link to="/" className="flex items-center gap-gutter-sm shrink-0">
            <span className="w-10 h-10 rounded bg-navy text-light-on-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-[22px]">school</span>
            </span>
            <span className="font-title text-title-lg text-navy">آکادمی نوین</span>
          </Link>
          <nav aria-label="منوی اصلی" className="flex items-center gap-gutter-lg">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  isActive
                    ? 'font-label text-label-lg text-jade-deep border-b-2 border-jade-deep py-1'
                    : 'font-label text-label-lg text-light-on-surface-variant hover:text-navy transition-colors'
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-gutter-md">
          <Link
            to="/search"
            aria-label="جست‌وجو"
            className="w-10 h-10 rounded-full border border-border-subtle text-navy hover:bg-pale-green flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-[20px]">search</span>
          </Link>
          <Link
            to="/login"
            className="px-gutter-lg py-2.5 rounded bg-navy text-light-on-primary hover:bg-jade-deep transition-colors font-label text-label-lg"
          >
            ورود / ثبت‌نام
          </Link>
        </div>
      </div>
    </header>
  )
}

const QUICK = [
  { to: '/courses', label: 'دوره‌های تخصصی' },
  { to: '/platform', label: 'پلتفرم آموزشی' },
  { to: '/teachers', label: 'اساتید آکادمی' },
]
const CATEGORIES = [
  { to: '/courses/product-design', label: 'طراحی محصول و UI/UX' },
  { to: '/search', label: 'برنامه‌نویسی وب' },
  { to: '/search', label: 'علم داده و هوش مصنوعی' },
]

export function SiteFooter() {
  return (
    <footer className="bg-navy text-light-on-primary pt-section-sm pb-gutter-xl">
      <div className="max-w-[1200px] mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-12 gap-gutter-lg pb-gutter-xl border-b border-light-on-primary/15">
          <div className="col-span-4 flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-9 h-9 rounded bg-jade-deep text-light-on-secondary flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]">school</span>
              </span>
              <span className="font-title text-title-lg text-light-on-primary">آکادمی نوین</span>
            </div>
            <p className="font-body text-body-md text-pale-green max-w-xs">
              پلتفرم آموزش تخصصی مهارت‌های دیجیتال و فناوری با تمرکز بر یادگیری پروژه‌محور.
            </p>
          </div>
          <div className="col-span-2 flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-light-on-primary mb-1">دسترسی سریع</h3>
            {QUICK.map((l) => (
              <Link key={l.label} to={l.to} className="font-body text-body-md text-pale-green hover:underline">
                {l.label}
              </Link>
            ))}
          </div>
          <div className="col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-light-on-primary mb-1">دسته‌بندی‌های محبوب</h3>
            {CATEGORIES.map((l) => (
              <Link key={l.label} to={l.to} className="font-body text-body-md text-pale-green hover:underline">
                {l.label}
              </Link>
            ))}
          </div>
          <div className="col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-light-on-primary mb-1">پشتیبانی و تماس</h3>
            <p className="font-body text-body-md text-pale-green tabular-nums">تلفن: ۰۲۱-۸۸۴۵۱۲۰۰</p>
            <p className="font-body text-body-md text-pale-green">شنبه تا چهارشنبه، ۹ تا ۱۸</p>
            <Link to="/contact" className="font-body text-body-md text-pale-green hover:underline">
              تماس با ما
            </Link>
          </div>
        </div>
        <div className="flex items-center justify-between text-pale-green">
          <p className="font-label text-label-md">© ۱۴۰۵ آکادمی نوین. تمامی حقوق محفوظ است.</p>
          <div className="flex items-center gap-gutter-lg">
            <Link to="/about" className="font-label text-label-md hover:underline">درباره ما</Link>
            <a href="#" onClick={(e) => e.preventDefault()} className="font-label text-label-md hover:underline">
              قوانین و مقررات
            </a>
            <a href="#" onClick={(e) => e.preventDefault()} className="font-label text-label-md hover:underline">
              حریم خصوصی
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
