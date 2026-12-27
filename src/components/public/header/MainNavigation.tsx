"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { isActive, navItems } from "./navigation";

export default function MainNavigation({ vertical = false, onNavigate }: { vertical?: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav aria-label="منوی اصلی" className={vertical ? "flex flex-col gap-1" : "flex items-center gap-gutter-lg"}>
      {navItems.map(({ label, href }) => {
        const active = isActive(pathname ?? "", href);
        return (
          <Link key={label} href={href} onClick={onNavigate} aria-current={active ? "page" : undefined}
            className={`font-label text-label-lg transition-colors hover:text-jade-deep ${active ? "text-navy" : "text-light-on-surface-variant"} ${vertical ? "rounded-md px-3 py-3 hover:bg-pale-green" : ""}`}>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
