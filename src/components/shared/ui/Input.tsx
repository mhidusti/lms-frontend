import type { InputHTMLAttributes } from "react";

export default function Input({ label, error, className = "", ...props }: InputHTMLAttributes<HTMLInputElement> & { label?: string; error?: string }) {
  return <label className="flex flex-col gap-1.5 font-label text-label-md text-navy">
    {label && <span>{label}</span>}
    <input className={`rounded border border-border-subtle bg-warm-white px-3 py-2.5 font-body text-body-md outline-none focus:border-jade-deep focus:ring-2 focus:ring-jade-deep/20 ${className}`} {...props} />
    {error && <span className="text-light-error">{error}</span>}
  </label>;
}
