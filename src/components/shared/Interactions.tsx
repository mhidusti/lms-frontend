"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authService } from "@/services/auth";

export default function Interactions() {
  const router = useRouter();
  const [msg, setMsg] = useState("");
  useEffect(() => {
    async function onClick(e: MouseEvent) {
      if (location.pathname.startsWith("/instructor")) return;
      const btn = (e.target as HTMLElement).closest("button");
      if (!btn) return;
      const label = btn.textContent ?? "";
      if (label.includes("خروج")) { e.preventDefault(); authService.logout(); router.push("/logout"); return; }
      if (location.pathname === "/login" && label.includes("ورود")) {
        e.preventDefault();
        const scope = btn.closest("form") ?? btn.closest("div.md\\:hidden, div.hidden") ?? document.body;
        const fields = [...scope.querySelectorAll<HTMLInputElement>("input:not([type=checkbox])")];
        if (fields.length === 0 || fields.some((f) => !f.value.trim())) { setMsg("شناسه کاربری و رمز عبور را وارد کنید."); return; }
        await authService.login(fields[0].value.trim());
        router.push("/student/dashboard");
      }
    }
    function onSubmit(e: Event) {
      if (location.pathname.startsWith("/instructor")) return;
      e.preventDefault();
      const form = e.target as HTMLFormElement;
      if (location.pathname !== "/login" && form.reportValidity()) setMsg("نسخه آزمایشی: اطلاعات به سرور ارسال نشد.");
    }
    document.addEventListener("click", onClick);
    document.addEventListener("submit", onSubmit);
    return () => { document.removeEventListener("click", onClick); document.removeEventListener("submit", onSubmit); };
  }, [router]);
  useEffect(() => { if (!msg) return; const t = setTimeout(() => setMsg(""), 4000); return () => clearTimeout(t); }, [msg]);
  return msg ? <div role="status" className="fixed bottom-4 inset-x-4 z-[100] mx-auto max-w-sm rounded-lg bg-[#263B50] p-3 text-center text-white">{msg}</div> : null;
}
