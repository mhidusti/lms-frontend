export const navItems = [
  { label: "کلاس آنلاین", href: "/" },
  { label: "دوره‌ها", href: "/courses" },
  { label: "آزمون", href: "/#modes" },
  { label: "وبینار", href: "/#modes" },
  { label: "تعرفه‌ها", href: "/packages" },
  { label: "درباره ما", href: "/about" },
];

export function isActive(pathname: string, href: string) {
  if (href.includes("#")) return false;
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}
