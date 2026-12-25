"use client";
import { useState } from "react";
import { Menu } from "lucide-react";
import MobileMenuDrawer from "./MobileMenuDrawer";

export default function MobileNavigation() {
  const [open, setOpen] = useState(false);
  return (
    <div className="lg:hidden">
      <button type="button" onClick={() => setOpen(true)} aria-expanded={open} aria-label="باز کردن منو" className="flex h-9 w-9 items-center justify-center rounded border border-border-subtle text-navy">
        <Menu size={20} aria-hidden />
      </button>
      <MobileMenuDrawer open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
