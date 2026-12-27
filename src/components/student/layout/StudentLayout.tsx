"use client";
import { useState, type MouseEvent, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { demoStudent } from "@/data/demo";
import { assignmentService } from "@/services/assignments";
import { studentNav } from "./nav";
import StudentSidebar from "./StudentSidebar";

export default function StudentLayout({ children }: { children: ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  function onClick(e: MouseEvent) {
    const el = (e.target as HTMLElement).closest<HTMLElement>("button, a");
    if (!el) return;
    if (el.dataset.href) router.push(el.dataset.href);
    if (path === "/student/assignments/detail" && el.textContent?.includes("ارسال نهایی")) {
      e.preventDefault(); e.stopPropagation();
      const scope = el.closest("main") ?? document;
      const filled = [...scope.querySelectorAll<HTMLTextAreaElement | HTMLInputElement>("textarea, input[type=file]")].some((f) => f.value.trim());
      if (!filled) { alert("متن پاسخ را بنویسید یا فایلی انتخاب کنید."); return; }
      if (!confirm("پاسخ ارسال شود؟")) return;
      assignmentService.submit(new URLSearchParams(location.search).get("id") ?? "a1");
      router.push("/student/assignments?tab=submitted");
    }
  }

  if (path === "/student/exams/take") return <>{children}</>;
  const title = studentNav.find(([href]) => path.startsWith(href))?.[2] ?? "دوره";
  return (
    <div className="flex min-h-screen bg-warm-white" onClickCapture={onClick}>
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 overflow-y-auto border-l border-border-subtle bg-card-white lg:block">
        <StudentSidebar path={path} />
      </aside>
      {open && (
        <div className="fixed inset-0 z-50 bg-navy/50 lg:hidden" onClick={() => setOpen(false)}>
          <aside className="h-full w-72 overflow-y-auto bg-card-white"><StudentSidebar path={path} onNavigate={() => setOpen(false)} /></aside>
        </div>
      )}
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border-subtle bg-card-white px-gutter-md lg:h-20 lg:px-gutter-lg">
          <div className="flex items-center gap-2">
            <button type="button" aria-label="منو" onClick={() => setOpen(true)} className="material-symbols-outlined lg:hidden">menu</button>
            <span className="font-title text-title-md text-navy">{title}</span>
          </div>
          <div className="flex items-center gap-gutter-md text-navy">
            <Link href="/student/messages" aria-label="پیام‌ها" className="material-symbols-outlined">mail</Link>
            <Link href="/student/announcements" aria-label="اطلاعیه‌ها" className="material-symbols-outlined">notifications</Link>
            <span className="font-label text-label-lg">{demoStudent.name}</span>
            <button type="button" className="font-label text-label-lg">خروج</button>
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}
