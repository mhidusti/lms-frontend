"use client";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import MainNavigation from "./MainNavigation";
import LoginButton from "./LoginButton";

export default function MobileMenuDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // A native dialog gives focus trapping and Escape to close.
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === e.currentTarget && onClose()} aria-label="منو"
      className="m-0 ms-auto me-0 h-dvh max-h-none w-72 max-w-[85vw] bg-card-white p-0 backdrop:bg-navy/50 rtl:mr-0 rtl:ml-auto">
      <div className="flex h-full flex-col gap-4 p-4">
        <button type="button" onClick={onClose} aria-label="بستن منو" className="self-end p-2 text-navy"><X size={22} /></button>
        <MainNavigation vertical onNavigate={onClose} />
        <LoginButton onClick={onClose} />
      </div>
    </dialog>
  );
}
