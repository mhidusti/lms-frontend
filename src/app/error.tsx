"use client";
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (<main className="grid min-h-screen place-content-center gap-4 text-center"><p>نمایش صفحه با خطا روبه‌رو شد.</p><button type="button" className="underline" onClick={reset}>تلاش دوباره</button></main>);
}
