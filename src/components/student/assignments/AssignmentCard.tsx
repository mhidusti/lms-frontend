import Link from "next/link";

type Props = { id: string; course: string; title: string; meta: string; submitted: boolean; onSubmit: (id: string) => void };

export default function AssignmentCard({ id, course, title, meta, submitted, onSubmit }: Props) {
  return (
    <article className="flex flex-col gap-gutter-sm rounded-lg border border-border-subtle bg-card-white p-gutter-lg md:flex-row md:items-center md:justify-between">
      <div className="flex flex-col gap-1">
        <span className="font-label text-label-md text-jade-deep">{course}</span>
        <h2 className="font-title text-title-lg text-navy">{title}</h2>
        <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">{meta}</span>
      </div>
      <div className="flex items-center gap-gutter-md">
        <span className="rounded-full bg-gold-tint px-3 py-1 font-label text-label-md text-navy">{submitted ? "ارسال‌شده" : "در انتظار ارسال"}</span>
        {!submitted && id !== "a1" && (
          <label className="cursor-pointer rounded bg-jade-deep px-gutter-lg py-2.5 font-label text-label-lg text-light-on-secondary hover:bg-navy">
            انتخاب فایل و ارسال
            <input type="file" className="sr-only" onChange={(e) => { if (e.target.files?.length && confirm("فایل ارسال شود؟")) onSubmit(id); e.target.value = ""; }} />
          </label>
        )}
        {!submitted && id === "a1" && <Link href={`/student/assignments/detail?id=${id}`} className="rounded bg-jade-deep px-gutter-lg py-2.5 font-label text-label-lg text-light-on-secondary hover:bg-navy">مشاهده و ارسال</Link>}
      </div>
    </article>
  );
}
