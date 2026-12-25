import Link from "next/link";

export default function LoginButton({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/login" onClick={onClick} className="rounded-md bg-light-secondary px-gutter-md py-2 text-center font-label text-label-lg text-white transition-colors hover:bg-navy lg:px-gutter-lg lg:py-2.5">
      ورود / ثبت‌نام
    </Link>
  );
}
