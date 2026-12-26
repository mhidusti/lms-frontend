"use client";
import { useEffect, useState } from "react";
import { assignments } from "@/data/assignments";
import { assignmentService } from "@/services/assignments";
import AssignmentCard from "./AssignmentCard";

const fa = (n: number) => n.toLocaleString("fa-IR");

export default function AssignmentsPage() {
  const [done, setDone] = useState<string[]>([]);
  const [sent, setSent] = useState(false);
  const [query, setQuery] = useState("");
  useEffect(() => {
    setDone(assignmentService.submittedIds());
    setSent(new URLSearchParams(location.search).get("tab") === "submitted");
  }, []);
  const pending = assignments.filter((a) => !done.includes(a.id)).length;
  const shown = assignments.filter((a) => done.includes(a.id) === sent && `${a.title} ${a.course}`.includes(query.trim()));
  const tab = (on: boolean) => `rounded-full px-4 py-2 font-label text-label-lg tabular-nums ${on ? "bg-navy text-light-on-primary" : "bg-warm-white text-navy"}`;
  return (
    <main className="flex flex-col gap-gutter-lg p-gutter-md font-body md:p-gutter-lg">
      <section className="rounded-lg bg-navy p-gutter-lg text-light-on-primary">
        <h1 className="font-headline text-headline-lg">تکالیف و تمرین‌ها</h1>
        <p className="mt-1 text-body-md text-pale-green">{fa(pending)} تکلیف در انتظار ارسال</p>
      </section>
      <div className="flex flex-wrap items-center justify-between gap-gutter-md rounded-lg border border-border-subtle bg-card-white p-gutter-md">
        <div className="flex gap-2">
          <button type="button" aria-pressed={!sent} onClick={() => setSent(false)} className={tab(!sent)}>جدید ({fa(pending)})</button>
          <button type="button" aria-pressed={sent} onClick={() => setSent(true)} className={tab(sent)}>ارسال‌شده ({fa(assignments.length - pending)})</button>
        </div>
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="جست‌وجو در تکالیف..." className="w-full rounded border border-border-subtle bg-warm-white px-3 py-2 text-body-md md:w-56" />
      </div>
      <section className="flex flex-col gap-gutter-sm">
        {shown.map((a) => <AssignmentCard key={a.id} {...a} submitted={sent} onSubmit={(id) => { assignmentService.submit(id); setDone(assignmentService.submittedIds()); }} />)}
        {shown.length === 0 && <p className="p-gutter-lg text-center text-light-on-surface-variant">موردی برای نمایش نیست.</p>}
      </section>
    </main>
  );
}
