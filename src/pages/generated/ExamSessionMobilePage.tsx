

export default function ExamSessionMobilePage() {
  return (
    <div className="bg-warm-white text-text-primary font-body min-h-[884px] flex flex-col">
      <header className="h-16 bg-navy text-light-on-primary px-gutter-md flex items-center justify-between sticky top-0 z-30">
        <div>
          <span className="font-title text-title-md text-light-on-primary">
            آزمون میان‌ترم
          </span>
          <p className="font-label text-label-sm text-pale-green">
            ذخیره خودکار فعال
          </p>
        </div>
        <span className="px-3 py-1 rounded bg-matte-gold text-navy font-title text-title-md tabular-nums">
          ۲۴:۱۸
        </span>
      </header>
      <main className="flex-1 p-gutter-md flex flex-col justify-between gap-gutter-md">
        <div className="bg-card-white border border-border-subtle rounded-md p-gutter-md flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-jade-deep tabular-nums">
              سوال ۱ از ۲۰
            </span>
            {" "}
            <button type="button" className="font-label text-label-md text-navy flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">
                flag
              </span>
              {" "}
              نشان‌گذاری
            </button>
          </div>
          <h1 className="font-title text-title-md text-navy">
            مهم‌ترین مزیت استفاده از توکن‌های معنایی رنگ در دیزاین سیستم چیست؟
          </h1>
          <div className="flex flex-col gap-2">
            <label className="p-3 rounded border-2 border-jade-deep bg-jade-tint flex items-center gap-2">
              <input type="radio" name="mq1" defaultChecked className="text-jade-deep" />
              <span className="font-body text-body-md text-navy">
                جداسازی نقش رنگ از مقدار ثابت
              </span>
            </label>
            {" "}
            <label className="p-3 rounded border border-border-subtle bg-warm-white flex items-center gap-2">
              <input type="radio" name="mq1" className="text-jade-deep" />
              <span className="font-body text-body-md text-text-primary">
                افزایش تعداد رنگ‌های تزئینی
              </span>
            </label>
            {" "}
            <label className="p-3 rounded border border-border-subtle bg-warm-white flex items-center gap-2">
              <input type="radio" name="mq1" className="text-jade-deep" />
              <span className="font-body text-body-md text-text-primary">
                حذف نیاز به بررسی کنتراست
              </span>
            </label>
          </div>
        </div>
        <div className="flex items-center gap-gutter-sm">
          <button type="button" className="flex-1 py-3 rounded border border-border-subtle bg-card-white text-navy font-label text-label-lg">
            قبلی
          </button>
          {" "}
          <button type="button" className="flex-1 py-3 rounded bg-jade-deep text-light-on-secondary font-label text-label-lg">
            بعدی
          </button>
        </div>
      </main>
    </div>
  )
}
