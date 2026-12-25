import Link from "next/link";
import { GraduationCap } from "lucide-react";

export default function AcademyLogo() {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-gutter-sm">
      <span className="flex h-9 w-9 items-center justify-center rounded-md bg-navy text-white lg:h-10 lg:w-10">
        <GraduationCap size={22} aria-hidden />
      </span>
      <span className="font-title text-title-md text-navy lg:text-title-lg">آکادمی نوین</span>
    </Link>
  );
}
