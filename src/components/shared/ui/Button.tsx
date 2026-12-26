import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" };

export default function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
  const styles = {
    primary: "bg-jade-deep text-light-on-secondary hover:bg-jade",
    secondary: "bg-pale-green text-navy hover:bg-jade-tint",
    ghost: "border border-border-subtle text-navy hover:bg-pale-green",
  }[variant];
  return <button className={`rounded px-4 py-2.5 font-label text-label-lg transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${styles} ${className}`} {...props} />;
}
