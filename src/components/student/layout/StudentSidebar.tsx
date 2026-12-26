import Link from "next/link";
import { studentNav } from "./nav";

export default function StudentSidebar({ path, onNavigate }: { path: string; onNavigate?: () => void }) {
  return (
    <nav aria-label="منوی پنل دانش‌پذیر" className="flex flex-col gap-1 p-gutter-lg">
      <Link href="/student/dashboard" className="mb-4 font-title text-title-lg text-navy">آکادمی نوین</Link>
      {studentNav.map(([href, icon, label]) => (
        <Link key={href} href={href} onClick={onNavigate} aria-current={path.startsWith(href) ? "page" : undefined}
          className={`flex items-center gap-gutter-sm rounded px-3 py-2.5 font-label text-label-lg ${path.startsWith(href) ? "bg-jade-tint text-jade-deep" : "text-navy hover:bg-pale-green"}`}>
          <span className="material-symbols-outlined text-[20px]">{icon}</span>{label}
        </Link>
      ))}
    </nav>
  );
}
