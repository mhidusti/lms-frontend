import Link from "next/link";
export default function NotFound() {
  return <main className="grid min-h-screen place-content-center gap-4 text-center"><h1 className="text-2xl font-bold">این صفحه پیدا نشد</h1><Link className="underline" href="/">بازگشت به خانه</Link></main>;
}
