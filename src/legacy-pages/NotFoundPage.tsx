import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-warm-white text-text-primary font-body flex flex-col items-center justify-center gap-gutter-md text-center p-gutter-lg">
      <span className="material-symbols-outlined text-[56px] text-jade-deep">search_off</span>
      <h1 className="font-headline text-headline-lg text-navy">صفحه‌ای پیدا نشد</h1>
      <p className="text-body-lg text-text-secondary">آدرسی که وارد کرده‌اید وجود ندارد یا جابه‌جا شده است.</p>
      <Link to="/" className="px-gutter-lg py-2.5 rounded bg-navy text-light-on-primary hover:bg-jade-deep font-label text-label-lg">
        بازگشت به صفحه اصلی
      </Link>
    </div>
  )
}
